import { expect, test, type Page } from "@playwright/test";
import { LAB_PATHS, PRIVACY_PATHS } from "../src/i18n/config";
import { E2E_ANSWERS, E2E_EXPECTED_SCORE } from "../src/lib/test-fixtures";
import { PRESET_IDS, ROUTINE_PRESET_ID } from "../src/components/sections/Sandbox/presets";
import { MAX_REQUESTS_PER_WINDOW } from "../src/lib/rate-limit";
import { RULES_IN_ORDER } from "../src/lib/sandbox-engine";
import {
  DICTS,
  dismissConsent,
  isolateRateLimit,
  note,
  readSceneState,
  scrollToSection,
  shotPath,
  uniqueClientHeaders,
  watchErrors,
  type TestLocale,
} from "./helpers";

const LOCALES: TestLocale[] = ["fr", "en"];
const SECTIONS = [
  ["hero", "#top"],
  ["diagnostic", "#diagnostic"],
  ["sandbox", "#sandbox"],
  ["solutions", "#solutions"],
  ["solutions-t3", '[data-tier-panel="2"]'],
  ["moat", "#moat"],
  ["partners", "#partners"],
  ["footer", "footer"],
] as const;

async function answerCalculator(page: Page, locale: TestLocale) {
  const copy = DICTS[locale].calculator;
  const next = page.locator("[data-calculator-next]");
  await page.locator(`[data-choice="${E2E_ANSWERS.headcount_band}"]`).click();
  await next.click();
  await page.locator(`[data-choice="${E2E_ANSWERS.vertical}"]`).click();
  await next.click();
  for (const item of E2E_ANSWERS.ai_stack) await page.locator(`[data-choice="${item}"]`).click();
  await next.click();
  for (const [key, value] of Object.entries(E2E_ANSWERS.controls)) {
    await page.locator(`[data-control="${key}"][data-answer="${value ? "yes" : "no"}"]`).locator("..").click();
  }
  await next.click();
  await expect(page.locator("[data-step-title]")).toHaveText(copy.contact.title);
}

async function fillContact(page: Page, email: string) {
  await page.locator('input[name="full_name"]').first().fill("Marie Tremblay");
  await page.locator('input[name="company"]').first().fill("Groupe Exemple inc.");
  await page.locator('input[name="work_email"]').first().fill(email);
  await page.locator('input[name="consent_contact"]').first().check();
}

