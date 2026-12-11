import { getDemoWorkspace } from "../server/demo-session";
import { signIn, signOut } from "./actions";

export const dynamic = "force-dynamic";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ status?: string | string[] }>;
}) {
  const [workspace, params] = await Promise.all([
    getDemoWorkspace(),
    searchParams,
  ]);
  const unavailable =
    workspace.state === "unavailable" || params.status === "unavailable";

  return (
    <>
      <header className="site-header">
        <span className="wordmark">Prospect</span>
        <span className="profile-label">Sentetik demo</span>
      </header>
      <main className="workspace">
        <section className="panel" aria-labelledby="page-title">
          {workspace.state === "ready" ? (
            <>
              <p className="eyebrow">Çalışma alanı</p>
              <h1 id="page-title">{workspace.name}</h1>
              <p>
                Yerel oturum açık. Bu çalışma alanı örnek verilerle
                hazırlanmıştır.
              </p>
              <form action={signOut}>
                <button className="secondary" type="submit">
                  Oturumu kapat
                </button>
              </form>
            </>
          ) : (
            <>
              <h1 id="page-title">Demo çalışma alanı</h1>
              {workspace.state === "setup" ? (
                <p>
                  Demoyu açmak için terminalde pnpm demo:setup komutunu
                  çalıştır.
                </p>
              ) : (
                <>
                  <p>Örnek ajansın çalışma alanını aç.</p>
                  {unavailable && (
                    <p className="notice" role="alert">
                      Yerel çalışma alanı açılmadı. Supabase çalışıyorsa tekrar
                      dene.
                    </p>
                  )}
                  <form action={signIn}>
                    <button type="submit">Demoya gir</button>
                  </form>
                </>
              )}
            </>
          )}
        </section>
      </main>
    </>
  );
}
