import Link from "next/link";
import { notFound } from "next/navigation";
import {
  listOffers,
  requireDemoWorkspace,
} from "../../../../server/workspace-data";
import { OfferForm } from "../../../../workspace/offer-form";

export const metadata = { title: "Teklifi düzenle" };

export default async function EditOffer({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const [{ id }, workspace] = await Promise.all([
    params,
    requireDemoWorkspace(),
  ]);
  const offer = (await listOffers(workspace)).find(
    (item) => item.offerId === id,
  );
  if (!offer) notFound();
  return (
    <div className="form-width">
      <Link href="/offers" className="back-link">
        Tekliflere dön
      </Link>
      <div className="page-title">
        <div>
          <h1>Teklifi düzenle</h1>
          <p>
            Bu değişiklik yeni bir sürüm oluşturur. Önceki araştırmalar kendi
            sürümlerini korur.
          </p>
        </div>
      </div>
      <OfferForm offer={offer} />
    </div>
  );
}
