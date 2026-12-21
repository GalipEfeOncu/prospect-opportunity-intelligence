import { randomUUID } from "node:crypto";
import {
  createOfferVersion,
  evaluateFit,
  rubricVersion,
  type FitResult,
  type Observation,
  type OfferVersion,
} from "@prospect/domain";

type FixtureEvidence = {
  path: string;
  signal: Observation["signal"];
  excerpt: string;
} & (
  | { status: "observed"; verdict: "supports" | "refutes" }
  | { status: "not_detected" | "inaccessible" }
);

type CandidateFixture = {
  name: string;
  domain: string;
  readable: boolean;
  observations: readonly FixtureEvidence[];
};

const serviceObservation = {
  path: "/hizmetler",
  status: "observed",
  verdict: "supports",
  signal: { kind: "appointment_service" },
  excerpt: "Seanslarımız randevuyla yapılır.",
} as const satisfies FixtureEvidence;
const phoneObservation = {
  path: "/randevu",
  status: "observed",
  verdict: "supports",
  signal: { kind: "manual_intake" },
  excerpt: "Randevu taleplerini telefonla alıyoruz.",
} as const satisfies FixtureEvidence;
const marketObservation = {
  path: "/hakkimizda",
  status: "observed",
  verdict: "supports",
  signal: { kind: "market", sector: "appointments", region: "tr-23" },
  excerpt: "Elazığ'da randevulu hizmet veriyoruz.",
} as const satisfies FixtureEvidence;

const elazig: readonly CandidateFixture[] = [
  {
    name: "Örnek Ritim Hareket Atölyesi",
    domain: "ritim-hareket.example",
    readable: true,
    observations: [
      serviceObservation,
      phoneObservation,
      marketObservation,
      {
        path: "/rezervasyon",
        status: "observed",
        verdict: "supports",
        signal: { kind: "intake_issue", repeatedStatus: 404 },
        excerpt: "İki örnek kontrolde rezervasyon bağlantısı 404 yanıtı verdi.",
      },
      {
        path: "/iletisim",
        status: "observed",
        verdict: "refutes",
        signal: { kind: "public_channel", channel: "whatsapp" },
        excerpt: "WhatsApp iletişim kanalımız bulunmuyor.",
      },
    ],
  },
  {
    name: "Örnek Denge Bakım Atölyesi",
    domain: "denge-bakim.example",
    readable: true,
    observations: [
      serviceObservation,
      phoneObservation,
      marketObservation,
      {
        path: "/randevu",
        status: "not_detected",
        signal: { kind: "intake_issue" },
        excerpt:
          "İncelenen örnek sayfada hata veren bir rezervasyon bağlantısı görülmedi.",
      },
    ],
  },
  {
    name: "Örnek Çınar Seans Merkezi",
    domain: "cinar-seans.example",
    readable: false,
    observations: [
      {
        path: "/hizmetler",
        status: "inaccessible",
        signal: { kind: "appointment_service" },
        excerpt:
          "Örnek sayfa yanıt vermedi. Hizmet ve randevu bilgisi değerlendirilemedi.",
      },
    ],
  },
  {
    name: "Örnek Uyum Stüdyosu",
    domain: "uyum-seans.example",
    readable: true,
    observations: [
      serviceObservation,
      marketObservation,
      {
        path: "/randevu",
        status: "observed",
        verdict: "supports",
        signal: { kind: "equivalent_solution" },
        excerpt: "Örnek randevu ekranında çevrim içi talep adımı mevcut.",
      },
    ],
  },
];

export type FixtureJob = {
  tenantId: string;
  runId: string;
  leaseId: string;
  region: string;
  targetCount: number;
  threshold: number;
  limit: number;
  rubricVersion: string;
  offer: OfferVersion;
};

export type CandidateResult = {
  id: string;
  name: string;
  domain: string;
  assessment: Exclude<FitResult, { status: "unsupported" }> | null;
  evidence: { observation: Observation; excerpt: string }[];
};

export function discoverFixtures(region: string) {
  return region === "tr-23" ? elazig : [];
}

export function evaluateFixtures(
  job: FixtureJob,
  candidates: readonly CandidateFixture[],
  evaluatedAt: number,
) {
  if (job.rubricVersion !== rubricVersion)
    throw new Error("Unsupported fixture rubric");
  const offer = createOfferVersion(job.offer);
  const results: CandidateResult[] = [];
  let qualified = 0;
  for (const candidate of candidates.slice(0, job.limit)) {
    const id = randomUUID();
    const evidence = candidate.observations.map(
      ({ path, excerpt, ...fixture }) => {
        const observation: Observation = {
          ...fixture,
          id: randomUUID(),
          candidateId: id,
          observedAt: evaluatedAt,
          source: {
            id: candidate.domain + path,
            url: `https://${candidate.domain}${path}`,
            kind: ["intake_issue", "equivalent_solution"].includes(
              fixture.signal.kind,
            )
              ? "public_get_check"
              : "public_page",
            allowedForScoring: true,
            rightsVersion: "local-fixtures-v1",
          },
          method: "fixture",
          extractorVersion: "fixture-v1",
          confidence: candidate.readable ? "high" : "low",
          confidenceReason: candidate.readable
            ? "Olgu örnek kayıtta açıkça belirtilmiş."
            : "Örnek kaynak yanıt vermedi.",
          scope: "Yalnız belirtilen sentetik örnek sayfa.",
          reference: candidate.domain + path,
        };
        return { observation, excerpt };
      },
    );
    const assessment = candidate.readable
      ? evaluateFit({
          offer,
          candidate: { id, identityMatch: "confirmed" },
          observations: evidence.map(({ observation }) => observation),
          evaluatedAt,
          threshold: job.threshold,
        })
      : null;
    if (assessment?.status === "unsupported")
      throw new Error("Unsupported fixture offer");
    results.push({
      id,
      name: candidate.name,
      domain: candidate.domain,
      assessment,
      evidence,
    });
    if (assessment?.eligibleForHighFit && ++qualified >= job.targetCount) break;
  }
  return results;
}
