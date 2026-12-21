"use client";

export default function WorkspaceError({ reset }: { reset: () => void }) {
  return (
    <section className="panel">
      <h1>Sayfa yüklenemedi</h1>
      <p role="alert">Yerel veri tabanı çalışıyorsa tekrar dene.</p>
      <div className="actions">
        <button type="button" onClick={reset}>
          Tekrar dene
        </button>
      </div>
    </section>
  );
}
