import {
  createOfferVersion,
  type Observation,
  type OfferVersion,
} from "../src/index.ts";

export const evaluatedAt = Date.UTC(2026, 11, 11, 12);
export const day = 24 * 60 * 60 * 1000;
export const candidate = {
  id: "candidate-demo-1",
  identityMatch: "confirmed",
} as const;

export const offerInput = {
  id: "offer-intake-v1",
  offerId: "offer-intake",
  version: 1,
  serviceFamily: "appointment-intake",
  name: "Randevu talebi düzenleme",
  problemSolved:
    "Randevu taleplerini çevrim içi toplayıp WhatsApp'a yönlendirir.",
  sectors: ["appointments"],
  regions: ["tr-23", "tr-44"],
  requiredChannel: "whatsapp",
  integrations: ["whatsapp"],
  exclusions: [
    {
      id: "no-web-channel",
      description: "Kanalı kapalı tutmayı şart koşan işletme",
    },
  ],
  priceRange: { minMinor: 100_000, maxMinor: 200_000, currency: "TRY" },
} satisfies OfferVersion;

export const offer = createOfferVersion(offerInput);

export function observed(
  id: string,
  signal: Observation["signal"],
  verdict: "supports" | "refutes" = "supports",
) {
  return {
    id,
    candidateId: candidate.id,
    signal,
    observedAt: evaluatedAt - day,
    source: {
      id: "synthetic-site",
      url: "https://randevu.atolye.example/hizmetler",
      kind: "public_page",
      allowedForScoring: true,
      rightsVersion: "synthetic-v1",
    },
    status: "observed",
    verdict,
    method: "fixture",
    extractorVersion: "1",
    confidence: "high",
    confidenceReason: "Kurmaca sayfada açık ifade var.",
    scope: "Yalnız herkese açık örnek hizmet sayfası.",
    reference: "fixture/synthetic-site/hizmetler",
  } as const satisfies Observation;
}

const getCheck = {
  ...observed("get-check", { kind: "equivalent_solution" }).source,
  kind: "public_get_check",
} as const;

export const appointment = observed("appointment", {
  kind: "appointment_service",
});
export const manual = observed("manual", { kind: "manual_intake" });
export const channel = observed("channel", {
  kind: "public_channel",
  channel: "whatsapp",
});
export const market = observed("market", {
  kind: "market",
  sector: "appointments",
  region: "tr-23",
});
export const brokenLink = {
  ...observed("broken-link", { kind: "intake_issue", repeatedStatus: 404 }),
  source: { ...getCheck, url: "https://randevu.atolye.example/rezervasyon" },
} as const satisfies Observation;
export const equivalent = {
  ...observed("equivalent", { kind: "equivalent_solution" }),
  source: { ...getCheck, url: "https://randevu.atolye.example/randevu-al" },
} as const satisfies Observation;

export const fullEvidence = [
  appointment,
  manual,
  channel,
  market,
  brokenLink,
] as const;
