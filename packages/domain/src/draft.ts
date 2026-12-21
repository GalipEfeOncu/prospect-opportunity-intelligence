import { usableObservation, type Observation } from "./evidence.ts";

export type DraftClaimInput = Readonly<{
  position: number;
  subject: "company" | "offer";
  candidateId: string;
  /** The stored observation a company claim points to; missing means it was removed. */
  observation?: Observation;
}>;

export type DraftClaimState =
  /** The offer sentence points to the run's fixed, immutable offer version. */
  | "offer_version"
  /** The source observation is usable and still fresh. */
  | "current"
  /** The source observation passed its freshness or expiry time after the draft was made. */
  | "expired"
  /** The source observation is missing or no longer usable as evidence. */
  | "unavailable";

export type DraftReview = Readonly<{
  /** `review_required` blocks treating the draft as ready until evidence is re-checked. */
  status: "ready" | "review_required";
  claims: readonly Readonly<{ position: number; state: DraftClaimState }>[];
}>;

const draftableSignals = new Set([
  "appointment_service",
  "manual_intake",
  "intake_issue",
  "market",
]);

/**
 * Decides, at reopen time, whether the evidence behind each stored sentence is
 * still usable. It never edits the draft: the text stays as written and the
 * caller shows which sentences need a new look.
 */
export function reviewDraft(
  claims: readonly DraftClaimInput[],
  evaluatedAt: number,
): DraftReview {
  const reviewed = claims.map(
    ({ position, subject, candidateId, observation }) => {
      if (subject === "offer") {
        return { position, state: "offer_version" as const };
      }
      const usable =
        observation &&
        observation.status === "observed" &&
        observation.verdict === "supports" &&
        draftableSignals.has(observation.signal.kind)
          ? usableObservation(observation, candidateId, evaluatedAt)
          : undefined;
      return {
        position,
        state: !usable
          ? ("unavailable" as const)
          : usable.stale
            ? ("expired" as const)
            : ("current" as const),
      };
    },
  );
  const companyCount = claims.filter(
    ({ subject }) => subject === "company",
  ).length;
  const needsReview =
    companyCount === 0 ||
    reviewed.some(
      ({ state }) => state === "expired" || state === "unavailable",
    );
  return {
    status: needsReview ? "review_required" : "ready",
    claims: reviewed,
  };
}
