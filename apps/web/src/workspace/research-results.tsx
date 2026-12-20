import Link from "next/link";
import { createDraft } from "../app/actions";
import type {
  ResearchCandidate,
  ResearchObservation,
} from "../server/workspace-data";

const ruleLabels: Record<string, string> = {
  appointment_service: "Randevulu hizmet",
  manual_intake: "Telefonla veya mesajla talep",
  intake_issue: "Rezervasyon bağlantısında sorun",
  public_channel: "Uygun iletişim kanalı",
  market: "Sektör ve bölge uyumu",
};
const assessmentLabels: Record<string, string> = {
  supported: "Gözlem destekliyor",
  refuted: "Karşı kanıt var",
  contradictory: "Kanıtlar çelişkili",
  stale: "Kanıt eski",
  unknown: "Yeterli kanıt yok",
  equivalent_solution: "Eşdeğer çözüm var veya doğrulanmalı",
};
const observationLabels: Record<string, string> = {
  observed: "Gözlem",
  not_detected: "İncelenen yerde görülmedi",
  not_checked: "Kontrol edilmedi",
  inaccessible: "Kaynak erişilemedi",
  contradictory: "Gözlemler çelişkili",
};
const draftNotices: Record<string, string> = {
  no_usable_evidence:
    "Bu aday için taslakta kullanılabilecek güncel bir gözlem yok. Taslak hazırlanmadı.",
  candidate_not_draftable: "Bu aday için taslak hazırlanamaz.",
  run_not_ready: "Araştırma tamamlanmadan taslak hazırlanamaz.",
  offer_version_mismatch:
    "Teklif sürümü bu araştırmayla eşleşmiyor. Araştırmayı yeniden başlat.",
  candidate_not_found: "Aday bulunamadı.",
};
const formattedDate = new Intl.DateTimeFormat("tr-TR", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Europe/Istanbul",
});

