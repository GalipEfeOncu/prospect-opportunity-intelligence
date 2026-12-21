import Link from "next/link";
import {
  listOffers,
  requireDemoWorkspace,
} from "../../../server/workspace-data";
import { regionName } from "../../../workspace/fields";

export const metadata = { title: "Teklifler" };

export default async function Offers() {
  const offers = await listOffers(await requireDemoWorkspace());
  return (
    <>
      <div className="page-title">
        <div>
          <h1>Teklifler</h1>
          <p>Araştırmalarında kullanacağın hizmet tekliflerini yönet.</p>
        </div>
        <Link className="button" href="/offers/new">
          Yeni teklif
        </Link>
      </div>
      <section className="panel collection" aria-labelledby="offers-list">
        <div className="collection-head">
          <h2 id="offers-list">Kayıtlı teklifler</h2>
        </div>
        {offers.length > 0 ? (
          <ul className="entry-list">
            {offers.map((offer) => (
              <li key={offer.offerId} className="entry-row offer-row">
                <div>
                  <strong>{offer.name}</strong>
                  <small>
                    {offer.regions.map(regionName).join(", ")} · Sürüm{" "}
                    {offer.version}
                  </small>
                </div>
                <div className="entry-actions">
                  <Link
                    className="button secondary"
                    href={`/offers/${offer.offerId}`}
                    aria-label={`${offer.name} teklifini düzenle`}
                  >
                    Düzenle
                  </Link>
                  <Link
                    className="button quiet"
                    href={`/research/new?offer=${offer.id}`}
                    aria-label={`${offer.name} ile araştırma oluştur`}
                  >
                    Araştır
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <div className="empty-state">
            <h3>Henüz teklif yok</h3>
            <p>Araştırma oluşturmak için bir hizmet teklifi kaydet.</p>
          </div>
        )}
      </section>
    </>
  );
}
