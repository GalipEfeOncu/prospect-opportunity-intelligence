type Signal =
  | Readonly<{ kind: "appointment_service" | "manual_intake" }>
  | Readonly<{ kind: "intake_issue"; repeatedStatus?: 404 | 410 }>
  | Readonly<{ kind: "public_channel"; channel: string }>
  | Readonly<{ kind: "market"; sector: string; region: string }>
  | Readonly<{ kind: "equivalent_solution" }>
  | Readonly<{
      kind: "offer_exclusion";
      offerVersionId: string;
      exclusionId: string;
    }>;

export type Observation = Readonly<
  {
    id: string;
    candidateId: string;
    signal: Signal;
    observedAt: number;
    expiresAt?: number;
    source: Readonly<{
      id: string;
      url: string;
      kind: "public_page" | "public_get_check" | "search_snippet";
      allowedForScoring: boolean;
      rightsVersion: string;
    }>;
    method: string;
    extractorVersion: string;
    confidence: "high" | "medium" | "low";
    confidenceReason: string;
    scope: string;
    reference: string;
  } & (
    | { status: "observed"; verdict: "supports" | "refutes" }
    | { status: "contradictory" }
    | { status: "not_detected" | "not_checked" | "inaccessible" }
  )
>;

const freshnessMs = 30 * 24 * 60 * 60 * 1000;

export type UsableObservation = Readonly<{
  observation: Observation;
  stale: boolean;
}>;

export function usableObservation(
  observation: Observation,
  candidateId: string,
  evaluatedAt: number,
): UsableObservation | undefined {
  const { source, observedAt, expiresAt, signal, status } = observation;
  if (
    observation.candidateId !== candidateId ||
    source.allowedForScoring !== true ||
    (source.kind !== "public_page" && source.kind !== "public_get_check") ||
    (observation.confidence !== "high" &&
      observation.confidence !== "medium") ||
    !Number.isSafeInteger(observedAt) ||
    observedAt <= 0 ||
    observedAt > evaluatedAt ||
    (expiresAt !== undefined &&
      (!Number.isSafeInteger(expiresAt) || expiresAt < observedAt)) ||
    [
      observation.id,
      source.id,
      source.rightsVersion,
      observation.method,
      observation.extractorVersion,
      observation.confidenceReason,
      observation.scope,
      observation.reference,
    ].some((value) => typeof value !== "string" || !value.trim())
  ) {
    return;
  }

  const url = URL.parse(source.url);
  if (
    !url ||
    !["http:", "https:"].includes(url.protocol) ||
    url.username ||
    url.password
  )
    return;

  if (
    (signal.kind === "intake_issue" || signal.kind === "equivalent_solution") &&
    source.kind !== "public_get_check"
  ) {
    return;
  }
  if (
    signal.kind === "intake_issue" &&
    status === "observed" &&
    observation.verdict === "supports" &&
    signal.repeatedStatus !== 404 &&
    signal.repeatedStatus !== 410
  ) {
    return;
  }

  const freshUntil = Math.min(observedAt + freshnessMs, expiresAt ?? Infinity);
  return { observation, stale: evaluatedAt >= freshUntil };
}
