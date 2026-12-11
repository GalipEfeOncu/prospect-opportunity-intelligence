"use server";

import { redirect } from "next/navigation";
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
