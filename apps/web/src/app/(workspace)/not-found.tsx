import Link from "next/link";

export default function WorkspaceNotFound() {
  return (
    <section className="panel">
      <h1>Kayıt bulunamadı</h1>
      <div className="actions">
        <Link href="/research">Araştırmalara dön</Link>
      </div>
    </section>
  );
}
