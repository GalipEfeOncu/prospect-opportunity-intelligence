import {
  usableObservation,
  type Observation,
  type UsableObservation,
} from "./evidence.ts";
import { appointmentIntakeFamily, type OfferVersion } from "./offer.ts";

export const rubricVersion = "appointment-intake-v1";
export const defaultFitThreshold = 70;

const weights = {
  appointment_service: 25,
  manual_intake: 25,
  intake_issue: 25,
  public_channel: 15,
  market: 10,
} as const;

type Rule = keyof typeof weights;
type Assessment = Readonly<{
  reason:
    | "supported"
    | "refuted"
    | "contradictory"
    | "stale"
    | "unknown"
    | "equivalent_solution";
  observationIds: readonly string[];
}>;
type Component = Assessment &
  Readonly<{ rule: Rule; weight: number; points: number }>;
type ExclusionReason =
  "identity_unconfirmed" | "offer_exclusion" | "already_served_or_unclear";

type ScoreInput = Readonly<{
  offer: OfferVersion;
  candidate: Readonly<{
    id: string;
    identityMatch: "confirmed" | "uncertain" | "mismatch";
  }>;
  observations: readonly Observation[];
  evaluatedAt: number;
  threshold?: number;
}>;

type ResultContext = Readonly<{
  candidateId: string;
  offerVersionId: string;
  evaluatedAt: number;
  threshold: number;
}>;

export type FitResult = ResultContext &
  (
    | Readonly<{ status: "unsupported"; eligibleForHighFit: false }>
    | Readonly<{
        status: "evaluated" | "excluded";
        rubricVersion: typeof rubricVersion;
        fitScore: number;
        coverage: number;
        eligibleForHighFit: boolean;
        components: readonly Component[];
        exclusionReasons: readonly ExclusionReason[];
        exclusionObservationIds: readonly string[];
        equivalentSolution: Readonly<{
          status: "equivalent_solution_detected" | "unclear" | "unconfirmed";
          observationIds: readonly string[];
        }>;
      }>
  );

function observationIds(observations: readonly Observation[]) {
  return [...new Set(observations.map(({ id }) => id))].sort();
}

function assess(
  evidence: readonly UsableObservation[],
  matches: (signal: Observation["signal"]) => boolean,
): Assessment {
  const supporting: Observation[] = [];
  const refuting: Observation[] = [];
  const contradictory: Observation[] = [];
  const old: Observation[] = [];
  const unknown: Observation[] = [];
  for (const { observation, stale } of evidence) {
    if (!matches(observation.signal)) continue;
    if (
      observation.status !== "observed" &&
      observation.status !== "contradictory"
    ) {
      unknown.push(observation);
    } else if (stale) {
      old.push(observation);
    } else if (observation.status === "contradictory") {
      contradictory.push(observation);
    } else if (observation.verdict === "supports") {
      supporting.push(observation);
    } else {
      refuting.push(observation);
    }
  }

  if (contradictory.length || (supporting.length && refuting.length)) {
    return {
      reason: "contradictory",
      observationIds: observationIds([
        ...supporting,
        ...refuting,
        ...contradictory,
      ]),
    };
  }
  if (supporting.length)
    return { reason: "supported", observationIds: observationIds(supporting) };
  if (refuting.length)
    return { reason: "refuted", observationIds: observationIds(refuting) };
  if (old.length)
    return { reason: "stale", observationIds: observationIds(old) };
  return { reason: "unknown", observationIds: observationIds(unknown) };
}

function component(rule: Rule, assessment: Assessment): Component {
  return {
    rule,
    ...assessment,
    weight: weights[rule],
    points: assessment.reason === "supported" ? weights[rule] : 0,
  };
}

function assessMarket(
  offer: OfferVersion,
  evidence: readonly UsableObservation[],
): Assessment {
  const byMarket = new Map<string, UsableObservation[]>();
  for (const entry of evidence) {
    const { signal } = entry.observation;
    if (
      signal.kind !== "market" ||
      !offer.sectors.includes(signal.sector) ||
      !offer.regions.includes(signal.region)
    )
      continue;

    const key = `${signal.sector}/${signal.region}`;
    const group = byMarket.get(key) ?? [];
    group.push(entry);
    byMarket.set(key, group);
  }

  const assessments = [...byMarket.values()].map((group) =>
    assess(group, () => true),
  );
  // One verified market pair establishes a match. A negative in another pair does not cancel it.
  for (const reason of [
    "supported",
    "contradictory",
    "stale",
    "refuted",
    "unknown",
  ] as const) {
    const ids = assessments
      .filter((entry) => entry.reason === reason)
      .flatMap((entry) => entry.observationIds);
    if (ids.length) return { reason, observationIds: [...new Set(ids)].sort() };
  }
  return { reason: "unknown", observationIds: [] };
}

