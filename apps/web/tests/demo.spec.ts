import { readFile } from "node:fs/promises";
import { parseEnv } from "node:util";
import { expect, test } from "@playwright/test";
import { readDemoConfig } from "../src/server/demo-config.ts";

test("a local visitor can open and close the demo workspace with the keyboard", async ({
  page,
  context,
  baseURL,
  request,
}) => {
  const config = readDemoConfig(
    parseEnv(await readFile(new URL("../.env.local", import.meta.url), "utf8")),
  );
  if (!config) throw new Error("Run pnpm demo:setup before the browser test.");
  const records = `${config.origin}/rest/v1/tenant?select=name`;
  const anonymous = await request.get(records, {
    headers: { Authorization: `Bearer ${config.anonKey}` },
  });
  expect([401, 403]).toContain(anonymous.status());

  const externalRequests: string[] = [];
  await context.route("**/*", (route) => {
    const origin = new URL(route.request().url()).origin;
    if (origin === baseURL) return route.continue();
    externalRequests.push(origin);
    return route.abort();
  });

  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: "Demo çalışma alanı" }),
  ).toBeVisible();
  await expect(page.getByRole("heading", { name: "Örnek Ajans" })).toHaveCount(
    0,
  );
  await page.keyboard.press("Tab");
  await expect(page.getByRole("button", { name: "Demoya gir" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(
    page.getByRole("heading", { name: "Örnek Ajans" }),
  ).toBeVisible();
  await expect(page.getByText("Sentetik demo", { exact: true })).toBeVisible();
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(page.viewportSize()!.width);

  const session = (await context.cookies()).find(
    (entry) => entry.name === "prospect-demo-session",
  );
  expect(session?.httpOnly).toBe(true);
  expect(session?.sameSite).toBe("Lax");
  if (!session) throw new Error("The demo session cookie is missing.");
  const allowed = await request.get(records, {
    headers: { Authorization: `Bearer ${session.value}` },
  });
  expect(allowed.ok()).toBe(true);
  expect(await allowed.json()).toEqual([{ name: "Örnek Ajans" }]);
  await page.getByRole("button", { name: "Oturumu kapat" }).focus();
  await page.keyboard.press("Enter");
  await expect(
    page.getByRole("heading", { name: "Demo çalışma alanı" }),
  ).toBeVisible();
  expect(
    (await context.cookies()).some(
      (entry) => entry.name === "prospect-demo-session",
    ),
  ).toBe(false);
  expect(externalRequests).toEqual([]);
});
