import "server-only";
import { cache } from "react";
import { createClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";
import {
  createDemoFetch,
  demoOwnerEmail,
  demoTenantId,
  readDemoConfig,
  type DemoConfig,
} from "./demo-config.ts";

const cookieName = "prospect-demo-session";

function demoClient({ origin, anonKey }: DemoConfig) {
  return createClient(origin, anonKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
    global: { fetch: createDemoFetch(origin) },
  });
}

export async function startDemoSession() {
  const config = readDemoConfig(process.env);
  if (!config) return false;

  const { data, error } = await demoClient(config).auth.signInWithPassword({
    email: demoOwnerEmail,
    password: config.password,
  });
  if (error || !data.session) return false;

  const jar = await cookies();
  jar.set(cookieName, data.session.access_token, {
    httpOnly: true,
    sameSite: "lax",
    maxAge: data.session.expires_in,
    path: "/",
  });
  return true;
}

export async function endDemoSession() {
  (await cookies()).delete(cookieName);
}

export const getDemoWorkspace = cache(async function () {
  const config = readDemoConfig(process.env);
  if (!config) return { state: "setup" } as const;

  const token = (await cookies()).get(cookieName)?.value;
  if (!token) return { state: "guest" } as const;

  const client = demoClient(config);
  const { data: identity, error: authError } = await client.auth.getUser(token);
  if (authError && authError.status !== 401 && authError.status !== 403) {
    return { state: "unavailable" } as const;
  }
  if (!identity.user || identity.user.email !== demoOwnerEmail)
    return { state: "guest" } as const;

  const { data, error } = await client
    .from("tenant")
    .select("name")
    .eq("id", demoTenantId)
    .setHeader("Authorization", `Bearer ${token}`)
    .maybeSingle<{ name: string }>();

  return error || !data
    ? ({ state: "unavailable" } as const)
    : ({
        state: "ready",
        name: data.name,
        tenantId: demoTenantId,
        client: createClient(config.origin, config.anonKey, {
          accessToken: async () => token,
          global: { fetch: createDemoFetch(config.origin) },
        }),
      } as const);
});

export type DemoWorkspace = Extract<
  Awaited<ReturnType<typeof getDemoWorkspace>>,
  { state: "ready" }
>;
