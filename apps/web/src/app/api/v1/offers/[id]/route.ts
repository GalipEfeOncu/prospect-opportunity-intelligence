import { saveOffer } from "../../../../../server/form-api";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  return saveOffer(request, (await params).id);
}
