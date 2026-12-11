"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { isUuid } from "../server/form-api";
import { requireDemoWorkspace } from "../server/workspace-data";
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
