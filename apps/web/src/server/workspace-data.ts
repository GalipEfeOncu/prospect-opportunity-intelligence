import "server-only";
import {
  createOfferVersion,
  type FitResult,
  type Observation,
  type OfferVersion,
} from "@prospect/domain";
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
  discovered_count: number;
  stop_reason: string | null;
  offer: { name: string; version: number } | null;
};

const runColumns =
  "id,state,sector,region,target_count,min_fit,max_analyses,created_at,discovered_count,stop_reason,offer:offer_version(name,version)";

export type ResearchCandidate = {
  id: string;
  name: string;
  domain: string;
  assessment: Exclude<FitResult, { status: "unsupported" }> | null;
};

export type ResearchObservation = {
  id: string;
  excerpt: string;
  observation: Observation;
};

export async function getCandidates(
  { client, tenantId }: DemoWorkspace,
  runId: string,
) {
  const { data, error } = await client
    .from("research_candidate")
    .select("id,name,domain,assessment")
    .eq("tenant_id", tenantId)
    .eq("run_id", runId)
    .returns<ResearchCandidate[]>();
  if (error) throw new Error("Candidates unavailable");
  return data.sort(
    (a, b) =>
      Number(!!b.assessment?.eligibleForHighFit) -
        Number(!!a.assessment?.eligibleForHighFit) ||
      (b.assessment?.fitScore ?? -1) - (a.assessment?.fitScore ?? -1) ||
      (b.assessment?.coverage ?? 0) - (a.assessment?.coverage ?? 0) ||
      a.domain.localeCompare(b.domain),
  );
}

export async function getObservations(
  { client, tenantId }: DemoWorkspace,
  runId: string,
  candidateId: string,
) {
  const { data, error } = await client
    .from("research_observation")
    .select("id,excerpt,observation")
    .eq("tenant_id", tenantId)
    .eq("run_id", runId)
    .eq("candidate_id", candidateId)
    .order("id")
    .returns<ResearchObservation[]>();
  if (error) throw new Error("Observations unavailable");
  return data;
}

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
      .select("units,settled_at")
      .eq("tenant_id", tenantId)
      .returns<{ units: number; settled_at: string | null }[]>(),
  ]);
  if (entitlement.error || reservations.error)
    throw new Error("Quota unavailable");
  const limit = entitlement.data?.analysis_limit ?? 0;
  let reserved = 0;
  let used = 0;
  for (const row of reservations.data) {
    if (row.settled_at) used += row.units;
    else reserved += row.units;
  }
  return {
    limit,
    reserved,
    used,
    remaining: Math.max(0, limit - reserved - used),
  };
}
