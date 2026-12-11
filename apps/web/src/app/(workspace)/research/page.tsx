import Link from "next/link";
import {
  getAnalysisQuota,
  listResearch,
  requireDemoWorkspace,
} from "../../../server/workspace-data";
import { regionName, runLabels } from "../../../workspace/fields";

export const metadata = { title: "Araştırmalar" };

const researchDate = new Intl.DateTimeFormat("tr-TR", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "Europe/Istanbul",
});

export default async function Research() {
  const workspace = await requireDemoWorkspace();
  const [runs, quota] = await Promise.all([
    listResearch(workspace),
    getAnalysisQuota(workspace),
  ]);
  return (
    <>
      <div className="page-title">
        <h1>Araştırmalar</h1>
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
            <>
              <div className="research-row research-columns" aria-hidden="true">
                <span>Teklif</span>
                <span>Bölge ve hedef</span>
                <span>Oluşturuldu</span>
                <span>Durum</span>
              </div>
              <ul className="entry-list">
                {runs.map((run) => (
                  <li key={run.id}>
                    <Link
                      className="entry-row research-row"
                      href={`/research/${run.id}`}
                    >
                      <span className="research-offer">
                        <strong>{run.offer?.name ?? "Araştırma"}</strong>
                        {run.offer && <small>Sürüm {run.offer.version}</small>}
                      </span>
                      <span className="research-region">
                        {regionName(run.region)}
                        <small>{run.target_count} hedef sonuç</small>
                      </span>
                      <time className="research-date" dateTime={run.created_at}>
                        {researchDate.format(new Date(run.created_at))}
                      </time>
                      <span className="run-status" data-state={run.state}>
                        {runLabels[run.state] ?? run.state}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </>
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
            <div>
              <dt>Kullanılan</dt>
              <dd>{quota.used}</dd>
            </div>
          </dl>
        </aside>
      </div>
    </>
  );
}
