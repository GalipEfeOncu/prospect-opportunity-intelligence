import Link from "next/link";
import { notFound } from "next/navigation";
import { isUuid } from "../../../../server/form-api";
import {
  getCandidates,
  getObservations,
  getResearch,
  getResearchDrafts,
  requireDemoWorkspace,
} from "../../../../server/workspace-data";
import { regionName, runLabels } from "../../../../workspace/fields";
import {
  CandidateEvidence,
  CandidateList,
} from "../../../../workspace/research-results";
import { ResearchProgress } from "../../../../workspace/research-progress";
import { DraftList } from "../../../../workspace/draft-list";

export const metadata = { title: "Araştırma ayrıntısı" };

const stopMessages: Record<string, string> = {
  target_met: "Hedeflenen sayıda eşik üstü aday bulundu.",
  fixture_exhausted:
    "Örnek kayıtlar incelendi. Hedefin altında eşik üstü aday bulundu.",
  no_candidates: "Seçilen bölge için örnek aday bulunamadı.",
  fixture_unavailable:
    "Bazı örnek kaynaklar değerlendirilemedi. Erişilemeyen analizler hak tüketmedi.",
  analysis_limit:
    "Analiz tavanına ulaşıldı. İncelenmeyen adaylara puan verilmedi.",
  canceled: "Araştırma iptal edildi ve ayrılan analiz hakkı serbest bırakıldı.",
  fixture_error:
    "Örnek araştırma tamamlanamadı. Ayrılan analiz hakkı serbest bırakıldı.",
};

export default async function ResearchDetail({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ candidate?: string; draft?: string }>;
}) {
  const [{ id }, query] = await Promise.all([params, searchParams]);
  const workspace = await requireDemoWorkspace();
  if (!isUuid(id)) notFound();
  const run = await getResearch(workspace, id);
  if (!run) notFound();
  const active = ["queued", "discovering", "analyzing"].includes(run.state);
  const [candidates, drafts] = active
    ? [[], []]
    : await Promise.all([
        getCandidates(workspace, id),
        getResearchDrafts(workspace, id),
      ]);
  const reviewed = candidates.filter((item) => item.assessment).length;
  const eligible = candidates.filter(
    (item) => item.assessment?.eligibleForHighFit,
  ).length;
  const explicit = candidates.find(({ id }) => id === query.candidate);
  const selected = explicit ?? candidates[0];
  const observations = selected
    ? await getObservations(workspace, id, selected.id)
    : [];
  const draftId =
    drafts.find(({ candidate_id }) => candidate_id === selected?.id)?.id ??
    null;
  const candidateNames = new Map(
    candidates.map((candidate) => [candidate.id, candidate.name]),
  );
  const runPath = `/research/${id}`;
  return (
    <>
      <Link className="back-link" href="/research">
        Araştırmalara dön
      </Link>
      <div className="page-title">
        <div>
          <h1>{run.offer?.name ?? "Araştırma"}</h1>
          <p>{regionName(run.region)} · Randevulu işletmeler</p>
        </div>
        <span className="run-status" data-state={run.state}>
          {runLabels[run.state] ?? run.state}
        </span>
      </div>
      <section className="panel detail-panel">
        {active && (
          <div className="fixture-progress">
            <p role="status">
              {run.state === "queued"
                ? "Araştırma sıraya alındı."
                : run.state === "discovering"
                  ? "Seçilen bölgenin örnek kayıtları aranıyor."
                  : `${run.discovered_count} örnek aday bulundu. Seçili sınırlar içinde değerlendiriliyor.`}
            </p>
            <ResearchProgress runId={id} />
          </div>
        )}
        <details className="fixture-parameters">
          <summary>Araştırma koşulları</summary>
          <dl className="facts">
            <div>
              <dt>Teklif sürümü</dt>
              <dd>{run.offer?.version ?? "—"}</dd>
            </div>
            <div>
              <dt>Hedef sonuç</dt>
              <dd>{run.target_count}</dd>
            </div>
            <div>
              <dt>En düşük uygunluk puanı</dt>
              <dd>{run.min_fit} / 100</dd>
            </div>
            <div>
              <dt>Analiz tavanı</dt>
              <dd>{run.max_analyses}</dd>
            </div>
          </dl>
        </details>
      </section>
      {!active && (
        <section className="results-section" aria-labelledby="results-title">
          <div className="page-title">
            <div>
              <h2 id="results-title">Araştırma sonuçları</h2>
              {run.stop_reason && <p>{stopMessages[run.stop_reason]}</p>}
            </div>
          </div>
          {candidates.length > 0 && selected && (
            <>
              <dl className="result-counts">
                <div>
                  <dt>İncelenen</dt>
                  <dd>{reviewed}</dd>
                </div>
                <div>
                  <dt>Eşik üstü</dt>
                  <dd>{eligible}</dd>
                </div>
                <div>
                  <dt>Bilgi yetersiz</dt>
                  <dd>{candidates.length - reviewed}</dd>
                </div>
              </dl>
              <div
                className={`results-grid ${explicit ? "evidence-open" : ""}`}
              >
                <CandidateList
                  candidates={candidates}
                  selected={selected.id}
                  runPath={runPath}
                />
                <CandidateEvidence
                  candidate={selected}
                  observations={observations}
                  runPath={runPath}
                  runId={id}
                  draftId={draftId}
                  draftError={query.draft}
                />
              </div>
            </>
          )}
        </section>
      )}
      {drafts.length > 0 && (
        <DraftList
          runId={id}
          drafts={drafts.map((draft) => ({
            id: draft.id,
            subject: draft.subject,
            name: candidateNames.get(draft.candidate_id) ?? "Aday taslağı",
          }))}
        />
      )}
    </>
  );
}
