import "server-only";
import { getDemoWorkspace } from "./demo-session";
import { isRegion } from "../workspace/fields";

const messages: Record<string, string> = {
  invalid_request: "Alanları kontrol edip tekrar dene.",
  invalid_offer: "Teklif alanlarını kontrol edip tekrar dene.",
  invalid_research_request: "Seçtiğin araştırma sınırlarını kontrol et.",
  authentication_required: "Oturumun sona erdi. Demoya yeniden gir.",
  workspace_not_found: "Bu çalışma alanına erişilemiyor.",
  offer_not_found: "Teklif bulunamadı.",
  offer_version_not_found: "Seçilen teklif sürümü bulunamadı.",
  offer_version_conflict: "Teklif değişmiş. Sayfayı yenileyip yeni sürümü aç.",
  idempotency_conflict: "Bu gönderim için bilgiler değişmiş. Formu yeniden aç.",
  active_run_exists: "Bir araştırman zaten sırada veya devam ediyor.",
  analysis_quota_exhausted: "Bu araştırma için yeterli analiz hakkın yok.",
  unsupported_offer: "Bu teklif için araştırma henüz desteklenmiyor.",
  invalid_draft_edit:
    "Geçerli bir konu, kapanış ve en az bir firma cümlesi seç.",
  draft_not_found: "Seçili taslağa bu araştırmadan erişilemiyor.",
  draft_version_conflict:
    "Taslak başka bir oturumda değişti. Son sürümü ayrı sekmede açıp seçimlerini karşılaştır.",
  draft_evidence_required:
    "Seçili taslakların dayanaklarını gözden geçir. Güncel olmayan dayanakla kaydetme veya çıktı alınamaz.",
  invalid_draft_selection: "Bir ile yirmi farklı taslak seç.",
  unavailable: "Veri tabanına ulaşılamadı. Biraz sonra tekrar dene.",
};

export function apiError(status: number, code: string) {
  return Response.json(
    {
      code,
      message: messages[code],
      request_id: crypto.randomUUID(),
      retryable: status >= 500,
    },
    { status, headers: { "Cache-Control": "no-store" } },
  );
}

type ErrorInput = { message: string } | null;

export function databaseError(error: ErrorInput, status: number) {
  const key = error?.message;
  if (
    key &&
    Object.hasOwn(messages, key) &&
    [401, 404, 409, 422, 429].includes(status)
  ) {
    return apiError(status, key);
  }
  return apiError(503, "unavailable");
}

export function isUuid(value: unknown): value is string {
  return (
    typeof value === "string" &&
    /^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i.test(value)
  );
}

export function integer(
  value: unknown,
  min: number,
  max: number,
): value is number {
  return (
    typeof value === "number" &&
    Number.isInteger(value) &&
    value >= min &&
    value <= max
  );
}

export async function formRequest(request: Request, fields: readonly string[]) {
  const contentType = request.headers
    .get("Content-Type")
    ?.split(";")[0]
    .trim()
    .toLowerCase();
  const origin = request.headers.get("Origin");
  const host = request.headers.get("Host");
  if (
    contentType !== "application/json" ||
    (origin && origin !== `http://${host}`)
  ) {
    return apiError(422, "invalid_request");
  }
  const workspace = await getDemoWorkspace();
  if (workspace.state !== "ready") {
    return workspace.state === "guest"
      ? apiError(401, "authentication_required")
      : apiError(503, "unavailable");
  }
  const raw = await request.text().catch(() => "");
  if (raw.length > 8192) return apiError(422, "invalid_request");
  try {
    const value: unknown = JSON.parse(raw);
    if (
      typeof value !== "object" ||
      value === null ||
      Array.isArray(value) ||
      Object.keys(value).some((key) => !fields.includes(key))
    ) {
      return apiError(422, "invalid_request");
    }
    return { workspace, body: value as Record<string, unknown> };
  } catch {
    return apiError(422, "invalid_request");
  }
}

export async function saveOffer(request: Request, offerId: string | null) {
  if (offerId !== null && !isUuid(offerId))
    return apiError(404, "offer_not_found");
  const fields = [
    "name",
    "problem",
    "regions",
    "exclusion",
    "price_min",
    "price_max",
  ];
  const input = await formRequest(
    request,
    offerId ? [...fields, "expected_version"] : fields,
  );
  if (input instanceof Response) return input;
  const {
    workspace: { client, tenantId },
    body,
  } = input;
  const name = typeof body.name === "string" ? body.name.trim() : "";
  const problem = typeof body.problem === "string" ? body.problem.trim() : "";
  const { regions, exclusion, price_min, price_max, expected_version } = body;
  const priceValid =
    (price_min == null && price_max == null) ||
    (integer(price_min, 0, 1000000) && integer(price_max, price_min, 1000000));
  if (
    !name ||
    name.length > 120 ||
    !problem ||
    problem.length > 480 ||
    !Array.isArray(regions) ||
    !regions.length ||
    !regions.every(isRegion) ||
    new Set(regions).size !== regions.length ||
    (exclusion != null &&
      (typeof exclusion !== "string" || exclusion.length > 240)) ||
    !priceValid ||
    (offerId && !integer(expected_version, 1, 2147483646))
  ) {
    return apiError(422, "invalid_offer");
  }
  const { data, error, status } = await client
    .rpc("save_appointment_offer", {
      p_tenant_id: tenantId,
      p_offer_id: offerId,
      p_expected_version: offerId ? expected_version : null,
      p_name: name,
      p_problem: problem,
      p_regions: regions,
      p_exclusion: exclusion ?? null,
      p_price_min: price_min ?? null,
      p_price_max: price_max ?? null,
    })
    .single<{ offer_id: string; version_id: string; version: number }>();
  return error || !data
    ? databaseError(error, status)
    : Response.json(data, { status: offerId ? 200 : 201 });
}
