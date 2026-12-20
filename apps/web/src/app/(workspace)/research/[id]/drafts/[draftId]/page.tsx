import { notFound } from "next/navigation";
import { isUuid } from "../../../../../../server/form-api";
import {
  getDraft,
  requireDemoWorkspace,
} from "../../../../../../server/workspace-data";
import { DraftReview } from "../../../../../../workspace/draft-review";

export const metadata = { title: "Taslak" };

export default async function DraftPage({
  params,
}: {
  params: Promise<{ id: string; draftId: string }>;
}) {
  const { id, draftId } = await params;
  const workspace = await requireDemoWorkspace();
  if (!isUuid(id) || !isUuid(draftId)) notFound();
  const draft = await getDraft(workspace, id, draftId);
  if (!draft) notFound();
  return <DraftReview draft={draft} runPath={`/research/${id}`} />;
}
