import assert from "node:assert/strict";
import test from "node:test";
import {
  createOfferVersion,
  evaluateFit,
  rubricVersion,
  type Observation,
} from "../src/index.ts";
import {
  appointment,
  brokenLink,
  candidate,
  channel,
  day,
  equivalent,
  evaluatedAt,
  fullEvidence,
  manual,
  market,
  observed,
  offer,
  offerInput,
} from "./fixtures.ts";

type Input = Parameters<typeof evaluateFit>[0];

function score(
  observations: readonly Observation[],
  options: Partial<Input> = {},
) {
  const result = evaluateFit({
    observations,
    offer,
    candidate,
    evaluatedAt,
    ...options,
  });
  assert.notEqual(result.status, "unsupported");
  if (result.status === "unsupported")
    throw new Error("Expected a scored offer.");
  return result;
}

test("records pinned versions, weighted contributions, references and separate coverage", () => {
  const result = score(fullEvidence);
  assert.equal(result.rubricVersion, rubricVersion);
  assert.equal(result.offerVersionId, offer.id);
  assert.equal(result.fitScore, 100);
  assert.equal(result.coverage, 1);
  assert.equal(result.eligibleForHighFit, true);
  assert.deepEqual(
    result.components.map(({ points }) => points),
    [25, 25, 25, 15, 10],
  );
  assert.deepEqual(
    result.components.map(({ observationIds }) => observationIds),
    [[appointment.id], [manual.id], [brokenLink.id], [channel.id], [market.id]],
  );
});

test("keeps unknown, unchecked and inaccessible evidence out of both numerators", () => {
  const result = score([
    appointment,
    { ...manual, status: "inaccessible" },
    { ...brokenLink, status: "not_detected" },
    { ...channel, status: "not_checked" },
  ]);
  assert.equal(result.fitScore, 25);
  assert.equal(result.coverage, 0.25);
  assert.equal(result.components[2].reason, "unknown");
  assert.deepEqual(result.components[2].observationIds, [brokenLink.id]);
  assert.equal(score([], { threshold: 0 }).eligibleForHighFit, false);
});

test("counts an explicit refutation toward coverage and gives contradictions no weight", () => {
  const counter = {
    ...manual,
    id: "counter-manual",
    verdict: "refutes",
  } as const;
  const result = score([appointment, counter]);
  assert.equal(result.fitScore, 25);
  assert.equal(result.coverage, 0.5);
  assert.equal(result.components[1].reason, "refuted");

  const conflict = score([
    appointment,
    manual,
    counter,
    { ...brokenLink, status: "contradictory" },
  ]);
  assert.equal(conflict.fitScore, 25);
  assert.equal(conflict.coverage, 0.25);
  assert.equal(conflict.components[1].reason, "contradictory");
  assert.equal(conflict.components[2].reason, "contradictory");
  assert.deepEqual(conflict.components[1].observationIds, [
    counter.id,
    manual.id,
  ]);
});

test("uses the supplied clock and the earlier of the 30-day or source expiry", () => {
  const result = score([
    { ...appointment, observedAt: evaluatedAt - 30 * day },
    { ...manual, expiresAt: evaluatedAt },
    { ...market, observedAt: evaluatedAt + day },
    channel,
  ]);
  assert.equal(result.fitScore, 15);
  assert.equal(result.coverage, 0.15);
  assert.equal(result.components[0].reason, "stale");
  assert.equal(result.components[1].reason, "stale");
  assert.equal(result.components[4].reason, "unknown");
  assert.equal(
    score([appointment], { evaluatedAt: appointment.observedAt + 30 * day - 1 })
      .fitScore,
    25,
  );
});

test("excludes confirmed and unresolved equivalent solutions and blocks the gap claim", () => {
  const result = score([...fullEvidence, equivalent]);
  assert.equal(result.status, "excluded");
  assert.equal(result.fitScore, 75);
  assert.equal(result.eligibleForHighFit, false);
  assert.deepEqual(result.exclusionReasons, ["already_served_or_unclear"]);
  assert.equal(
    result.equivalentSolution.status,
    "equivalent_solution_detected",
  );
  assert.deepEqual(result.components[2].observationIds, [equivalent.id]);
  assert.equal(result.components[2].points, 0);

  for (const observation of [
    { ...equivalent, status: "contradictory" },
    { ...equivalent, observedAt: evaluatedAt - 31 * day },
  ] as const) {
    const unclear = score([...fullEvidence, observation]);
    assert.equal(unclear.equivalentSolution.status, "unclear");
    assert.equal(unclear.eligibleForHighFit, false);
    assert.equal(unclear.components[2].reason, "equivalent_solution");
  }

  const oldCounter = {
    ...equivalent,
    observedAt: evaluatedAt - 31 * day,
    verdict: "refutes",
  } as const;
  assert.equal(score([...fullEvidence, oldCounter]).eligibleForHighFit, true);
});