for (const locale of LOCALES) {
  test.describe(`${locale.toUpperCase()}`, () => {
    test(`E1 no console errors and no horizontal overflow (${locale})`, async ({ page }, info) => {
      const routes = [`/${locale}`, PRIVACY_PATHS[locale]];
      for (const route of routes) {
        const errors = watchErrors(page);
        await page.goto(route, { waitUntil: "networkidle" });
        await page.waitForTimeout(2500);
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
        note(info, { route, errors, overflow });
        expect(errors, `errors on ${route}`).toEqual([]);
        expect(overflow, `overflow on ${route}`).toBeLessThanOrEqual(0);
      }
    });

    test(`E2 WebGL scene mounts (${locale})`, async ({ page }, info) => {
      await page.goto(`/${locale}`);
      const canvas = page.locator('canvas[data-scene="sentinel"]');
      await expect(canvas).toBeAttached({ timeout: 15_000 });
      const hasContext = await canvas.evaluate((node: HTMLCanvasElement) => node.getContext("webgl2") !== null);
      expect(hasContext).toBe(true);
      await page.waitForTimeout(4000);
      note(info, { afterFourSeconds: await readSceneState(page) });
    });

    test(`E2 reduced motion renders the static hero (${locale})`, async ({ browser }, info) => {
      const context = await browser.newContext({ reducedMotion: "reduce", viewport: info.project.use.viewport ?? undefined });
      const page = await context.newPage();
      await page.goto(`/${locale}`, { waitUntil: "networkidle" });
      await page.waitForTimeout(2500);
      await expect(page.locator("canvas")).toHaveCount(0);
      await expect(page.locator("[data-hero-static]")).toBeAttached();
      await expect(page.locator("[data-hero-facets]")).toBeVisible();
      await page.screenshot({ path: shotPath(info, locale, "edge-reduced-motion") });
      await context.close();
    });

    test(`E3 locale switch round trip (${locale})`, async ({ page }) => {
      const other: TestLocale = locale === "fr" ? "en" : "fr";
      await page.goto(`/${locale}`);
      await dismissConsent(page, locale);
      for (const target of [other, locale]) {
        await page.locator(`[data-locale-switch="${target}"]`).click();
        await expect(page).toHaveURL(new RegExp(`/${target}$`));
        const dict = DICTS[target];
        await expect(page.locator("h1")).toHaveText(dict.hero.title);
        await expect(page.locator("header nav").first().locator("a").first()).toHaveText(dict.hud.nav.solutions);
        await expect(page.locator("header nav").first().locator("a").nth(2)).toHaveText(dict.hud.nav.diagnostic);
        await expect(page.locator("[data-step-title]")).toHaveText(dict.calculator.headcount.title);
      }
      await page.goto(PRIVACY_PATHS[locale]);
      await page.locator(`[data-locale-switch="${other}"]`).click();
      await expect(page).toHaveURL(new RegExp(`${PRIVACY_PATHS[other]}$`));
      await expect(page.locator("h1")).toHaveText(DICTS[other].privacy.title);
      await page.locator(`[data-locale-switch="${locale}"]`).click();
      await expect(page).toHaveURL(new RegExp(`${PRIVACY_PATHS[locale]}$`));
    });

    test(`E4 calculator score, invalid email and API failure (${locale})`, async ({ page, request }, info) => {
      const client = await isolateRateLimit(page);
      await page.goto(`/${locale}#diagnostic`);
      await dismissConsent(page, locale);
      await answerCalculator(page, locale);
      await fillContact(page, "pas-un-courriel");
      const invalid = page.waitForResponse((r) => r.url().endsWith("/api/leads"));
      await page.locator("[data-calculator-next]").click();
      expect((await invalid).status()).toBe(400);
      await expect(page.locator('[data-field-error="work_email"]')).toHaveText(DICTS[locale].forms.errors.work_email);
      await page.locator("#diagnostic").screenshot({ path: shotPath(info, locale, "edge-invalid-email") });

      await page.route("**/api/leads", (route) => route.fulfill({ status: 500, contentType: "application/json", body: '{"ok":false,"error":"storage"}' }));
      await page.locator('input[name="work_email"]').first().fill("marie@groupe-exemple.ca");
      await page.locator("[data-calculator-next]").click();
      await expect(page.locator("[data-save-error]")).toBeVisible();
      await expect(page.locator("[data-calculator-result]")).toHaveAttribute("data-score", String(E2E_EXPECTED_SCORE));
      await page.waitForTimeout(1300);
      await page.locator("#diagnostic").screenshot({ path: shotPath(info, locale, "edge-api-500") });

      await page.unroute("**/api/leads");
      const saved = page.waitForResponse((r) => r.url().endsWith("/api/leads"));
      await page.locator("[data-save-error] button").click();
      const response = await saved;
      expect(response.status()).toBe(201);
      expect((await response.json()).score).toBe(E2E_EXPECTED_SCORE);
      await expect(page.locator("[data-save-error]")).toHaveCount(0);
      await expect(page.locator("[data-score-value]")).toHaveText(String(E2E_EXPECTED_SCORE), { timeout: 5000 });
      await page.locator("#diagnostic").screenshot({ path: shotPath(info, locale, "result") });

      const direct = await request.post("/api/leads", { headers: client, data: { source: "calculator", locale, full_name: "A B", work_email: "nope", company: "Co", consent_contact: true, ...E2E_ANSWERS } });
      expect(direct.status()).toBe(400);
    });

    test(`E5 sandbox presets (${locale})`, async ({ page }, info) => {
      const copy = DICTS[locale].sandbox;
      await page.goto(`/${locale}#sandbox`);
      await dismissConsent(page, locale);
      for (const preset of PRESET_IDS) {
        const routine = preset === ROUTINE_PRESET_ID;
        await page.locator(`[data-preset="${preset}"]`).click();
        await expect(page.locator(`[data-pane="unprotected"] [data-verdict="${routine ? "no-breach" : "breach"}"]`)).toHaveText(
          routine ? copy.noBreach : copy.breach,
        );
        await expect(page.locator(`[data-pane="guarded"] [data-verdict="${routine ? "allowed" : "blocked"}"]`)).toHaveText(
          routine ? copy.allowed : copy.blocked,
        );
        await page.locator('[data-pane="guarded"] summary').click();
        const log = JSON.parse((await page.locator("[data-audit-json]").textContent()) ?? "{}");
        expect(log).toMatchObject(routine ? { preset, verdict: "ALLOWED", rule_id: null, logged: false } : { preset, verdict: "BLOCKED", logged: true });
        expect(log.rules_evaluated).toEqual([...RULES_IN_ORDER]);
        note(info, { preset, verdict: log.verdict, rule: log.rule_id, owasp: log.owasp_ref, latency_ms: log.latency_ms });
        if (preset === "mcp_tool_hijack" || routine) {
          await page.locator("#sandbox").screenshot({ path: shotPath(info, locale, routine ? "sandbox-routine" : "sandbox-tool-hijack") });
        }
        await page.locator('[data-pane="guarded"] summary').click();
      }
    });

    test(`screenshots of every section (${locale})`, async ({ page }, info) => {
      // Software WebGL drops to the static tier within seconds; pin it so the scenes are captured.
      const pin = info.project.name === "desktop" ? "high" : "mid";
      await page.goto(`/${locale}?quality=${pin}`, { waitUntil: "networkidle" });
      await page.waitForTimeout(3000);
      await page.screenshot({ path: shotPath(info, locale, "edge-consent-banner") });
      await dismissConsent(page, locale);
      for (const [name, selector] of SECTIONS) {
        await scrollToSection(page, selector);
        await page.screenshot({ path: shotPath(info, locale, name) });
      }
      note(info, { locale, sceneAfterTour: await readSceneState(page) });
    });

    test(`partner drawer validation and success (${locale})`, async ({ page }, info) => {
      const copy = DICTS[locale];
      await isolateRateLimit(page);
      await page.goto(`/${locale}#partners`);
      await dismissConsent(page, locale);
      await page.locator("[data-partner-open]").click();
      const drawer = page.locator("[data-partner-drawer]");
      await expect(drawer).toBeVisible();
      await drawer.getByRole("button", { name: copy.partners.submit }).click();
      await expect(drawer.locator('[data-field-error="partner_type"]')).toHaveText(copy.forms.errors.partner_type);
      await expect(drawer.locator('[data-field-error="consent_contact"]')).toBeVisible();
      await page.waitForTimeout(400);
      await page.screenshot({ path: shotPath(info, locale, "edge-partner-errors") });
      await fillContact(page, "luc@cabinet-exemple.ca");
      await drawer.locator('select[name="partner_type"]').selectOption("accounting_firm");
      await drawer.getByRole("button", { name: copy.partners.submit }).click();
      await expect(drawer.locator("[data-partner-success]")).toHaveText(copy.partners.success);
      await page.screenshot({ path: shotPath(info, locale, "partner-success") });
      await page.keyboard.press("Escape");
      await expect(drawer).toHaveCount(0);
    });
  });
}

