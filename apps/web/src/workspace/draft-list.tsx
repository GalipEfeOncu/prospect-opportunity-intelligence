"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { draftResponseMessage, requestDraftOutput } from "./draft-output";

export function DraftList({
  runId,
  drafts,
}: {
  runId: string;
  drafts: { id: string; name: string; subject: string }[];
}) {
  const [selected, setSelected] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<{ text: string; error?: boolean }>();

  async function download(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fallback = "CSV indirilemedi. Seçimlerin duruyor.";
    setBusy(true);
    setNotice(undefined);
    try {
      const response = await requestDraftOutput({
        run_id: runId,
        draft_ids: selected,
        format: "csv",
      });
      if (!response.ok) {
        setNotice({
          text: await draftResponseMessage(response, fallback),
          error: true,
        });
        return;
      }
      const url = URL.createObjectURL(await response.blob());
      const link = document.createElement("a");
      link.href = url;
      link.download = "prospect-taslaklar.csv";
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      setNotice({
        text: `${selected.length} taslak için CSV indirmesi başlatıldı.`,
      });
    } catch {
      setNotice({ text: fallback, error: true });
    } finally {
      setBusy(false);
    }
  }

  return (
    <section
      className="panel draft-panel draft-list"
      id="run-drafts"
      aria-labelledby="run-drafts-title"
    >
      <h2 id="run-drafts-title">Araştırmanın taslakları</h2>
      <form onSubmit={download}>
        <ul className="draft-order">
          {drafts.map(({ id, name, subject }) => (
            <li key={id}>
              <label className="draft-choice">
                <input
                  type="checkbox"
                  checked={selected.includes(id)}
                  disabled={busy}
                  onChange={(event) =>
                    setSelected(
                      event.target.checked
                        ? [...selected, id]
                        : selected.filter((item) => item !== id),
                    )
                  }
                />
                <span>
                  {name}
                  <small>{subject}</small>
                </span>
              </label>
              <Link
                href={`/research/${runId}/drafts/${id}`}
                aria-label={`${name} taslağını aç`}
              >
                Taslağı aç
              </Link>
            </li>
          ))}
        </ul>
        <button
          className="secondary"
          type="submit"
          disabled={busy || !selected.length}
        >
          {busy ? "CSV hazırlanıyor…" : "Seçilenleri CSV indir"}
        </button>
        {notice && (
          <p
            className={notice.error ? "notice" : "evidence-caption"}
            role={notice.error ? "alert" : "status"}
          >
            {notice.text}
          </p>
        )}
      </form>
    </section>
  );
}
