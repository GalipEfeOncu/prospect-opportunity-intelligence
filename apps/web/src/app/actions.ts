"use server";

import { redirect } from "next/navigation";
import { endDemoSession, startDemoSession } from "../server/demo-session";

export async function signIn() {
  const signedIn = await startDemoSession();
  redirect(signedIn ? "/" : "/?status=unavailable");
}

export async function signOut() {
  await endDemoSession();
  redirect("/");
}
