import { reviseDraft } from "../../../../../server/draft-api";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  return reviseDraft(request, (await params).id);
}
