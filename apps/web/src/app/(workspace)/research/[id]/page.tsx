import Link from "next/link";
import { notFound } from "next/navigation";
import { isUuid } from "../../../../server/form-api";
import {
  getResearch,
  requireDemoWorkspace,
} from "../../../../server/workspace-data";
import { regionName, runLabels } from "../../../../workspace/fields";

export const metadata = { title: "Araştırma ayrıntısı" };

export default async function ResearchDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const id = (await params).id;
  const workspace = await requireDemoWorkspace();
  if (!isUuid(id)) notFound();
  const run = await getResearch(workspace, id);
  if (!run) notFound();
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
        <span className="run-status">{runLabels[run.state] ?? run.state}</span>
      </div>
      <section className="panel detail-panel">
        <h2>Araştırma özeti</h2>
        {run.state === "queued" && (
          <p>
            Araştırma kaydedildi. Sonuçlar iş çalıştığında burada görünecek.
          </p>
        )}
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
      </section>
    </>
  );
}
