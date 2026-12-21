import { spawn, spawnSync } from "node:child_process";
import { createHmac, randomBytes } from "node:crypto";
import { once } from "node:events";
import {
  mkdtemp,
  readFile,
  readdir,
  rmdir,
  unlink,
  writeFile,
} from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { setTimeout } from "node:timers/promises";
import { fileURLToPath } from "node:url";
import { parseEnv } from "node:util";
import { localKey } from "./local-token.mjs";
import {
  createDemoFetch,
  demoOrigin,
  demoOwnerEmail,
  demoTenantId,
} from "../apps/web/src/server/demo-config.ts";

const root = fileURLToPath(new URL("../", import.meta.url));
const stackEnv = fileURLToPath(
  new URL("../supabase/.env.local", import.meta.url),
);
const appEnv = new URL("../apps/web/.env.local", import.meta.url);
const dockerEnv = Object.fromEntries(
  Object.entries(process.env).filter(
    ([key]) => !key.toUpperCase().startsWith("PROSPECT_"),
  ),
);
const otherOwner = {
  email: "other-owner@prospect.example",
  tenantId: "03782654-b38f-4f56-a29a-783378cc7e5e",
};

function docker(args, input, operation = args[0]) {
  const result = spawnSync("docker", args, {
    cwd: root,
    env: dockerEnv,
    input,
    encoding: "utf8",
  });
  if (result.status !== 0) {
    const status = result.stderr?.match(
      /(?:status code|response status|unexpected status)[^\r\n]{0,90}\b([45]\d{2})\b/i,
    )?.[1];
    const detail = status ? `, registry HTTP ${status}` : "";
    throw new Error(
      `Docker ${operation} failed (${result.status ?? "process error"}${detail}). Check Docker and Prospect's local services.`,
    );
  }
  return result.stdout.trim();
}

function localDockerOnly() {
  const endpoint =
    dockerEnv.DOCKER_CONTEXT || !dockerEnv.DOCKER_HOST
      ? docker(["context", "inspect", "--format", "{{.Endpoints.docker.Host}}"])
      : dockerEnv.DOCKER_HOST;
  if (!/^(?:npipe:\/\/\/\/\.\/pipe\/|unix:\/\/\/)/.test(endpoint)) {
    throw new Error("The demo requires a local Docker context.");
  }
}

function localStack(envFile, project) {
  const args = ["compose", "--env-file", envFile, "-f", "supabase/compose.yml"];
  if (project) args.push("--project-name", project);
  const compose = (command, operation) =>
    docker([...args, ...command], undefined, operation);
  const sqlArgs = [
    ...args,
    "exec",
    "-T",
    "db",
    "sh",
    "-c",
    'PGPASSWORD="$POSTGRES_PASSWORD" exec psql -h 127.0.0.1 -U postgres -d postgres -X -Aqt -v ON_ERROR_STOP=1 "$@"',
    "psql",
  ];
  return {
    compose,
    migrate: (input) =>
      docker([...sqlArgs, "-1", "-f", "-"], input, "apply migrations"),
    sql: (input) =>
      docker([...sqlArgs, "-f", "-"], input, "test database query"),
    sqlSession: () =>
      spawn("docker", [...sqlArgs, "-f", "-"], {
        cwd: root,
        env: dockerEnv,
        stdio: ["pipe", "pipe", "ignore"],
      }),
  };
}

async function credentials(file, ephemeral) {
  const names = [
    "PROSPECT_DB_PASSWORD",
    "PROSPECT_JWT_SECRET",
    "PROSPECT_DEMO_PASSWORD",
  ];
  const initial = names
    .map((name) => `${name}=${randomBytes(32).toString("hex")}`)
    .join("\n");
  const port = ephemeral ? "PROSPECT_GATEWAY_PORT=0\n" : "";
  await writeFile(file, `${initial}\n${port}`, {
    flag: "wx",
    mode: 0o600,
  }).catch((error) => {
    if (error.code !== "EEXIST") throw error;
  });
  const values = parseEnv(await readFile(file, "utf8"));
  if (!names.every((name) => /^[a-f0-9]{64}$/.test(values[name] ?? ""))) {
    throw new Error("The local Supabase environment file is incomplete.");
  }
  return values;
}

