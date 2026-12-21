import "server-only";
import {
  createOfferVersion,
  reviewDraft,
  type DraftReview,
  type FitResult,
  type Observation,
  type OfferVersion,
} from "@prospect/domain";
import { redirect } from "next/navigation";
import { getDemoWorkspace, type DemoWorkspace } from "./demo-session";
import type {
  DraftClosingStyle,
  DraftSubjectStyle,
} from "../workspace/draft-options";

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
  offer_version_id: string;
  offer: { name: string; version: number } | null;
};

const runColumns =
  "id,state,offer_version_id,sector,region,target_count,min_fit,max_analyses,created_at,discovered_count,stop_reason,offer:offer_version(name,version)";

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

export type DraftClaim = {
  position: number;
  subject: "company" | "offer";
  text: string;
  observation: ResearchObservation | null;
};

export type ResearchDraft = {
  id: string;
  candidateId: string;
  candidateName: string;
  subject: string;
  body: string;
  generationMethod: string;
  dataOrigin: string;
  createdAt: string;
  revision: number;
  subjectStyle: DraftSubjectStyle;
  closingStyle: DraftClosingStyle;
  positions: number[];
  offer: { name: string; version: number };
  claims: DraftClaim[];
  review: DraftReview;
  claimStates: DraftReview["claims"];
};

export async function getResearchDrafts(
  { client, tenantId }: DemoWorkspace,
  runId: string,
) {
  const { data, error } = await client
    .from("research_draft")
    .select("id,candidate_id,subject")
    .eq("tenant_id", tenantId)
    .eq("run_id", runId)
    .order("id")
    .limit(20)
    .returns<{ id: string; candidate_id: string; subject: string }[]>();
  if (error) throw new Error("Drafts unavailable");
  return data;
}

type DraftRow = {
  id: string;
  candidate_id: string;
  subject: string;
  body: string;
  generation_method: string;
  data_origin: string;
  created_at: string;
  offer_version_id: string;
  revision: number;
  subject_style: DraftSubjectStyle;
  closing_style: DraftClosingStyle;
  selected_positions: number[] | null;
};

/** Reads a stored draft and re-checks, right now, whether its evidence is still usable. */
export async function getDraft(
  { client, tenantId }: DemoWorkspace,
  runId: string,
  draftId: string,
): Promise<ResearchDraft | null> {
  const { data: row, error } = await client
    .from("research_draft")
    .select(
      "id,candidate_id,offer_version_id,subject,body,generation_method,data_origin,created_at,revision,subject_style,closing_style,selected_positions",
    )
    .eq("tenant_id", tenantId)
    .eq("run_id", runId)
    .eq("id", draftId)
    .maybeSingle<DraftRow>();
  if (error) throw new Error("Draft unavailable");
  if (!row) return null;

  const [claimResult, observationResult, candidateResult, offerResult] =
    await Promise.all([
      client
        .from("research_draft_claim")
        .select("position,subject,text,observation_id")
        .eq("tenant_id", tenantId)
        .eq("draft_id", draftId)
        .order("position")
        .returns<
          {
            position: number;
            subject: "company" | "offer";
            text: string;
            observation_id: string | null;
          }[]
        >(),
      client
        .from("research_observation")
        .select("id,excerpt,observation")
        .eq("tenant_id", tenantId)
        .eq("run_id", runId)
        .eq("candidate_id", row.candidate_id)
        .returns<ResearchObservation[]>(),
      client
        .from("research_candidate")
        .select("name")
        .eq("tenant_id", tenantId)
        .eq("run_id", runId)
        .eq("id", row.candidate_id)
        .single<{ name: string }>(),
      client
        .from("offer_version")
        .select("name,version")
        .eq("tenant_id", tenantId)
        .eq("id", row.offer_version_id)
        .single<{ name: string; version: number }>(),
    ]);
  if (
    claimResult.error ||
    observationResult.error ||
    candidateResult.error ||
    offerResult.error
  )
    throw new Error("Draft unavailable");

  const observations = new Map(
    observationResult.data.map((entry) => [entry.id, entry]),
  );
  const claims = claimResult.data.map((claim) => ({
    position: claim.position,
    subject: claim.subject,
    text: claim.text,
    observation: claim.observation_id
      ? (observations.get(claim.observation_id) ?? null)
      : null,
  }));
  const positions =
    row.selected_positions ??
    claims
      .filter(({ subject }) => subject === "company")
      .map(({ position }) => position);
  const evidence = claims.map(({ position, subject, text, observation }) => ({
    position,
    subject,
    candidateId: row.candidate_id,
    observation:
      observation?.excerpt === text ? observation.observation : undefined,
  }));
  const evaluatedAt = Date.now();
  const review = reviewDraft(
    evidence.filter(
      ({ subject, position }) =>
        subject === "offer" || positions.includes(position),
    ),
    evaluatedAt,
  );
  return {
    id: row.id,
    candidateId: row.candidate_id,
    candidateName: candidateResult.data.name,
    subject: row.subject,
    body: row.body,
    generationMethod: row.generation_method,
    dataOrigin: row.data_origin,
    createdAt: row.created_at,
    revision: row.revision,
    subjectStyle: row.subject_style,
    closingStyle: row.closing_style,
    positions,
    offer: offerResult.data,
    claims,
    review,
    claimStates:
      positions.length === claims.length - 1
        ? review.claims
        : reviewDraft(evidence, evaluatedAt).claims,
  };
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
