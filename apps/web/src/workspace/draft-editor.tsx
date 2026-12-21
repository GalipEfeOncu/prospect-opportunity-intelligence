"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import type { ResearchDraft } from "../server/workspace-data";
import {
  draftClosings,
  draftSubjects,
  type DraftClosingStyle,
  type DraftSubjectStyle,
} from "./draft-options";
import { draftResponseMessage, requestDraftOutput } from "./draft-output";

export function DraftEditor({
  draft,
  runId,
}: {
  draft: ResearchDraft;
  runId: string;
}) {
  const router = useRouter();
  const [editing, setEditing] = useState(false);
  const [busy, setBusy] = useState(false);
  const [subject, setSubject] = useState(draft.subjectStyle);
  const [closing, setClosing] = useState(draft.closingStyle);
  const [positions, setPositions] = useState(draft.positions);
  const [revision, setRevision] = useState(draft.revision);
  const [notice, setNotice] = useState<{
    text: string;
    error?: boolean;
    conflict?: boolean;
  }>();
  const subjectInput = useRef<HTMLSelectElement>(null);
  useEffect(() => {
    if (editing) subjectInput.current?.focus();
  }, [editing]);

  const claims = draft.claims.filter(({ subject }) => subject === "company");
  const order = [
    ...positions,
    ...claims
      .map(({ position }) => position)
      .filter((position) => !positions.includes(position)),
  ];
  const subjects = draftSubjects(draft.offer.name);
  const states = new Map(
    draft.claimStates.map(({ position, state }) => [position, state]),
  );

  function openEditor() {
    setSubject(draft.subjectStyle);
    setClosing(draft.closingStyle);
    setPositions(draft.positions);
    setRevision(draft.revision);
    setNotice(undefined);
    setEditing(true);
  }

  function move(index: number, change: number) {
    setPositions((current) => {
      const next = [...current];
      [next[index], next[index + change]] = [next[index + change], next[index]];
      return next;
    });
  }

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fallback = "Taslak kaydedilemedi. Seçimlerin duruyor.";
    setBusy(true);
    setNotice(undefined);
    try {
      const response = await fetch(`/api/v1/drafts/${draft.id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          "If-Match": `"${revision}"`,
        },
        body: JSON.stringify({
          subject_style: subject,
          closing_style: closing,
          positions,
        }),
      });
      if (!response.ok) {
        setNotice({
          text: await draftResponseMessage(response, fallback),
          error: true,
          conflict: response.status === 409,
        });
        return;
      }
      setEditing(false);
      setNotice({ text: "Taslak kaydedildi." });
      router.refresh();
    } catch {
      setNotice({ text: fallback, error: true });
    } finally {
      setBusy(false);
    }
  }

  async function copy() {
    setBusy(true);
    setNotice(undefined);
    try {
      const response = await requestDraftOutput({
        run_id: runId,
        draft_ids: [draft.id],
        format: "clipboard",
        revision: draft.revision,
      });
      if (!response.ok) {
        setNotice({
          text: await draftResponseMessage(response, "Taslak kopyalanamadı."),
          error: true,
          conflict: response.status === 409,
        });
        return;
      }
      await navigator.clipboard.writeText(await response.text());
      setNotice({ text: "Taslak panoya kopyalandı." });
    } catch {
      setNotice({
        text: "Panoya yazılamadı. Tarayıcının pano iznini kontrol et.",
        error: true,
      });
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="draft-actions">
      {editing ? (
        <form
          className="draft-editor"
          onSubmit={save}
          aria-label="Taslağı düzenle"
        >
          <div className="field">
            <label htmlFor="draft-subject">Konu</label>
            <select
              id="draft-subject"
              aria-describedby="draft-subject-preview"
              ref={subjectInput}
              value={subject}
              disabled={busy}
              onChange={(event) =>
                setSubject(event.target.value as DraftSubjectStyle)
              }
            >
              <option value="note">Kısa not</option>
              <option value="meeting">Görüşme önerisi</option>
            </select>
            <small id="draft-subject-preview">{subjects[subject]}</small>
          </div>
          <fieldset className="draft-options" disabled={busy}>
            <legend>Gövdeye alınacak firma cümleleri</legend>
            <p className="evidence-caption">
              Güncel cümleleri seç ve sırala. Teklif cümlesi taslakta kalır.
            </p>
            <ol className="draft-order">
              {order.map((position) => {
                const claim = claims.find((item) => item.position === position);
                if (!claim) return null;
                const index = positions.indexOf(position);
                const current = states.get(position) === "current";
                return (
                  <li key={position}>
                    <label className="draft-choice">
                      <input
                        type="checkbox"
                        checked={index >= 0}
                        disabled={
                          index < 0 && (!current || positions.length >= 4)
                        }
                        onChange={(event) =>
                          setPositions(
                            event.target.checked
                              ? [...positions, position]
                              : positions.filter((item) => item !== position),
                          )
                        }
                      />
                      <span>
                        {claim.text}
                        {!current && <small>Güncel dayanak gerekli</small>}
                      </span>
                    </label>
                    {index >= 0 && positions.length > 1 && (
                      <div className="draft-controls">
                        <button
                          type="button"
                          className="secondary"
                          aria-label={`${position}. cümleyi yukarı al`}
                          disabled={index === 0}
                          onClick={() => move(index, -1)}
                        >
                          Yukarı
                        </button>
                        <button
                          type="button"
                          className="secondary"
                          aria-label={`${position}. cümleyi aşağı al`}
                          disabled={index === positions.length - 1}
                          onClick={() => move(index, 1)}
                        >
                          Aşağı
                        </button>
                      </div>
                    )}
                  </li>
                );
              })}
            </ol>
          </fieldset>
          <div className="field">
            <label htmlFor="draft-closing">Kapanış</label>
            <select
              id="draft-closing"
              aria-describedby="draft-closing-preview"
              value={closing}
              disabled={busy}
              onChange={(event) =>
                setClosing(event.target.value as DraftClosingStyle)
              }
            >
              <option value="meeting">Zaman öner</option>
              <option value="details">Ayrıntıları paylaş</option>
            </select>
            <small id="draft-closing-preview">{draftClosings[closing]}</small>
          </div>
          <div className="draft-controls">
            <button
              type="submit"
              className="button"
              disabled={
                busy ||
                positions.length === 0 ||
                positions.some((position) => states.get(position) !== "current")
              }
            >
              {busy ? "Kaydediliyor…" : "Taslağı kaydet"}
            </button>
            <button
              type="button"
              className="secondary"
              disabled={busy}
              onClick={() => {
                setEditing(false);
                setNotice(undefined);
              }}
            >
              Vazgeç
            </button>
          </div>
        </form>
      ) : (
        <div className="draft-controls">
          <button
            type="button"
            className="button"
            disabled={busy}
            onClick={openEditor}
          >
            Taslağı düzenle
          </button>
          <button
            type="button"
            className="secondary"
            disabled={busy || draft.review.status !== "ready"}
            onClick={copy}
          >
            Taslağı kopyala
          </button>
        </div>
      )}
      {notice && (
        <p
          className={notice.error ? "notice" : "evidence-caption"}
          role={notice.error ? "alert" : "status"}
        >
          {notice.text}
          {notice.conflict && (
            <>
              {" "}
              <a
                href={`/research/${runId}/drafts/${draft.id}`}
                target="_blank"
                rel="noreferrer"
              >
                Son sürümü aç
              </a>
            </>
          )}
        </p>
      )}
    </div>
  );
}