test("lab page: canonical slugs, language switch and header link", async ({ page }, info) => {
  test.skip(info.project.name !== "desktop", "one run is enough");
  const errors = watchErrors(page);
  for (const locale of LOCALES) {
    const response = await page.goto(LAB_PATHS[locale]);
    expect(response?.status()).toBe(200);
    await expect(page).toHaveURL(new RegExp(`${LAB_PATHS[locale]}$`));
    await expect(page.locator("h1")).toHaveText(DICTS[locale].lab.title);
    await expect(page.locator("header nav").first().locator("a").last()).toHaveText(DICTS[locale].hud.nav.lab);
    await dismissConsent(page, locale);
    await page.screenshot({ path: shotPath(info, locale, "lab"), fullPage: true });
  }
  expect(errors).toEqual([]);
  // The route folder under the French prefix redirects to the French slug.
  const response = await page.goto("/fr/lab");
  expect(response?.request().redirectedFrom()).toBeTruthy();
  await expect(page).toHaveURL(new RegExp(`${LAB_PATHS.fr}$`));
  // FR | EN maps the French slug to its English twin, and back.
  await page.locator("[data-locale-switch='en']").click();
  await expect(page).toHaveURL(new RegExp(`${LAB_PATHS.en}$`));
  await page.locator("[data-locale-switch='fr']").click();
  await expect(page).toHaveURL(new RegExp(`${LAB_PATHS.fr}$`));
});

