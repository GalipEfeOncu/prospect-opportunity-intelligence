import assert from "node:assert/strict";
import test from "node:test";
import { reviewDraft, type DraftClaimInput } from "../src/index.ts";
import {
  appointment,
  brokenLink,
  candidate,
  channel,
  day,
  equivalent,
  evaluatedAt,
  manual,
} from "./fixtures.ts";

const company = (
  position: number,
  observation?: DraftClaimInput["observation"],
): DraftClaimInput => ({
  position,
  subject: "company",
  candidateId: candidate.id,
  observation,
});
const offerClaim = (position: number): DraftClaimInput => ({
  position,
  subject: "offer",
  candidateId: candidate.id,
});

test("a draft with fresh supporting evidence is ready", () => {
  assert.deepEqual(
    reviewDraft(
      [company(1, appointment), company(2, brokenLink), offerClaim(3)],
      evaluatedAt,
    ),
    {
      status: "ready",
      claims: [
        { position: 1, state: "current" },
        { position: 2, state: "current" },
        { position: 3, state: "offer_version" },
      ],
    },
  );
});

test("evidence that ages out after the draft was made requires review", () => {
  const later = evaluatedAt + 30 * day;
  const review = reviewDraft([company(1, appointment), offerClaim(2)], later);
  assert.equal(review.status, "review_required");
  assert.deepEqual(review.claims, [
    { position: 1, state: "expired" },
    { position: 2, state: "offer_version" },
  ]);
  const expiring = { ...manual, expiresAt: evaluatedAt - 1 };
  assert.equal(
    reviewDraft([company(1, expiring), offerClaim(2)], evaluatedAt).claims[0]
      ?.state,
    "expired",
  );
});

test("one stale sentence marks the whole draft without hiding fresh ones", () => {
  const old = { ...appointment, id: "old", observedAt: evaluatedAt - 29 * day };
  const review = reviewDraft(
    [company(1, old), company(2, manual), offerClaim(3)],
    evaluatedAt + 2 * day,
  );
  assert.equal(review.status, "review_required");
  assert.deepEqual(
    review.claims.map(({ state }) => state),
    ["expired", "current", "offer_version"],
  );
});

test("missing, refuting, other-candidate or non-draftable evidence is unavailable", () => {
  const states = reviewDraft(
    [
      company(1),
      company(2, channel),
      company(3, equivalent),
      company(4, { ...manual, candidateId: "someone-else" }),
      company(5, { ...manual, status: "not_detected" }),
      offerClaim(6),
    ],
    evaluatedAt,
  );
  assert.equal(states.status, "review_required");
  assert.deepEqual(
    states.claims.map(({ state }) => state),
    [
      "unavailable",
      "unavailable",
      "unavailable",
      "unavailable",
      "unavailable",
      "offer_version",
    ],
  );
});

test("a draft without any company sentence is never ready", () => {
  assert.equal(
    reviewDraft([offerClaim(1)], evaluatedAt).status,
    "review_required",
  );
});
