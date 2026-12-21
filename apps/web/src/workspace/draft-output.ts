export async function requestDraftOutput(payload: {
  run_id: string;
  draft_ids: string[];
  format: "csv" | "clipboard";
  revision?: number;
}) {
  return fetch("/api/v1/exports", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
}

export async function draftResponseMessage(
  response: Response,
  fallback: string,
) {
  const data: { message?: string } = await response.json().catch(() => ({}));
  return data.message ?? fallback;
}
