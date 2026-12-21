import Link from "next/link";
import { requireDemoWorkspace } from "../../../../server/workspace-data";
import { OfferForm } from "../../../../workspace/offer-form";

export const metadata = { title: "Yeni teklif" };

export default async function NewOffer() {
  await requireDemoWorkspace();
  return (
    <div className="form-width">
      <Link href="/offers" className="back-link">
        Tekliflere dön
      </Link>
      <div className="page-title">
        <h1>Yeni teklif</h1>
      </div>
      <OfferForm />
    </div>
  );
}