export function CandidateList({
  candidates,
  selected,
  runPath,
}: {
  candidates: ResearchCandidate[];
  selected?: string;
  runPath: string;
}) {
  return (
    <section
      className="panel collection candidate-list"
      aria-labelledby="candidate-list-title"
    >
      <div className="collection-head">
        <h2 id="candidate-list-title">İncelenen adaylar</h2>
      </div>
      <ul className="entry-list">
        {candidates.map(({ id, name, domain, assessment }) => (
          <li key={id}>
            <Link
              className="entry-row candidate-row"
              href={`${runPath}?candidate=${id}#candidate-evidence`}
              aria-current={id === selected ? "true" : undefined}
            >
              <span>
                <strong>{name}</strong>
                <small>{domain}</small>
              </span>
              <span className="candidate-summary">
                <strong>
                  {assessment ? `${assessment.fitScore} / 100` : "Puan yok"}
                </strong>
                <small>
                  {assessment?.eligibleForHighFit
                    ? "Eşik üstü"
                    : assessment?.status === "excluded"
                      ? "Listeden çıkarıldı"
                      : assessment
                        ? "Eşik altı"
                        : "Bilgi yetersiz"}
                </small>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function CandidateEvidence({
  candidate,
  observations,
  runPath,
  runId,
  draftId,
  draftError,
}: {
  candidate: ResearchCandidate;
  observations: ResearchObservation[];
  runPath: string;
  runId: string;
  draftId: string | null;
  draftError?: string;
}) {
  const { assessment } = candidate;
  const evidenceIds = new Set(observations.map(({ id }) => id));
  return (
    <section
      id="candidate-evidence"
      className="panel evidence-panel"
      aria-labelledby="evidence-title"
    >
      <Link
        className="mobile-results-back back-link"
        href={`${runPath}#candidate-list-title`}
      >
        Adaylara dön
      </Link>
      <header className="evidence-heading">
        <h2 id="evidence-title">{candidate.name}</h2>
        <p>{candidate.domain}</p>
      </header>
      {assessment ? (
        <>
          <dl className="evidence-metrics">
            <div>
              <dt>Uygunluk</dt>
              <dd>
                {assessment.fitScore} <span>/ 100</span>
              </dd>
            </div>
            <div>
              <dt>Kanıt kapsamı</dt>
              <dd>%{Math.round(assessment.coverage * 100)}</dd>
            </div>
          </dl>
          <p className="evidence-caption">
            Uygunluk, seçili teklife göre hesaplanır. Kanıt kapsamı,
            değerlendirilebilen kuralların ağırlığını gösterir.
          </p>
          {assessment.equivalentSolution.status ===
            "equivalent_solution_detected" && (
            <p className="notice">
              Örnek kayıtta eşdeğer bir randevu çözümü var. Aday yüksek uygunluk
              listesine alınmadı.
            </p>
          )}
          <section className="draft-entry" aria-labelledby="draft-entry-title">
            <h3 id="draft-entry-title">Taslak</h3>
            {assessment.status === "evaluated" ? (
              <>
                <p className="evidence-caption">
                  Yerel şablon, yalnız bu adayın güncel gözlemlerinden ve
                  araştırmanın kayıtlı teklif metninden cümle kurar. Hiçbir yere
                  gönderilmez.
                </p>
                {draftError && draftNotices[draftError] && (
                  <p className="notice" role="alert">
                    {draftNotices[draftError]}
                  </p>
                )}
                {draftId ? (
                  <Link
                    className="button"
                    href={`${runPath}/drafts/${draftId}`}
                  >
                    Taslağı aç
                  </Link>
                ) : (
                  <form action={createDraft}>
                    <input name="runId" type="hidden" value={runId} />
                    <input
                      name="candidateId"
                      type="hidden"
                      value={candidate.id}
                    />
                    <button className="button" type="submit">
                      Taslak hazırla
                    </button>
                  </form>
                )}
              </>
            ) : (
              <p className="evidence-caption">
                Eşdeğer çözüm nedeniyle listeden çıkarılan aday için taslak
                hazırlanmaz.
              </p>
            )}
          </section>
          <h3>Puan katkıları</h3>
          <ul className="contributions">
            {assessment.components.map((component) => (
              <li key={component.rule}>
                <span>
                  <strong>{ruleLabels[component.rule]}</strong>
                  <small>{assessmentLabels[component.reason]}</small>
                </span>
                <span className="contribution-value">
                  {component.points} / {component.weight}
                </span>
                {component.observationIds.some((id) => evidenceIds.has(id)) && (
                  <div className="evidence-links">
                    {component.observationIds
                      .filter((id) => evidenceIds.has(id))
                      .map((id, index, links) => (
                        <a
                          href={`#evidence-${id}`}
                          key={id}
                          aria-label={`${ruleLabels[component.rule]} kanıtı${links.length > 1 ? ` ${index + 1}` : ""}`}
                        >
                          {links.length > 1
                            ? `Kanıt ${index + 1}`
                            : "Kanıtı göster"}
                        </a>
                      ))}
                  </div>
                )}
              </li>
            ))}
          </ul>
        </>
      ) : (
        <p className="notice">
          Örnek kaynak erişilemediği için bu adaya puan verilmedi.
        </p>
      )}
      <h3>Kaynak gözlemleri</h3>
      {observations.map(({ id, excerpt, observation }) => (
        <article
          className="evidence-observation"
          id={`evidence-${id}`}
          key={id}
          tabIndex={-1}
        >
          <small>{observationLabels[observation.status]}</small>
          <p className="observation-excerpt">{excerpt}</p>
          <p className="observation-source">{observation.source.url}</p>
          <p className="evidence-caption">
            Örnek kontrol ·{" "}
            <time dateTime={new Date(observation.observedAt).toISOString()}>
              {formattedDate.format(observation.observedAt)}
            </time>
          </p>
          <p className="evidence-caption">
            {observation.scope} {observation.confidenceReason}
          </p>
        </article>
      ))}
    </section>
  );
}
