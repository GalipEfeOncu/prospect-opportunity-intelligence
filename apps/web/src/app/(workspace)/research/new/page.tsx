import Link from "next/link";
import {
  getAnalysisQuota,
  listOffers,
  requireDemoWorkspace,
} from "../../../../server/workspace-data";
import { ResearchForm } from "../../../../workspace/research-form";

export const metadata = { title: "Yeni araştırma" };

export default async function NewResearch({
  searchParams,
}: {
  searchParams: Promise<{ offer?: string | string[] }>;
}) {
  const [workspace, query] = await Promise.all([
    requireDemoWorkspace(),
    searchParams,
  ]);
  const [[first, ...others], quota] = await Promise.all([
    listOffers(workspace),
    getAnalysisQuota(workspace),
  ]);
  const choice = typeof query.offer === "string" ? query.offer : undefined;
  return (
    <div className="form-width">
      <Link className="back-link" href="/research">
        Araştırmalara dön
      </Link>
      <div className="page-title">
        <h1>Yeni araştırma</h1>
      </div>
      {!first ? (
        <section className="panel">
          <h2>Önce bir teklif kaydet</h2>
          <div className="actions">
            <Link className="button" href="/offers/new">
              Yeni teklif
            </Link>
          </div>
        </section>
      ) : (
        <ResearchForm
          offers={[first, ...others]}
          initialOffer={choice}
          remaining={quota.remaining}
        />
      )}
    </div>
  );
}
