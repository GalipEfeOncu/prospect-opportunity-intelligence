import { readFile } from "node:fs/promises";
import { setTimeout } from "node:timers/promises";
import { parseEnv } from "node:util";
import { localKey } from "../../../scripts/local-token.mjs";
import { createDemoFetch, readDemoConfig } from "../src/server/demo-config.ts";
import {
  discoverFixtures,
  evaluateFixtures,
  type FixtureJob,
} from "./fixture-research.ts";

async function localEnv(path: string | URL) {
  const file = await readFile(path, "utf8").catch((error) => {
    if (error.code === "ENOENT") return "";
    throw error;
  });
  return parseEnv(file);
}

async function runWorker() {
  const config = readDemoConfig({
    ...(await localEnv(".env.local")),
    ...process.env,
  });
  if (!config) return;
  const stackFile =
    process.env.PROSPECT_BROWSER_TEST === "1"
      ? process.env.PROSPECT_WORKER_ENV_FILE
      : new URL("../../../supabase/.env.local", import.meta.url);
  const secret = stackFile && (await localEnv(stackFile)).PROSPECT_JWT_SECRET;
  if (!secret || !/^[a-f0-9]{64}$/.test(secret)) {
    console.error("Yerel araştırma işleyicisinin demo ayarları bulunamadı.");
    return;
  }
  const request = createDemoFetch(config.origin);
  async function rpc<T>(name: string, args = {}): Promise<T> {
    const response = await request(`${config!.origin}/rest/v1/rpc/${name}`, {
      method: "POST",
      signal: AbortSignal.timeout(4000),
      headers: {
        Authorization: `Bearer ${localKey("service_role", secret, 60)}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(args),
    });
    if (!response.ok) {
      await response.body?.cancel();
      throw new Error(`Local research operation failed (${response.status}).`);
    }
    return (await response.json()) as T;
  }

  let reportedError = false;
  for (;;) {
    try {
      const job = await rpc<FixtureJob | null>("claim_fixture_run");
      if (job) {
        const lease = {
          p_tenant_id: job.tenantId,
          p_run_id: job.runId,
          p_lease_id: job.leaseId,
        };
        try {
          const candidates = discoverFixtures(job.region);
          await setTimeout(450);
          if (
            await rpc<boolean>("mark_fixture_analyzing", {
              ...lease,
              p_discovered: candidates.length,
            })
          ) {
            await setTimeout(450);
            await rpc<boolean>("finish_fixture_run", {
              ...lease,
              p_candidates: evaluateFixtures(job, candidates, Date.now()),
            });
          }
        } catch {
          await rpc<boolean>("finish_fixture_run", {
            ...lease,
            p_candidates: null,
          });
        }
      }
      reportedError = false;
    } catch {
      if (!reportedError)
        console.error(
          "Yerel araştırma işleyicisi Supabase bağlantısını yeniden deniyor.",
        );
      reportedError = true;
    }
    await setTimeout(reportedError ? 1500 : 450);
  }
}

await runWorker().catch(() => {
  console.error("Yerel araştırma işleyicisi başlatılamadı.");
  process.exitCode = 1;
});
