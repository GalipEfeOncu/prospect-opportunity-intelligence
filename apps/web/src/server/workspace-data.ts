import "server-only";
import { createOfferVersion, type OfferVersion } from "@prospect/domain";
import { redirect } from "next/navigation";
import { getDemoWorkspace, type DemoWorkspace } from "./demo-session";

type OfferRow = {
  id: string;
  offer_id: string;
  version: number;
  name: string;
  service_family: string;
  definition: Omit<
    OfferVersion,
    "id" | "offerId" | "version" | "name" | "serviceFamily"
  >;
};

export type ResearchRun = {
  id: string;
  state: string;
  sector: string;
  region: string;
  target_count: number;
  min_fit: number;
  max_analyses: number;
  created_at: string;
  offer: { name: string; version: number } | null;
};

const runColumns =
  "id,state,sector,region,target_count,min_fit,max_analyses,created_at,offer:offer_version(name,version)";

export async function requireDemoWorkspace() {
  const workspace = await getDemoWorkspace();
  if (workspace.state !== "ready") {
    redirect(workspace.state === "unavailable" ? "/?status=unavailable" : "/");
  }
  return workspace;
}

export async function listOffers({ client, tenantId }: DemoWorkspace) {
  const { data, error } = await client
    .from("offer_version")
    .select("id,offer_id,version,name,service_family,definition")
    .eq("tenant_id", tenantId)
    .order("version", { ascending: false })
    .returns<OfferRow[]>();
  if (error) throw new Error("Offers unavailable");

  const offers = new Map<string, OfferVersion>();
  for (const row of data) {
    if (!offers.has(row.offer_id)) {
      offers.set(
        row.offer_id,
        createOfferVersion({
          ...row.definition,
          id: row.id,
          offerId: row.offer_id,
          version: row.version,
          name: row.name,
          serviceFamily: row.service_family,
        }),
      );
    }
  }
  return [...offers.values()].sort((a, b) =>
    a.name.localeCompare(b.name, "tr"),
  );
}

export async function listResearch({ client, tenantId }: DemoWorkspace) {
  const { data, error } = await client
    .from("analysis_run")
    .select(runColumns)
    .eq("tenant_id", tenantId)
    .order("created_at", { ascending: false })
    .limit(30)
    .returns<ResearchRun[]>();
  if (error) throw new Error("Research unavailable");
  return data;
}

export async function getResearch(
  { client, tenantId }: DemoWorkspace,
  id: string,
) {
  const { data, error } = await client
    .from("analysis_run")
    .select(runColumns)
    .eq("tenant_id", tenantId)
    .eq("id", id)
    .maybeSingle<ResearchRun>();
  if (error) throw new Error("Research unavailable");
  return data;
}

export async function getAnalysisQuota({ client, tenantId }: DemoWorkspace) {
  const [entitlement, reservations] = await Promise.all([
    client
      .from("entitlement")
      .select("analysis_limit")
      .eq("tenant_id", tenantId)
      .maybeSingle<{ analysis_limit: number }>(),
    client
      .from("usage_reservation")
      .select("units")
      .eq("tenant_id", tenantId)
      .returns<{ units: number }[]>(),
  ]);
  if (entitlement.error || reservations.error)
    throw new Error("Quota unavailable");
  const limit = entitlement.data?.analysis_limit ?? 0;
  const reserved = reservations.data.reduce((sum, row) => sum + row.units, 0);
  return { limit, reserved, remaining: Math.max(0, limit - reserved) };
}
