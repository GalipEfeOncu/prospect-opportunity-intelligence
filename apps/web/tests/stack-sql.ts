import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../../../", import.meta.url));

/** Runs SQL against the disposable test database that `pnpm test:browser` started. */
export function testDatabase(statement: string) {
  const project = process.env.PROSPECT_TEST_STACK_PROJECT;
  const envFile = process.env.PROSPECT_WORKER_ENV_FILE;
  if (!project?.startsWith("prospect-db-test-") || !envFile) {
    throw new Error(
      "Run pnpm test:browser to provision the disposable database.",
    );
  }
  const env = { ...process.env };
  for (const key of Object.keys(env)) {
    if (key.toUpperCase().startsWith("PROSPECT_")) delete env[key];
  }
  return execFileSync(
    "docker",
    [
      "compose",
      "--env-file",
      envFile,
      "-f",
      "supabase/compose.yml",
      "--project-name",
      project,
      "exec",
      "-T",
      "db",
      "sh",
      "-c",
      'PGPASSWORD="$POSTGRES_PASSWORD" exec psql -h 127.0.0.1 -U postgres -d postgres -X -Aqt -v ON_ERROR_STOP=1 -f -',
    ],
    { cwd: root, env, input: statement, encoding: "utf8" },
  ).trim();
}