async function migrate(stack) {
  const dir = new URL("../supabase/migrations/", import.meta.url);
  const statements = [
    "select pg_advisory_xact_lock(26161456);",
    "create schema if not exists supabase_migrations;",
    "create table if not exists supabase_migrations.schema_migrations (version text primary key, statements text[], name text);",
  ];
  for (const file of (await readdir(dir))
    .filter((entry) => entry.endsWith(".sql"))
    .sort()) {
    const match = /^(\d{14})_([a-z0-9_]+)\.sql$/.exec(file);
    if (!match) throw new Error(`Invalid migration filename: ${file}`);
    const [, version, name] = match;
    const statement = await readFile(new URL(file, dir), "utf8");
    statements.push(
      `select exists (select 1 from supabase_migrations.schema_migrations where version = '${version}') as applied \\gset`,
      "\\if :applied",
      "\\else",
      statement,
      `insert into supabase_migrations.schema_migrations (version, name) values ('${version}', '${name}');`,
      "\\endif",
    );
  }
  statements.push(
    await readFile(new URL("../supabase/seed.sql", import.meta.url), "utf8"),
  );
  stack.migrate(statements.join("\n"));
}

async function ensureImages(stack) {
  for (let attempt = 1; ; attempt++) {
    try {
      stack.compose(
        ["pull", "--policy", "missing", "--quiet"],
        "pull pinned demo images",
      );
      return;
    } catch (error) {
      if (attempt === 3) throw error;
      console.warn(`${error.message} Retrying the image pull.`);
      await setTimeout(attempt * 2000);
    }
  }
}

async function startStack(stack, envFile, ephemeral = false) {
  const { PROSPECT_JWT_SECRET: secret, PROSPECT_DEMO_PASSWORD: password } =
    await credentials(envFile, ephemeral);
  console.log(
    "Yerel Supabase başlatılıyor. İlk çalıştırmada imajlar indirilebilir.",
  );
  await ensureImages(stack);
  stack.compose(
    ["up", "-d", "--pull", "never", "--wait", "db"],
    "start PostgreSQL",
  );
  await migrate(stack);
  stack.compose(
    ["up", "-d", "--pull", "never", "--wait"],
    "start Auth, REST and gateway",
  );

  const address = stack.compose(
    ["port", "gateway", "8080"],
    "read the gateway port",
  );
  const origin = `http://${address}`;
  if (
    !/^127\.0\.0\.1:[1-9]\d{0,4}$/.test(address) ||
    (!ephemeral && origin !== demoOrigin)
  ) {
    throw new Error(
      "The Supabase gateway must use its assigned loopback address.",
    );
  }
  const request = createDemoFetch(origin);
  const anonKey = localKey("anon", secret, 365 * 86400);
  let ready = false;
  for (let attempt = 0; attempt < 30 && !ready; attempt++) {
    ready = await Promise.all(
      ["/auth/v1/health", "/rest/v1/"].map(async (path) => {
        const response = await request(`${origin}${path}`, {
          headers: { Authorization: `Bearer ${anonKey}` },
          signal: AbortSignal.timeout(1000),
        }).catch(() => null);
        await response?.body?.cancel();
        return response?.ok === true;
      }),
    ).then((results) => results.every(Boolean));
    if (!ready) await setTimeout(500);
  }
  if (!ready)
    throw new Error("Local Supabase Auth or REST did not become ready.");

  const serviceKey = localKey("service_role", secret, 600);
  async function admin(path, options = {}) {
    const response = await request(`${origin}${path}`, {
      ...options,
      signal: AbortSignal.timeout(15000),
      headers: {
        Authorization: `Bearer ${serviceKey}`,
        "Content-Type": "application/json",
        ...options.headers,
      },
    });
    if (!response.ok)
      throw new Error(
        `Local demo setup request failed at ${path.split("?")[0]} (${response.status}).`,
      );
    return response;
  }

  const owners = [
    { email: demoOwnerEmail, tenantId: demoTenantId, password },
    {
      ...otherOwner,
      password: createHmac("sha256", secret)
        .update("secondary-demo-owner")
        .digest("hex"),
    },
  ];
  for (const owner of owners) {
    const users = await admin(
      `/auth/v1/admin/users?filter=${encodeURIComponent(owner.email)}`,
    );
    const existing = (await users.json()).users.find(
      (user) => user.email === owner.email,
    );
    const saved = await admin(
      existing ? `/auth/v1/admin/users/${existing.id}` : "/auth/v1/admin/users",
      {
        method: existing ? "PUT" : "POST",
        body: JSON.stringify({
          email: owner.email,
          password: owner.password,
          email_confirm: true,
        }),
      },
    );
    await admin("/rest/v1/membership?on_conflict=tenant_id,user_id", {
      method: "POST",
      headers: { Prefer: "resolution=merge-duplicates,return=minimal" },
      body: JSON.stringify({
        tenant_id: owner.tenantId,
        user_id: (await saved.json()).id,
        role: "owner",
      }),
    });
  }
  return { origin, anonKey, owners, request };
}