test("requires current authorized evidence from the selected candidate and a repeatable public check for a broken route", () => {
  const result = score([
    { ...appointment, candidateId: "different-candidate" },
    { ...manual, source: { ...manual.source, kind: "search_snippet" } },
    { ...market, source: { ...market.source, allowedForScoring: false } },
    { ...channel, confidence: "low" },
    { ...channel, source: { ...channel.source, url: "file:///fixture" } },
    { ...channel, scope: "" },
    { ...brokenLink, signal: { kind: "intake_issue" } },
    { ...brokenLink, source: { ...brokenLink.source, kind: "public_page" } },
  ]);
  assert.equal(result.fitScore, 0);
  assert.equal(result.coverage, 0);
  assert.equal(
    score([
      ...fullEvidence,
      {
        ...equivalent,
        source: { ...equivalent.source, kind: "search_snippet" },
      },
    ]).eligibleForHighFit,
    true,
  );
});

test("does not inflate repeated signals and returns the same result in any input order", () => {
  const evidence = [
    ...fullEvidence,
    manual,
    { ...manual, id: "another-source" },
  ];
  const result = score(evidence);
  assert.equal(result.fitScore, 100);
  assert.deepEqual(result.components[1].observationIds, [
    "another-source",
    manual.id,
  ]);
  assert.deepEqual(result, score(evidence.toReversed()));
});

test("honors the pinned offer conditions and excludes only applicable hard exclusions", () => {
  const nextOffer = createOfferVersion({
    ...offer,
    id: "offer-intake-v2",
    version: 2,
    regions: ["tr-44"],
    requiredChannel: "phone",
  });
  const evidence = [
    ...fullEvidence,
    observed("hard-exclusion", {
      kind: "offer_exclusion",
      offerVersionId: offer.id,
      exclusionId: "no-web-channel",
    }),
  ];
  const original = score(evidence);
  assert.equal(original.status, "excluded");
  assert.deepEqual(original.exclusionReasons, ["offer_exclusion"]);
  assert.deepEqual(original.exclusionObservationIds, ["hard-exclusion"]);
  const updated = score(evidence, { offer: nextOffer });
  assert.equal(updated.status, "evaluated");
  assert.equal(updated.fitScore, 75);
  assert.equal(updated.eligibleForHighFit, true);
  assert.equal(score(fullEvidence).fitScore, 100);
});

test("a verified market pair counts independently of a different refuted pair", () => {
  const otherMarket = observed(
    "other-market",
    { kind: "market", sector: "appointments", region: "tr-44" },
    "refutes",
  );
  assert.equal(score([market, otherMarket]).fitScore, 10);
  assert.equal(score([otherMarket]).fitScore, 0);
  assert.equal(score([otherMarket]).coverage, 0.1);
});

test("keeps uncertain identities out of the list and respects the threshold", () => {
  assert.equal(
    score(fullEvidence, {
      candidate: { ...candidate, identityMatch: "uncertain" },
    }).eligibleForHighFit,
    false,
  );
  assert.equal(
    score([appointment, manual, brokenLink], { threshold: 75 })
      .eligibleForHighFit,
    true,
  );
  assert.equal(
    score([appointment, manual, brokenLink], { threshold: 76 })
      .eligibleForHighFit,
    false,
  );
  assert.throws(() => score([], { threshold: Number.NaN }), RangeError);
});

test("returns unsupported without a numeric score for other service families", () => {
  const result = evaluateFit({
    offer: createOfferVersion({ ...offer, serviceFamily: "other-service" }),
    candidate,
    evaluatedAt,
    observations: fullEvidence,
  });
  assert.equal(result.status, "unsupported");
  assert.equal(result.eligibleForHighFit, false);
  assert.equal("fitScore" in result, false);
});

test("copies and freezes the offer snapshot and validates conditions", () => {
  const input = structuredClone(offerInput);
  const snapshot = createOfferVersion(input);
  input.sectors.push("a-new-sector");
  input.exclusions[0].description = "Değişti";
  input.priceRange.minMinor = 0;
  assert.equal(Object.isFrozen(snapshot), true);
  assert.equal(Object.isFrozen(snapshot.exclusions[0]), true);
  assert.deepEqual(snapshot.sectors, offerInput.sectors);
  assert.deepEqual(snapshot.exclusions, offerInput.exclusions);
  assert.deepEqual(snapshot.priceRange, offerInput.priceRange);
  assert.throws(
    () => createOfferVersion({ ...input, requiredChannel: null }),
    RangeError,
  );
  assert.throws(() => createOfferVersion({ ...input, version: 0 }), RangeError);
  assert.throws(
    () =>
      createOfferVersion({
        ...input,
        priceRange: { ...input.priceRange, minMinor: 400_000 },
      }),
    RangeError,
  );
});
