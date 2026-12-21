import {
  apiError,
  databaseError,
  formRequest,
  integer,
  isUuid,
} from "../../../../server/form-api";
import { isRegion } from "../../../../workspace/fields";

export async function POST(request: Request) {
  const input = await formRequest(request, [
    "offer_version_id",
    "mode",
    "sector",
    "region",
    "target_count",
    "min_fit",
    "max_analyses",
  ]);
  if (input instanceof Response) return input;
  const {
    workspace: { client, tenantId },
    body,
  } = input;
  const key = request.headers.get("Idempotency-Key");
  const {
    offer_version_id,
    mode,
    sector,
    region,
    target_count,
    min_fit,
    max_analyses,
  } = body;
  if (
    !key ||
    !/^[A-Za-z0-9._:-]{1,128}$/.test(key) ||
    !isUuid(offer_version_id) ||
    mode !== "discovery" ||
    sector !== "appointments" ||
    !isRegion(region) ||
    !integer(target_count, 1, 20) ||
    !integer(min_fit, 0, 100) ||
    !integer(max_analyses, target_count, 20)
  ) {
    return apiError(422, "invalid_research_request");
  }
  const offer = await client
    .from("offer_version")
    .select("service_family,definition")
    .eq("tenant_id", tenantId)
    .eq("id", offer_version_id)
    .maybeSingle<{
      service_family: string;
      definition: { regions?: string[] };
    }>();
  if (offer.error) return apiError(503, "unavailable");
  if (!offer.data) return apiError(404, "offer_version_not_found");
  if (offer.data.service_family !== "appointment-intake")
    return apiError(422, "unsupported_offer");
  if (!offer.data.definition.regions?.includes(region))
    return apiError(422, "invalid_research_request");

  const { data, error, status } = await client
    .rpc("start_analysis_run", {
      p_tenant_id: tenantId,
      p_offer_version_id: offer_version_id,
      p_idempotency_key: key,
      p_sector: sector,
      p_region: region,
      p_target_count: target_count,
      p_min_fit: min_fit,
      p_max_analyses: max_analyses,
    })
    .single<{ run_id: string; state: string }>();
  return error || !data
    ? databaseError(error, status)
    : Response.json({ ...data, reserved_units: max_analyses }, { status: 202 });
}
