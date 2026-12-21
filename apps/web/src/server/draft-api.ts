import "server-only";
import {
  apiError,
  databaseError,
  formRequest,
  integer,
  isUuid,
} from "./form-api";
import { draftCsv } from "./draft-csv";
import { getDraft } from "./workspace-data";

const noStore = { "Cache-Control": "no-store" };

export async function reviseDraft(request: Request, draftId: string) {
  if (!isUuid(draftId)) return apiError(404, "draft_not_found");
  const input = await formRequest(request, [
    "subject_style",
    "closing_style",
    "positions",
  ]);
  if (input instanceof Response) return input;
  const version = /^"([1-9]\d*)"$/.exec(request.headers.get("If-Match") ?? "");
  const expected = Number(version?.[1]);
  const { subject_style, closing_style, positions } = input.body;
  if (
    !integer(expected, 1, 2147483646) ||
    (subject_style !== "note" && subject_style !== "meeting") ||
    (closing_style !== "meeting" && closing_style !== "details") ||
    !Array.isArray(positions) ||
    !integer(positions.length, 1, 4) ||
    !positions.every((value) => integer(value, 1, 20)) ||
    new Set(positions).size !== positions.length
  ) {
    return apiError(422, "invalid_draft_edit");
  }
  const {
    workspace: { client, tenantId },
  } = input;
  const { data, error, status } = await client.rpc("revise_candidate_draft", {
    p_tenant_id: tenantId,
    p_draft_id: draftId,
    p_expected_revision: expected,
    p_subject_style: subject_style,
    p_closing_style: closing_style,
    p_positions: positions,
  });
  const revision = (data as { revision?: unknown } | null)?.revision;
  return error || !integer(revision, 2, 2147483647)
    ? databaseError(error, status)
    : Response.json(
        { revision },
        {
          headers: { ...noStore, ETag: `"${revision}"` },
        },
      );
}

export async function exportDrafts(request: Request) {
  const input = await formRequest(request, [
    "run_id",
    "draft_ids",
    "format",
    "revision",
  ]);
  if (input instanceof Response) return input;
  const { run_id, draft_ids, format, revision } = input.body;
  if (
    !isUuid(run_id) ||
    !Array.isArray(draft_ids) ||
    !integer(draft_ids.length, 1, 20) ||
    !draft_ids.every(isUuid) ||
    new Set(draft_ids.map((id) => id.toLowerCase())).size !==
      draft_ids.length ||
    (format !== "csv" &&
      (format !== "clipboard" ||
        draft_ids.length !== 1 ||
        !integer(revision, 1, 2147483647)))
  ) {
    return apiError(422, "invalid_draft_selection");
  }
  try {
    const drafts = await Promise.all(
      draft_ids.map((id) => getDraft(input.workspace, run_id, id)),
    );
    if (!drafts.every((draft) => draft !== null))
      return apiError(404, "draft_not_found");
    if (
      drafts.some(
        ({ review, dataOrigin }) =>
          review.status !== "ready" || dataOrigin !== "synthetic",
      )
    ) {
      return apiError(422, "draft_evidence_required");
    }
    if (format === "clipboard") {
      const [draft] = drafts;
      if (draft.revision !== revision)
        return apiError(409, "draft_version_conflict");
      return new Response(`${draft.subject}\n\n${draft.body}`, {
        headers: {
          ...noStore,
          "Content-Type": "text/plain; charset=utf-8",
        },
      });
    }
    return new Response(draftCsv(drafts), {
      headers: {
        ...noStore,
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": 'attachment; filename="prospect-taslaklar.csv"',
      },
    });
  } catch {
    return apiError(503, "unavailable");
  }
}
