import assert from "node:assert/strict";
import { test } from "node:test";
import { createDemoFetch, readDemoConfig } from "../src/server/demo-config.ts";

const valid = {
  PROSPECT_SUPABASE_URL: "http://127.0.0.1:54321",
  PROSPECT_SUPABASE_ANON_KEY: `fixture.${Buffer.from('{"role":"anon"}').toString("base64url")}.fixture`,
  PROSPECT_DEMO_PASSWORD: "synthetic-placeholder",
};

test("demo configuration tolerates a clean build and accepts the loopback setup", () => {
  assert.equal(readDemoConfig({}), null);
  assert.equal(readDemoConfig(valid)?.origin, valid.PROSPECT_SUPABASE_URL);
});

test("the demo rejects other profiles, external URLs and privileged keys", () => {
  assert.throws(
    () => readDemoConfig({ PROSPECT_EXECUTION_PROFILE: "live" }),
    /local demo profile/,
  );
  assert.throws(
    () =>
      readDemoConfig({
        ...valid,
        PROSPECT_SUPABASE_URL: "https://example.invalid",
      }),
    /127\.0\.0\.1/,
  );
  assert.throws(
    () =>
      readDemoConfig({
        ...valid,
        PROSPECT_SUPABASE_ANON_KEY: `fixture.${Buffer.from('{"role":"service_role"}').toString("base64url")}.fixture`,
      }),
    /anon key/,
  );
});

test("only the browser test runner can select another loopback port", () => {
  const alternate = {
    ...valid,
    PROSPECT_SUPABASE_URL: "http://127.0.0.1:54444",
  };
  assert.throws(() => readDemoConfig(alternate), /127\.0\.0\.1:54321/);
  assert.equal(
    readDemoConfig({ ...alternate, PROSPECT_BROWSER_TEST: "1" })?.origin,
    alternate.PROSPECT_SUPABASE_URL,
  );
  assert.throws(
    () =>
      readDemoConfig({
        ...alternate,
        PROSPECT_BROWSER_TEST: "1",
        PROSPECT_SUPABASE_URL: "http://example.invalid:54444",
      }),
    /127\.0\.0\.1/,
  );
});

test("demo requests stay on the chosen port and refuse redirects", async (context) => {
  const fetchMock = context.mock.method(
    globalThis,
    "fetch",
    async () => new Response(),
  );
  const request = createDemoFetch(valid.PROSPECT_SUPABASE_URL);

  await assert.rejects(request("https://example.invalid"), /cannot send/);
  await assert.rejects(request("http://127.0.0.1:54444"), /cannot send/);
  assert.equal(fetchMock.mock.callCount(), 0);

  await request(`${valid.PROSPECT_SUPABASE_URL}/auth/v1/user`);
  assert.deepEqual(fetchMock.mock.calls[0].arguments, [
    `${valid.PROSPECT_SUPABASE_URL}/auth/v1/user`,
    { redirect: "error", cache: "no-store" },
  ]);
});
