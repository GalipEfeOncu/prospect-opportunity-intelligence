import { spawnSync } from "node:child_process";
import { createHmac, randomBytes } from "node:crypto";
import { readFile, readdir, writeFile } from "node:fs/promises";
import { setTimeout } from "node:timers/promises";
import { fileURLToPath } from "node:url";
import { parseEnv } from "node:util";
import {
  createDemoFetch,
  demoOrigin,
  demoOwnerEmail,
  demoTenantId,
} from "../apps/web/src/server/demo-config.ts";

const root = fileURLToPath(new URL("../", import.meta.url));
const stackEnv = new URL("../supabase/.env.local", import.meta.url);
const appEnv = new URL("../apps/web/.env.local", import.meta.url);
const dockerEnv = Object.fromEntries(
  Object.entries(process.env).filter(
    ([key]) => !key.toUpperCase().startsWith("PROSPECT_"),
  ),
);
const composeArgs = [
  "compose",
  "--env-file",
  "supabase/.env.local",
  "-f",
  "supabase/compose.yml",
];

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

async function credentials() {
  const names = [
    "PROSPECT_DB_PASSWORD",
    "PROSPECT_JWT_SECRET",
    "PROSPECT_DEMO_PASSWORD",
  ];
  const initial = names
    .map((name) => `${name}=${randomBytes(32).toString("hex")}`)
    .join("\n");
  await writeFile(stackEnv, `${initial}\n`, { flag: "wx", mode: 0o600 }).catch(
    (error) => {
      if (error.code !== "EEXIST") throw error;
    },
  );
  const values = parseEnv(await readFile(stackEnv, "utf8"));
  if (!names.every((name) => /^[a-f0-9]{64}$/.test(values[name] ?? ""))) {
    throw new Error("The local Supabase environment file is incomplete.");
  }
  return values;
}

function localKey(role, secret, ttl) {
  const encode = (value) =>
    Buffer.from(JSON.stringify(value)).toString("base64url");
  const token = `${encode({ alg: "HS256", typ: "JWT" })}.${encode({ iss: "prospect-local-demo", role, exp: Math.floor(Date.now() / 1000) + ttl })}`;
  return `${token}.${createHmac("sha256", secret).update(token).digest("base64url")}`;
}

async function migrate() {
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
  docker(
    [
      ...composeArgs,
      "exec",
      "-T",
      "db",
      "sh",
      "-c",
      'PGPASSWORD="$POSTGRES_PASSWORD" exec psql -h 127.0.0.1 -U postgres -d postgres -1 -v ON_ERROR_STOP=1 -f -',
    ],
    statements.join("\n"),
    "apply migrations",
  );
}

async function ensureImages() {
  for (let attempt = 1; ; attempt++) {
    try {
      docker(
        [...composeArgs, "pull", "--policy", "missing", "--quiet"],
        undefined,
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

async function setup() {
  const { PROSPECT_JWT_SECRET: secret, PROSPECT_DEMO_PASSWORD: password } =
    await credentials();
  console.log(
    "Yerel Supabase başlatılıyor. İlk çalıştırmada imajlar indirilebilir.",
  );
  await ensureImages();
  docker(
    [...composeArgs, "up", "-d", "--pull", "never", "--wait", "db"],
    undefined,
    "start PostgreSQL",
  );
  await migrate();
  docker(
    [...composeArgs, "up", "-d", "--pull", "never", "--wait"],
    undefined,
    "start Auth, REST and gateway",
  );

  const request = createDemoFetch(demoOrigin);
  const anonKey = localKey("anon", secret, 365 * 86400);
  let ready = false;
  for (let attempt = 0; attempt < 30 && !ready; attempt++) {
    ready = await Promise.all(
      ["/auth/v1/health", "/rest/v1/"].map(async (path) => {
        const response = await request(`${demoOrigin}${path}`, {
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
    const response = await request(`${demoOrigin}${path}`, {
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

  const users = await admin(
    `/auth/v1/admin/users?filter=${encodeURIComponent(demoOwnerEmail)}`,
  );
  const existing = (await users.json()).users.find(
    (user) => user.email === demoOwnerEmail,
  );
  const saved = await admin(
    existing ? `/auth/v1/admin/users/${existing.id}` : "/auth/v1/admin/users",
    {
      method: existing ? "PUT" : "POST",
      body: JSON.stringify({
        email: demoOwnerEmail,
        password,
        email_confirm: true,
      }),
    },
  );
  await admin("/rest/v1/membership?on_conflict=tenant_id,user_id", {
    method: "POST",
    headers: { Prefer: "resolution=merge-duplicates,return=minimal" },
    body: JSON.stringify({
      tenant_id: demoTenantId,
      user_id: (await saved.json()).id,
      role: "owner",
    }),
  });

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
    `PROSPECT_SUPABASE_URL=${demoOrigin}`,
    `PROSPECT_SUPABASE_ANON_KEY=${anonKey}`,
    `PROSPECT_DEMO_PASSWORD=${password}`,
    "",
  ].join("\n");
  await writeFile(appEnv, unmanaged ? `${unmanaged}\n${settings}` : settings, {
    mode: 0o600,
  });
  console.log(
    "Yerel demo hazır. `pnpm dev` ile http://127.0.0.1:3000 adresini aç.",
  );
}

try {
  localDockerOnly();
  if (process.argv[2] === "setup") await setup();
  else if (process.argv[2] === "stop") {
    docker([...composeArgs, "stop"], undefined, "stop the demo");
    console.log("Yerel demo servisleri durduruldu. Veriler korundu.");
  } else throw new Error("Use pnpm demo:setup or pnpm demo:stop.");
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
