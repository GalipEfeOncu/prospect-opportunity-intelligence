import Link from "next/link";
import type { DraftClaimState } from "@prospect/domain";
import type { ResearchDraft } from "../server/workspace-data";
import { DraftEditor } from "./draft-editor";

const stateLabels: Record<DraftClaimState, string> = {
  offer_version: "Sabit teklif sürümü",
  current: "Kanıt güncel",
  expired: "Kanıtın süresi geçti",
  unavailable: "Kanıt kullanılamıyor",
};
const formattedDate = new Intl.DateTimeFormat("tr-TR", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Europe/Istanbul",
});

export function DraftReview({
  draft,
  runId,
}: {
  draft: ResearchDraft;
  runId: string;
}) {
  const runPath = `/research/${runId}`;
  const candidatePath = `${runPath}?candidate=${draft.candidateId}`;
  const states = new Map(
    draft.review.claims.map(({ position, state }) => [position, state]),
  );
  const ready = draft.review.status === "ready";
  const visibleClaims = draft.positions.flatMap((position) =>
    draft.claims.filter((claim) => claim.position === position),
  );
  visibleClaims.push(
    ...draft.claims.filter(({ subject }) => subject === "offer"),
  );
  return (
    <>
      <Link className="back-link" href={`${candidatePath}#candidate-evidence`}>
        Adaya dön
      </Link>
      <div className="page-title">
        <div>
          <h1>Taslak: {draft.candidateName}</h1>
          <p>Sentetik örnek · Yerel şablon · Hiçbir yere gönderilmez</p>
        </div>
        <span
          className="run-status"
          data-state={ready ? "completed" : "failed"}
        >
          {ready ? "Hazır" : "İnceleme gerekli"}
        </span>
      </div>
      {!ready && (
        <p className="notice" role="status">
          Bu taslağın bazı dayanakları artık güncel değil. Metin olduğu gibi
          duruyor ve ilgili cümleler aşağıda işaretli. Eski cümleyi çıkar veya
          yeni dayanak bulmak için araştırmayı yeniden çalıştır.
        </p>
      )}
      <section className="panel draft-panel" aria-labelledby="draft-text-title">
        <h2 id="draft-text-title">Taslak metni</h2>
        <dl className="facts">
          <div>
            <dt>Konu</dt>
            <dd>{draft.subject}</dd>
          </div>
        </dl>
        <p className="draft-body">{draft.body}</p>
        <DraftEditor draft={draft} runId={runId} />
        <p className="evidence-caption">
          Teklif: {draft.offer.name} · Sürüm {draft.offer.version} · Oluşturuldu{" "}
          <time dateTime={new Date(draft.createdAt).toISOString()}>
            {formattedDate.format(new Date(draft.createdAt))}
          </time>
        </p>
        <Link href={`${runPath}#run-drafts`}>
          Araştırmanın taslaklarına dön
        </Link>
      </section>
      <section
        className="panel draft-panel"
        aria-labelledby="draft-evidence-title"
      >
        <h2 id="draft-evidence-title">Dayanaklar</h2>
        <p className="evidence-caption">
          Her cümle kayıtlı bir gözleme veya bu araştırmanın sabit teklif
          sürümüne bağlıdır.
        </p>
        <ol className="draft-claims">
          {visibleClaims.map(({ position, subject, text, observation }) => {
            const state = states.get(position) ?? "unavailable";
            return (
              <li key={position} data-state={state}>
                <p className="draft-claim-text">{text}</p>
                <p className="draft-claim-state">
                  <strong>{stateLabels[state]}</strong>
                  {subject === "offer" &&
                    ` · ${draft.offer.name}, sürüm ${draft.offer.version}`}
                </p>
                {observation && (
                  <>
                    <p className="observation-source">
                      {observation.observation.source.url}
                    </p>
                    <p className="evidence-caption">
                      Örnek kontrol ·{" "}
                      <time
                        dateTime={new Date(
                          observation.observation.observedAt,
                        ).toISOString()}
                      >
                        {formattedDate.format(
                          observation.observation.observedAt,
                        )}
                      </time>
                    </p>
                    <a
                      className="draft-evidence-link"
                      href={`${candidatePath}#evidence-${observation.id}`}
                      aria-label={`${position}. cümlenin kanıtını göster`}
                    >
                      Kanıtı göster
                    </a>
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </section>
    </>
  );
}
