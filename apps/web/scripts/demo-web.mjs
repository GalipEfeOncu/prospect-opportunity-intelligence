import { spawn } from "node:child_process";

const { PROSPECT_WORKER_ENV_FILE: workerFile, ...webEnv } = process.env;
const web = spawn(
  process.execPath,
  [
    "--import",
    "./scripts/disable-telemetry.mjs",
    "./node_modules/next/dist/bin/next",
    ...process.argv.slice(2),
    "--hostname",
    "127.0.0.1",
  ],
  { stdio: "inherit", env: webEnv },
);
const worker = spawn(process.execPath, ["./scripts/research-worker.ts"], {
  stdio: "inherit",
  env: {
    ...webEnv,
    ...(workerFile && { PROSPECT_WORKER_ENV_FILE: workerFile }),
  },
});

web.once("exit", (code) => {
  worker.kill();
  process.exitCode = code ?? 1;
});
web.once("error", () => {
  worker.kill();
  process.exitCode = 1;
});
worker.once("error", () => {
  console.error("Yerel araştırma işleyicisi başlatılamadı.");
});
for (const signal of ["SIGINT", "SIGTERM"]) {
  process.once(signal, () => {
    worker.kill();
    web.kill();
  });
}
