import { redirect } from "next/navigation";
import { getDemoWorkspace } from "../server/demo-session";
import { signIn } from "./actions";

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
  if (workspace.state === "ready") redirect("/research");
  const unavailable =
    workspace.state === "unavailable" || params.status === "unavailable";
  return (
    <>
      <header className="site-header guest-header">
        <span className="wordmark">Prospect</span>
        <span className="profile-label">Sentetik demo</span>
      </header>
      <main className="guest-main">
        <section className="panel guest-panel">
          <h1>Demo çalışma alanı</h1>
          {workspace.state === "setup" ? (
            <p>
              Demoyu açmak için terminalde <code>pnpm demo:setup</code> komutunu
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
        </section>
      </main>
    </>
  );
}
