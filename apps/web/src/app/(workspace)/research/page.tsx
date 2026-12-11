import Link from "next/link";
import {
  getAnalysisQuota,
  listResearch,
  requireDemoWorkspace,
} from "../../../server/workspace-data";
import { regionName, runLabels } from "../../../workspace/fields";

export const metadata = { title: "Araştırmalar" };

export default async function Research() {
  const workspace = await requireDemoWorkspace();
  const [runs, quota] = await Promise.all([
    listResearch(workspace),
    getAnalysisQuota(workspace),
  ]);
  return (
    <>
      <div className="page-title">
        <div>
          <h1>Araştırmalar</h1>
          <p>Teklifine uygun firmalar için araştırma oluştur.</p>
        </div>
        <Link className="button" href="/research/new">
          Yeni araştırma
        </Link>
      </div>
      <div className="research-grid">
        <section className="panel collection" aria-labelledby="research-list">
          <div className="collection-head">
            <h2 id="research-list">Araştırma geçmişi</h2>
          </div>
          {runs.length === 0 ? (
            <div className="empty-state">
              <h3>Henüz araştırma yok</h3>
              <p>
                Bir teklif seç, hedef bölgeyi belirle ve ayıracağın analiz
                hakkını gözden geçir.
              </p>
            </div>
          ) : (
            <ul className="entry-list">
              {runs.map((run) => (
                <li key={run.id}>
                  <Link className="entry-row" href={`/research/${run.id}`}>
                    <span>
                      <strong>{run.offer?.name ?? "Araştırma"}</strong>
                      <small>
                        {regionName(run.region)} · {run.target_count} hedef
                      </small>
                    </span>
                    <span className="run-status">
                      {runLabels[run.state] ?? run.state}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
        <aside className="panel quota-panel">
          <h2>Analiz hakkı</h2>
          <dl className="facts">
            <div>
              <dt>Kalan</dt>
              <dd>
                {quota.remaining}
                <span className="subtle"> / {quota.limit}</span>
              </dd>
            </div>
            <div>
              <dt>Ayrılan</dt>
              <dd>{quota.reserved}</dd>
            </div>
          </dl>
        </aside>
      </div>
    </>
  );
}