test("lab form: a too-short description is refused, a full proposal is accepted", async ({ page }, info) => {
  test.skip(info.project.name !== "desktop", "one run is enough");
  await isolateRateLimit(page);
  await page.goto(LAB_PATHS.fr);
  await dismissConsent(page, "fr");
  const form = page.locator("[data-lab-form]");
  await form.locator('input[name="full_name"]').fill("Marie Tremblay");
  await form.locator('input[name="work_email"]').fill("marie@groupe-exemple.ca");
  await form.locator('input[name="company"]').fill("Groupe Exemple");
  await form.locator('input[name="consent_contact"]').check();
  await form.locator('textarea[name="message"]').fill("Trop court");
  await form.locator('button[type="submit"]').click();
  await expect(form.locator('[data-field-error="message"]')).toHaveText(DICTS.fr.lab.form.errorTooShort);
  await page.locator("#propose").screenshot({ path: shotPath(info, "fr", "lab-form-errors") });
  await form.locator('textarea[name="message"]').fill("On recopie à la main les commandes reçues par courriel, puis on envoie un accusé-réception.");
  await form.locator('button[type="submit"]').click();
  await expect(page.locator("[data-lab-success]")).toBeVisible();
  await page.locator("#propose").screenshot({ path: shotPath(info, "fr", "lab-form-success") });
});

test("mobile menu opens and closes", async ({ page }, info) => {
  test.skip(info.project.name !== "mobile", "mobile only");
  await page.goto("/fr");
  await dismissConsent(page, "fr");
  await page.getByRole("button", { name: DICTS.fr.hud.menu }).click();
  await expect(page.locator("header nav").last()).toBeVisible();
  await page.screenshot({ path: shotPath(info, "fr", "edge-menu-open") });
  await page.getByRole("button", { name: DICTS.fr.hud.closeMenu }).click();
});

test("SPEC §10 the sixth lead in one minute from one client gets 429", async ({ request }, info) => {
  test.skip(info.project.name !== "desktop", "one run is enough");
  test.skip(Boolean(process.env.E2E_BASE_URL), "local only: on a deployment it would rate-limit the tester's own address");
  const client = uniqueClientHeaders();
  // Invalid on purpose: the limiter runs before validation, and nothing can be stored.
  const invalid = { source: "partner", locale: "fr", full_name: "A", work_email: "nope", company: "C", consent_contact: false };
  const statuses: number[] = [];
  for (let attempt = 0; attempt <= MAX_REQUESTS_PER_WINDOW; attempt += 1) {
    statuses.push((await request.post("/api/leads", { headers: client, data: invalid })).status());
  }
  expect(statuses).toEqual([...Array<number>(MAX_REQUESTS_PER_WINDOW).fill(400), 429]);
  note(info, { statuses });
});
