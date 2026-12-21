"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { isUuid } from "../server/form-api";
import { getResearch, requireDemoWorkspace } from "../server/workspace-data";
import { cookies } from "next/headers";
import { endDemoSession, startDemoSession } from "../server/demo-session";

export async function signIn() {
  const signedIn = await startDemoSession();
  redirect(signedIn ? "/" : "/?status=unavailable");
}

export async function signOut() {
  await endDemoSession();
  redirect("/");
}

export async function saveTheme(form: FormData) {
  const theme = form.get("theme");
  if (theme === "light" || theme === "dark" || theme === "system") {
    (await cookies()).set("prospect-theme", theme, {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 31536000,
    });
  }
  redirect("/settings");
}

export async function cancelResearch(form: FormData) {
  const id = form.get("runId");
  if (!isUuid(id)) return;
  const { client, tenantId } = await requireDemoWorkspace();
  const { error } = await client.rpc("cancel_fixture_run", {
    p_tenant_id: tenantId,
    p_run_id: id,
  });
  if (error?.code === "PT404") redirect("/research");
  if (error) throw new Error("Research cancellation unavailable");
  revalidatePath("/research");
  revalidatePath(`/research/${id}`);
}

const draftErrors = new Set([
  "no_usable_evidence",
  "candidate_not_draftable",
  "run_not_ready",
  "offer_version_mismatch",
  "candidate_not_found",
]);

export async function createDraft(form: FormData) {
  const runId = form.get("runId");
  const candidateId = form.get("candidateId");
  if (!isUuid(runId) || !isUuid(candidateId)) return;
  const workspace = await requireDemoWorkspace();
  const run = await getResearch(workspace, runId);
  if (!run) redirect("/research");
  const { data, error } = await workspace.client.rpc("create_candidate_draft", {
    p_tenant_id: workspace.tenantId,
    p_run_id: runId,
    p_candidate_id: candidateId,
    p_offer_version_id: run.offer_version_id,
  });
  if (error?.code === "PT404" && error.message !== "candidate_not_found") {
    redirect("/research");
  }
  if (error && draftErrors.has(error.message)) {
    redirect(
      `/research/${runId}?candidate=${candidateId}&draft=${error.message}#candidate-evidence`,
    );
  }
  const draftId = (data as { draft_id?: unknown } | null)?.draft_id;
  if (error || !isUuid(draftId)) throw new Error("Draft creation unavailable");
  revalidatePath(`/research/${runId}`);
  redirect(`/research/${runId}/drafts/${draftId}`);
}
