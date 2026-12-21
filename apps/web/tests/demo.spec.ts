import { expect, test } from "@playwright/test";
import { readFile } from "node:fs/promises";
import { readDemoConfig } from "../src/server/demo-config.ts";
import { testDatabase } from "./stack-sql.ts";

test("creates and versions an offer, retries one research request, and keeps settings separate", async ({
  page,
  context,
  baseURL,
  request,
}, info) => {
  const config = readDemoConfig(process.env);
  if (!config || process.env.PROSPECT_BROWSER_TEST !== "1") {
    throw new Error(
      "Run pnpm test:browser to provision the disposable database.",
    );
  }
  const records = `${config.origin}/rest/v1/tenant?select=name`;
  const anonymous = await request.get(records, {
    headers: { Authorization: `Bearer ${config.anonKey}` },
  });
  expect([401, 403]).toContain(anonymous.status());
  const deniedWrite = await request.post(`${baseURL}/api/v1/offers`, {
    data: {},
  });
  expect(deniedWrite.status()).toBe(401);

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
  await page.keyboard.press("Tab");
  await expect(page.getByRole("button", { name: "Demoya gir" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(
    page.getByRole("heading", { name: "Araştırmalar", exact: true }),
  ).toBeVisible();
  await expect(page.getByText("Örnek Ajans", { exact: true })).toBeVisible();
  await expect(page.getByText("Sentetik demo", { exact: true })).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Henüz araştırma yok" }),
  ).toBeVisible();

  const cookie = (await context.cookies()).find(
    ({ name }) => name === "prospect-demo-session",
  );
  expect(cookie?.httpOnly).toBe(true);
  expect(cookie?.sameSite).toBe("Lax");
  if (!cookie) throw new Error("Demo session is missing.");
  const token = { Authorization: `Bearer ${cookie.value}` };
  const allowed = await request.get(records, { headers: token });
  expect(allowed.status()).toBe(200);
  expect(await allowed.json()).toEqual([{ name: "Örnek Ajans" }]);
  const menu = page.getByRole("navigation", { name: "İş menüsü" });
  const notice = page.getByRole("main").getByRole("alert");
  await expect(menu.getByRole("link", { name: "Ayarlar" })).toHaveCount(0);
  await page.getByText("Hesap", { exact: true }).click();
  await page.getByRole("link", { name: "Ayarlar" }).click();
  await expect(page.getByRole("heading", { name: "Ayarlar" })).toBeVisible();
  await page.getByLabel("Tema").selectOption("dark");
  await page.getByRole("button", { name: "Temayı kaydet" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.getByLabel("Tema").selectOption("light");
  await page.getByRole("button", { name: "Temayı kaydet" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");

  await menu.getByRole("link", { name: "Teklifler" }).click();
  await page.getByRole("link", { name: "Yeni teklif" }).click();
  const name = "Örnek randevu taleplerini düzenleme hizmeti";
  await page.getByLabel("Teklif adı").fill(name);
  await page
    .getByLabel("Çözdüğü sorun")
    .fill(
      "Randevu taleplerini bir araya toplar ve WhatsApp üzerinden yönlendirir.",
    );
  await page.getByRole("button", { name: "Teklifi kaydet" }).click();
  await expect(notice).toHaveText("En az bir bölge seç.");
  await expect(page.getByRole("checkbox", { name: "Elazığ" })).toBeFocused();
  await page.keyboard.press("Space");
  await page.getByRole("button", { name: "Teklifi kaydet" }).click();
  await expect(
    page.getByRole("heading", { name: "Yeni araştırma" }),
  ).toBeVisible();
  await expect(page.getByLabel("Teklif").locator("option:checked")).toHaveText(
    `${name} · Sürüm 1`,
  );

  const next = page.getByRole("button", { name: "Devam et" });
  await next.focus();
  await page.keyboard.press("Enter");
  await expect(
    page.getByRole("heading", { name: "Pazarı ve analiz sınırını belirle" }),
  ).toBeFocused();
  await page.getByLabel("Hedef sonuç sayısı").fill("3");
  await next.click();
  await expect(notice).toHaveText("Hedef sonuç sayısı analiz tavanını aşamaz.");
  await page.getByLabel("Hedef sonuç sayısı").fill("1");
  await next.focus();
  await page.keyboard.press("Enter");
  await expect(
    page.getByRole("heading", { name: "Göndermeden önce kontrol et" }),
  ).toBeFocused();
  await expect(page.getByText("Ayrılacak analiz hakkı")).toBeVisible();
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(page.viewportSize()!.width);
  await page.screenshot({
    path: info.outputPath("research-summary.png"),
    fullPage: true,
  });

  const submittedKeys: (string | undefined)[] = [];
  let firstAcceptedId = "";
  await page.route("**/api/v1/analysis-runs", async (route) => {
    submittedKeys.push(route.request().headers()["idempotency-key"]);
    if (submittedKeys.length === 1) {
      const accepted = await route.fetch();
      expect(accepted.status()).toBe(202);
      firstAcceptedId = (await accepted.json()).run_id;
      await route.abort("failed");
    } else {
      await route.continue();
    }
  });
  await page.getByRole("button", { name: "Araştırmayı başlat" }).click();
  await expect(notice).toHaveText(
    "Bağlantı kesildi. Aynı bilgilerle tekrar deneyebilirsin.",
  );
  await page.getByRole("button", { name: "Araştırmayı başlat" }).click();
  await expect(page.getByRole("heading", { name })).toBeVisible();
  await expect(page.getByText("Tamamlandı", { exact: true })).toBeVisible({
    timeout: 12000,
  });
  expect(firstAcceptedId).not.toBe("");
  expect(page.url()).toContain(firstAcceptedId);
  expect(submittedKeys).toEqual([submittedKeys[0], submittedKeys[0]]);
  expect(submittedKeys[0]).toBeTruthy();
  const researchUrl = page.url();
  const usage = await request.get(
    `${config.origin}/rest/v1/usage_reservation?select=run_id,units`,
    { headers: token },
  );
  expect(await usage.json()).toEqual([{ run_id: firstAcceptedId, units: 1 }]);
  const firstCandidate = page.getByRole("link", {
    name: /Örnek Ritim Hareket Atölyesi/,
  });
  await firstCandidate.focus();
  await page.keyboard.press("Enter");
  const evidence = page.getByRole("region", {
    name: "Örnek Ritim Hareket Atölyesi",
  });
  await expect(
    evidence.getByText("85", { exact: false }).first(),
  ).toBeVisible();
  await expect(evidence.getByText("%100")).toBeVisible();
  const contribution = evidence.getByRole("link", {
    name: "Rezervasyon bağlantısında sorun kanıtı",
  });
  const anchor = (await contribution.getAttribute("href"))!;
  await contribution.focus();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(new RegExp(`${anchor}$`));
  await expect(evidence.locator(anchor)).toContainText(
    "İki örnek kontrolde rezervasyon bağlantısı 404 yanıtı verdi.",
  );
  await expect(evidence.locator(anchor)).toContainText(
    "https://ritim-hareket.example/rezervasyon",
  );
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(page.viewportSize()!.width);
  await page.screenshot({
    path: info.outputPath("result-evidence.png"),
    fullPage: true,
  });

  const draftCandidate = page.url();
  const createDraft = evidence.getByRole("button", { name: "Taslak hazırla" });
  await expect(evidence.getByRole("heading", { name: "Taslak" })).toBeVisible();
  await createDraft.focus();
  await page.keyboard.press("Enter");
  await expect(
    page.getByRole("heading", { name: "Taslak: Örnek Ritim Hareket Atölyesi" }),
  ).toBeVisible();
  const draftUrl = page.url();
  expect(draftUrl).toMatch(/\/drafts\/[a-f0-9-]{36}$/);
  await expect(
    page.getByText("Sentetik örnek · Yerel şablon · Hiçbir yere gönderilmez"),
  ).toBeVisible();
  await expect(page.locator(".run-status")).toHaveText("Hazır");
  await expect(page.getByRole("button", { name: /gönder/i })).toHaveCount(0);
  const draftText = page.locator(".draft-body");
  await expect(draftText).toContainText(
    "Merhaba Örnek Ritim Hareket Atölyesi ekibi,",
  );
  await expect(draftText).toContainText("- Seanslarımız randevuyla yapılır.");
  await expect(draftText).toContainText(
    "- İki örnek kontrolde rezervasyon bağlantısı 404 yanıtı verdi.",
  );
  await expect(draftText).not.toContainText(
    "WhatsApp iletişim kanalımız bulunmuyor.",
  );
  await expect(draftText).toContainText(
    `Sunduğum hizmet, “${name}”: Randevu taleplerini bir araya toplar ve WhatsApp üzerinden yönlendirir.`,
  );
  const claims = page.locator(".draft-claims li");
  await expect(claims).toHaveCount(5);
  await expect(claims.nth(4)).toContainText("Sabit teklif sürümü");
  await expect(claims.nth(4)).toContainText("sürüm 1");
  await expect(claims.nth(0)).toContainText("Kanıt güncel");
  await expect(claims.nth(0)).toContainText(
    "https://ritim-hareket.example/hizmetler",
  );
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(page.viewportSize()!.width);
  await page.screenshot({
    path: info.outputPath("draft-ready.png"),
    fullPage: true,
  });
  const sourceLink = page.getByRole("link", {
    name: "1. cümlenin kanıtını göster",
  });
  await sourceLink.focus();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(
    /\?candidate=[a-f0-9-]{36}#evidence-[a-f0-9-]{36}$/,
  );
  await expect(page.locator(":target")).toContainText(
    "Seanslarımız randevuyla yapılır.",
  );
  await page.goto(draftCandidate);
  await expect(
    evidence.getByRole("link", { name: "Taslağı aç" }),
  ).toBeVisible();
  await expect(
    evidence.getByRole("button", { name: "Taslak hazırla" }),
  ).toHaveCount(0);
  await page.goto(draftUrl);
  await page.reload();
  await expect(draftText).toContainText(
    "Merhaba Örnek Ritim Hareket Atölyesi ekibi,",
  );

  const draftId = new URL(draftUrl).pathname.split("/").at(-1)!;
  const editDraft = page.getByRole("button", { name: "Taslağı düzenle" });
  await editDraft.focus();
  await page.keyboard.press("Enter");
  const form = page.getByRole("form", { name: "Taslağı düzenle" });
  const draftSubject = form.getByRole("combobox", {
    name: "Konu",
    exact: true,
  });
  const draftClosing = form.getByRole("combobox", {
    name: "Kapanış",
    exact: true,
  });
  await expect(draftSubject).toBeFocused();
  await draftSubject.selectOption("meeting");
  await draftClosing.selectOption("details");
  await form
    .getByRole("button", { name: "1. cümleyi aşağı al", exact: true })
    .click();
  await expect(form.getByRole("checkbox").first()).not.toHaveAccessibleName(
    /Seanslarımız/,
  );
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(page.viewportSize()!.width);
  await page.screenshot({
    path: info.outputPath("draft-edit.png"),
    fullPage: true,
  });
  await form.getByRole("button", { name: "Taslağı kaydet" }).click();
  await expect(page.getByRole("status")).toContainText("Taslak kaydedildi");
  await expect(draftText).toContainText(
    "Dilerseniz ayrıntıları kısa bir görüşmede paylaşabilirim.",
  );
  const editedBody = await draftText.innerText();
  expect(
    editedBody.indexOf("Randevu taleplerini telefonla alıyoruz."),
  ).toBeLessThan(editedBody.indexOf("Seanslarımız randevuyla yapılır."));
  await expect(
    page.getByText(`${name} için görüşme önerisi`, { exact: true }),
  ).toBeVisible();

  await context.grantPermissions(["clipboard-read", "clipboard-write"], {
    origin: baseURL,
  });
  await page.getByRole("button", { name: "Taslağı kopyala" }).click();
  await expect(page.getByRole("status")).toContainText("panoya kopyalandı");
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain(
    `${name} için görüşme önerisi`,
  );

  const exportUrl = `${baseURL}/api/v1/exports`;
  const exportInput = {
    run_id: firstAcceptedId,
    draft_ids: [draftId],
    format: "csv",
  };
  expect((await request.post(exportUrl, { data: exportInput })).status()).toBe(
    401,
  );
  const secondSession = await request.post(
    `${config.origin}/auth/v1/token?grant_type=password`,
    {
      headers: { apikey: config.anonKey },
      data: {
        email: process.env.PROSPECT_TEST_SECOND_EMAIL,
        password: process.env.PROSPECT_TEST_SECOND_PASSWORD,
      },
    },
  );
  expect(secondSession.status()).toBe(200);
  const secondToken = (await secondSession.json()).access_token;
  const secondExport = await request.post(exportUrl, {
    headers: { Cookie: `prospect-demo-session=${secondToken}` },
    data: exportInput,
  });
  expect(secondExport.status()).toBe(401);
  expect(
    (
      await page.request.post(exportUrl, {
        data: {
          ...exportInput,
          run_id: "00000000-0000-4000-8000-000000000000",
        },
      })
    ).status(),
  ).toBe(404);
  await page
    .getByRole("link", { name: "Araştırmanın taslaklarına dön" })
    .click();
  const draftsList = page.getByRole("region", {
    name: "Araştırmanın taslakları",
  });
  await draftsList
    .getByRole("checkbox", { name: /Örnek Ritim Hareket Atölyesi/ })
    .check();
  const downloadPromise = page.waitForEvent("download");
  await draftsList
    .getByRole("button", { name: "Seçilenleri CSV indir" })
    .click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe("prospect-taslaklar.csv");
  const csv = await readFile(await download.path(), "utf8");
  expect(csv).toContain('"Firma","Konu","Gövde","Teklif sürümü","Veri kökeni"');
  expect(csv).toContain(`${name} için görüşme önerisi`);
  expect(csv).toContain('"synthetic"');

  await page.goto(draftUrl);
  await editDraft.click();
  await draftClosing.selectOption("meeting");
  const otherEdit = await page.request.patch(
    `${baseURL}/api/v1/drafts/${draftId}`,
    {
      headers: { "If-Match": '"2"' },
      data: {
        subject_style: "meeting",
        closing_style: "details",
        positions: [1, 2, 3, 4],
      },
    },
  );
  expect(otherEdit.status()).toBe(200);
  await form.getByRole("button", { name: "Taslağı kaydet" }).click();
  await expect(
    page.getByRole("alert").filter({ hasText: "başka bir oturumda değişti" }),
  ).toBeVisible();
  await expect(draftClosing).toHaveValue("meeting");
  await form.getByRole("button", { name: "Vazgeç" }).click();

  testDatabase(`
    update public.research_observation
    set observation = jsonb_set(observation, '{observedAt}', to_jsonb((observation->>'observedAt')::numeric - 2678400000))
    where run_id = '${firstAcceptedId}' and excerpt = 'Seanslarımız randevuyla yapılır.'
      and candidate_id = (select id from public.research_candidate where run_id = '${firstAcceptedId}' and domain = 'ritim-hareket.example');
  `);
  await page.reload();
  await expect(page.locator(".run-status")).toHaveText("İnceleme gerekli");
  await expect(
    page.getByRole("button", { name: "Taslağı kopyala" }),
  ).toBeDisabled();
  expect(
    (await page.request.post(exportUrl, { data: exportInput })).status(),
  ).toBe(422);
  expect(
    (
      await page.request.post(exportUrl, {
        data: { ...exportInput, format: "clipboard", revision: 3 },
      })
    ).status(),
  ).toBe(422);
  await expect(page.getByRole("status")).toContainText(
    "bazı dayanakları artık güncel değil",
  );
  await expect(claims.nth(0)).toContainText("Kanıtın süresi geçti");
  await expect(claims.nth(1)).toContainText("Kanıt güncel");
  await expect(draftText).toContainText("- Seanslarımız randevuyla yapılır.");
  await page.screenshot({
    path: info.outputPath("draft-review.png"),
    fullPage: true,
  });
  await page.evaluate(() => {
    document.documentElement.dataset.theme = "dark";
  });
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  const contrast = await page.evaluate(() => {
    const channel = (value: number) => {
      const c = value / 255;
      return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    };
    const rgb = (value: string) =>
      (value.match(/[\d.]+/g) ?? []).slice(0, 3).map(Number);
    const luminance = (value: string) => {
      const [r, g, b] = rgb(value).map(channel);
      return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    };
    const ratio = (a: string, b: string) => {
      const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
      return (hi + 0.05) / (lo + 0.05);
    };
    const backgroundOf = (el: Element) => {
      for (let n: Element | null = el; n; n = n.parentElement) {
        const color = getComputedStyle(n).backgroundColor;
        if (rgb(color).length === 3 && !color.endsWith(", 0)")) return color;
      }
      return "rgb(17, 23, 29)";
    };
    const targets = [
      ...document.querySelectorAll(
        ".draft-body, .draft-claims li, .draft-claims li *, [role='status'], .run-status",
      ),
    ].filter((el) => el.textContent?.trim() && el.children.length === 0);
    return targets.map((el) => ({
      text: el.textContent!.trim().slice(0, 40),
      ratio: ratio(getComputedStyle(el).color, backgroundOf(el)),
    }));
  });
  expect(contrast.length).toBeGreaterThan(5);
  for (const item of contrast) {
    expect(item.ratio, item.text).toBeGreaterThanOrEqual(4.5);
  }
  await page.screenshot({
    path: info.outputPath("draft-review-dark.png"),
    fullPage: true,
  });
  await page.evaluate(() => {
    document.documentElement.dataset.theme = "light";
  });
  await page.goto(researchUrl);

  await menu.getByRole("link", { name: "Teklifler" }).click();
  await page.getByRole("link", { name: `${name} teklifini düzenle` }).click();
  await page
    .getByLabel("Teklif adı")
    .fill("Örnek randevu hizmeti, güncel kapsam");
  await page.getByRole("button", { name: "Yeni sürümü kaydet" }).click();
  await expect(page.getByLabel("Teklif").locator("option:checked")).toHaveText(
    /güncel kapsam · Sürüm 2/,
  );
  const version = await page.getByLabel("Teklif").inputValue();
  const newRun = (
    region: string,
    offerVersion: string,
    max: number,
    target = 1,
  ) =>
    page.request.post(`${baseURL}/api/v1/analysis-runs`, {
      headers: { "Idempotency-Key": crypto.randomUUID() },
      data: {
        offer_version_id: offerVersion,
        mode: "discovery",
        sector: "appointments",
        region,
        target_count: target,
        max_analyses: max,
        min_fit: 70,
      },
    });
  const partial = await newRun("tr-23", version, 3, 2);
  expect(partial.status()).toBe(202);
  const partialId = (await partial.json()).run_id;
  await page.goto(`/research/${partialId}`);
  await expect(page.getByText("Kısmi sonuç", { exact: true })).toBeVisible({
    timeout: 12000,
  });
  await expect(
    page.getByText("Bilgi yetersiz", { exact: true }).last(),
  ).toBeVisible();
  await page.getByRole("link", { name: /Örnek Çınar Seans Merkezi/ }).click();
  await expect(
    page.getByText("Örnek kaynak erişilemediği için bu adaya puan verilmedi."),
  ).toBeVisible();
  const blocked = await newRun("tr-23", version, 3);
  expect(blocked.status()).toBe(429);

  const malatyaOffer = await page.request.post(`${baseURL}/api/v1/offers`, {
    data: {
      name: "Malatya örnek teklifi",
      problem: "Örnek randevu akışını düzenler.",
      regions: ["tr-44"],
    },
  });
  expect(malatyaOffer.status()).toBe(201);
  const empty = await newRun(
    "tr-44",
    (await malatyaOffer.json()).version_id,
    1,
  );
  expect(empty.status()).toBe(202);
  await page.goto(`/research/${(await empty.json()).run_id}`);
  await expect(
    page.getByText("Seçilen bölge için örnek aday bulunamadı."),
  ).toBeVisible({ timeout: 12000 });

  await page.goto(researchUrl);
  await expect(page.getByRole("heading", { name })).toBeVisible();
  await page.getByText("Araştırma koşulları", { exact: true }).click();
  await expect(page.getByText("Teklif sürümü").locator("..")).toContainText(
    "1",
  );
  await menu.getByRole("link", { name: "Araştırmalar" }).click();
  const savedResearch = page.getByRole("link", { name: new RegExp(name) });
  await expect(savedResearch).toHaveCount(1);
  await expect(savedResearch).toContainText("Sürüm 1");
  await expect(savedResearch).toContainText("Elazığ");
  await expect(savedResearch.locator("time")).toHaveAttribute(
    "datetime",
    /^\d{4}-\d{2}-\d{2}/,
  );
  await page.screenshot({
    path: info.outputPath("research-list.png"),
    fullPage: true,
  });

  await page.getByText("Hesap", { exact: true }).click();
  await page.getByRole("button", { name: "Oturumu kapat" }).focus();
  await page.keyboard.press("Enter");
  await expect(
    page.getByRole("heading", { name: "Demo çalışma alanı" }),
  ).toBeVisible();
  expect(
    (await context.cookies()).some(
      ({ name }) => name === "prospect-demo-session",
    ),
  ).toBe(false);
  expect(externalRequests).toEqual([]);
});
