export const demoOwnerEmail = "owner@prospect.example";
export const demoTenantId = "26161dae-45ac-48db-af2a-54ea3146ec53";
export const demoOrigin = "http://127.0.0.1:54321";

export type DemoConfig = {
  origin: string;
  anonKey: string;
  password: string;
};

export function localSupabaseOrigin(value: string, browserTest = false) {
  if (browserTest && /^http:\/\/127\.0\.0\.1:[1-9]\d{0,4}\/?$/.test(value)) {
    return new URL(value).origin;
  }
  if (value !== demoOrigin && value !== `${demoOrigin}/`) {
    throw new Error("The demo requires Supabase on 127.0.0.1:54321.");
  }
  return demoOrigin;
}

export function readDemoConfig(
  env: Readonly<Record<string, string | undefined>>,
): DemoConfig | null {
  const profile = env.PROSPECT_EXECUTION_PROFILE ?? "demo";
  const url = env.PROSPECT_SUPABASE_URL;
  const anonKey = env.PROSPECT_SUPABASE_ANON_KEY;
  const password = env.PROSPECT_DEMO_PASSWORD;

  if (profile !== "demo") {
    throw new Error("This build supports only the local demo profile.");
  }
  const origin = url
    ? localSupabaseOrigin(url, env.PROSPECT_BROWSER_TEST === "1")
    : undefined;
  if (anonKey) {
    const payload = anonKey.split(".")[1];
    try {
      if (
        JSON.parse(Buffer.from(payload, "base64url").toString()).role !== "anon"
      ) {
        throw new Error();
      }
    } catch {
      throw new Error("The web app requires a Supabase anon key.");
    }
  }
  return origin && anonKey && password ? { origin, anonKey, password } : null;
}

export function createDemoFetch(origin: string): typeof fetch {
  return async (input, init) => {
    const url = new URL(input instanceof Request ? input.url : input);
    if (url.origin !== origin || url.username || url.password) {
      throw new Error("The local demo cannot send this request.");
    }

    return fetch(input, { ...init, redirect: "error", cache: "no-store" });
  };
}