export function evaluateFit({
  offer,
  candidate,
  observations,
  evaluatedAt,
  threshold = defaultFitThreshold,
}: ScoreInput): FitResult {
  if (!candidate.id.trim()) throw new RangeError("Supply a candidate ID.");
  if (!Number.isSafeInteger(evaluatedAt) || evaluatedAt <= 0)
    throw new RangeError("Supply the evaluation time in epoch milliseconds.");
  if (!Number.isFinite(threshold) || threshold < 0 || threshold > 100)
    throw new RangeError("The fit threshold must be between 0 and 100.");

  const context = {
    candidateId: candidate.id,
    offerVersionId: offer.id,
    evaluatedAt,
    threshold,
  };
  if (offer.serviceFamily !== appointmentIntakeFamily)
    return { ...context, status: "unsupported", eligibleForHighFit: false };

  const evidence = observations
    .map((observation) =>
      usableObservation(observation, candidate.id, evaluatedAt),
    )
    .filter((observation) => observation !== undefined);
  const assessment = (matches: (signal: Observation["signal"]) => boolean) =>
    assess(evidence, matches);

  const equivalent = assess(
    evidence.filter(
      ({ observation, stale }) =>
        !(
          stale &&
          observation.status === "observed" &&
          observation.verdict === "refutes"
        ),
    ),
    (signal) => signal.kind === "equivalent_solution",
  );
  const equivalentConfirmed = equivalent.reason === "supported";
  const equivalentUnclear =
    equivalent.reason === "contradictory" || equivalent.reason === "stale";
  const gapBlocked = equivalentConfirmed || equivalentUnclear;

  const hardExclusions = offer.exclusions
    .map(({ id }) =>
      assessment(
        (signal) =>
          signal.kind === "offer_exclusion" &&
          signal.offerVersionId === offer.id &&
          signal.exclusionId === id,
      ),
    )
    .filter(({ reason }) => reason === "supported");

  const components = [
    component(
      "appointment_service",
      assessment(({ kind }) => kind === "appointment_service"),
    ),
    component(
      "manual_intake",
      assessment(({ kind }) => kind === "manual_intake"),
    ),
    component(
      "intake_issue",
      gapBlocked
        ? { ...equivalent, reason: "equivalent_solution" }
        : assessment(({ kind }) => kind === "intake_issue"),
    ),
    component(
      "public_channel",
      assessment(
        (signal) =>
          signal.kind === "public_channel" &&
          signal.channel === offer.requiredChannel,
      ),
    ),
    component("market", assessMarket(offer, evidence)),
  ];

  const fitScore = components.reduce((sum, { points }) => sum + points, 0);
  const coverage =
    components
      .filter(({ reason }) => reason === "supported" || reason === "refuted")
      .reduce((sum, { weight }) => sum + weight, 0) / 100;
  const exclusionReasons: ExclusionReason[] = [];
  if (candidate.identityMatch !== "confirmed")
    exclusionReasons.push("identity_unconfirmed");
  if (hardExclusions.length) exclusionReasons.push("offer_exclusion");
  if (gapBlocked) exclusionReasons.push("already_served_or_unclear");

  return {
    ...context,
    status: exclusionReasons.length ? "excluded" : "evaluated",
    rubricVersion,
    fitScore,
    coverage,
    eligibleForHighFit:
      !exclusionReasons.length && fitScore > 0 && fitScore >= threshold,
    components,
    exclusionReasons,
    exclusionObservationIds: [
      ...new Set(
        hardExclusions.flatMap(({ observationIds }) => observationIds),
      ),
    ].sort(),
    equivalentSolution: {
      status: equivalentConfirmed
        ? "equivalent_solution_detected"
        : equivalentUnclear
          ? "unclear"
          : "unconfirmed",
      observationIds: equivalent.observationIds,
    },
  };
}