async function setup() {
  const { origin, anonKey, owners } = await startStack(
    localStack(stackEnv),
    stackEnv,
  );
  const previous = await readFile(appEnv, "utf8").catch((error) => {
    if (error.code === "ENOENT") return "";
    throw error;
  });
  const unmanaged = previous
    .replace(
      /^PROSPECT_(?:EXECUTION_PROFILE|SUPABASE_URL|SUPABASE_(?:ANON|PUBLISHABLE)_KEY|DEMO_PASSWORD)=.*(?:\r?\n|$)/gm,
      "",
    )
    .trimEnd();
  const settings = [
    "PROSPECT_EXECUTION_PROFILE=demo",
    `PROSPECT_SUPABASE_URL=${origin}`,
    `PROSPECT_SUPABASE_ANON_KEY=${anonKey}`,
    `PROSPECT_DEMO_PASSWORD=${owners[0].password}`,
    "",
  ].join("\n");
  await writeFile(appEnv, unmanaged ? `${unmanaged}\n${settings}` : settings, {
    mode: 0o600,
  });
  console.log(
    "Yerel demo hazır. `pnpm dev` ile http://127.0.0.1:3000 adresini aç.",
  );
}

async function disposableStack(check) {
  const directory = await mkdtemp(join(tmpdir(), "prospect-db-test-"));
  const envFile = join(directory, ".env.local");
  const project = `prospect-db-test-${randomBytes(8).toString("hex")}`;
  const stack = localStack(envFile, project);
  try {
    const api = await startStack(stack, envFile, true);
    await check(stack, { ...api, envFile, project });
  } finally {
    try {
      stack.compose(["down", "--volumes"], "remove the disposable test stack");
    } finally {
      await unlink(envFile).catch((error) => {
        if (error.code !== "ENOENT") throw error;
      });
      await rmdir(directory);
    }
  }
}

async function testDatabase() {
  const { runDatabaseChecks } = await import("./test-database.mjs");
  await disposableStack((stack, api) =>
    runDatabaseChecks(stack, api, () => migrate(stack)),
  );
}

async function testBrowser() {
  for (const project of ["desktop", "390px"]) {
    await disposableStack(
      async (_, { origin, anonKey, owners, envFile, project: stack }) => {
        const child = spawn(
          process.execPath,
          [
            "./node_modules/@playwright/test/cli.js",
            "test",
            "--project",
            project,
            "--output",
            `test-results/${project}`,
          ],
          {
            cwd: join(root, "apps/web"),
            env: {
              ...process.env,
              PROSPECT_EXECUTION_PROFILE: "demo",
              PROSPECT_BROWSER_TEST: "1",
              PROSPECT_WORKER_ENV_FILE: envFile,
              PROSPECT_TEST_STACK_PROJECT: stack,
              PROSPECT_SUPABASE_URL: origin,
              PROSPECT_SUPABASE_ANON_KEY: anonKey,
              PROSPECT_DEMO_PASSWORD: owners[0].password,
              PROSPECT_TEST_SECOND_EMAIL: owners[1].email,
              PROSPECT_TEST_SECOND_PASSWORD: owners[1].password,
            },
            stdio: "inherit",
          },
        );
        const [code] = await once(child, "exit");
        if (code !== 0)
          throw new Error(`Browser checks failed for ${project}.`);
      },
    );
  }
}

try {
  localDockerOnly();
  if (process.argv[2] === "setup") await setup();
  else if (process.argv[2] === "test") await testDatabase();
  else if (process.argv[2] === "browser") await testBrowser();
  else if (process.argv[2] === "stop") {
    localStack(stackEnv).compose(["stop"], "stop the demo");
    console.log("Yerel demo servisleri durduruldu. Veriler korundu.");
  } else
    throw new Error(
      "Use pnpm demo:setup, pnpm demo:stop, pnpm test:db or pnpm test:browser.",
    );
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
