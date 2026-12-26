import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const languages = [
  {
    lang: "ru",
    home: "/",
    prefix: "",
    find: "Найти своё направление",
    situation: /Болит или скована спина/,
    book: "Записаться на первичную оценку",
    bookShort: "Записаться",
    dialog: "Записаться на первичную оценку",
    channels: [
      "Позвонить",
      "Написать в Telegram",
      "Написать в WhatsApp",
      "Написать в Viber",
    ],
    closeDialog: "Закрыть окно связи",
    brand: "Kineto One — на главную",
    menu: "Открыть меню",
    menuDialog: "Навигация",
    contactLink: "Контакты",
    contactTitle: "Договоримся о первой встрече",
    quickContact: "Быстрая связь",
    skip: "Перейти к основному содержанию",
    serviceTitle: "Реабилитация суставов",
    notFound: "Такой страницы нет",
  },
  {
    lang: "ro",
    home: "/ro",
    prefix: "/ro",
    find: "Găsiți serviciul potrivit",
    situation: /Dureri sau rigiditate la spate/,
    book: "Programați evaluarea inițială",
    bookShort: "Programare",
    dialog: "Programare la evaluarea inițială",
    channels: [
      "Sunați",
      "Scrieți pe Telegram",
      "Scrieți pe WhatsApp",
      "Scrieți pe Viber",
    ],
    closeDialog: "Închideți fereastra de contact",
    brand: "Kineto One — pagina principală",
    menu: "Deschideți meniul",
    menuDialog: "Navigare",
    contactLink: "Contact",
    contactTitle: "Să stabilim prima vizită",
    quickContact: "Contact rapid",
    skip: "Treceți la conținutul principal",
    serviceTitle: "Reabilitarea articulațiilor",
    notFound: "Această pagină nu există",
  },
] as const;

const destinations = [
  "tel:+37369715536",
  "https://t.me/+37369715536",
  "https://wa.me/37369715536",
  "viber://chat?number=%2B37369715536",
];

async function seriousViolations(page: Page) {
  const { violations } = await new AxeBuilder({ page }).analyze();
  return violations.filter((violation) =>
    ["critical", "serious"].includes(violation.impact ?? ""),
  );
}

for (const t of languages) {
  test.describe(t.lang, () => {
    test("first screen leads to a service, a contact choice and back home", async ({
      page,
    }) => {
      await page.goto(t.home);
      await expect(page.locator("html")).toHaveAttribute("lang", t.lang);
      await page.getByRole("link", { name: t.find }).click();
      await expect(page).toHaveURL(/#directions$/);
      await page.getByRole("link", { name: t.situation }).click();
      await expect(page).toHaveURL(
        new RegExp(`:\\d+${t.prefix}/services/back-pain$`),
      );

      const trigger = page.getByRole("button", { name: t.book });
      await trigger.click();
      const dialog = page.getByRole("dialog", { name: t.dialog });
      // Destinations are asserted, never followed: nothing gets sent.
      for (const [index, name] of t.channels.entries()) {
        await expect(dialog.getByRole("link", { name })).toHaveAttribute(
          "href",
          destinations[index],
        );
      }
      expect(await seriousViolations(page)).toEqual([]);
      await dialog.getByRole("button", { name: t.closeDialog }).click();
      await expect(dialog).toHaveCount(0);
      await expect(trigger).toBeFocused();

      await trigger.click();
      await page.keyboard.press("Escape");
      await expect(dialog).toHaveCount(0);
      await expect(trigger).toBeFocused();

      await page.getByRole("link", { name: t.brand }).click();
      await expect(page).toHaveURL(new RegExp(`:\\d+${t.home}$`));
    });

    test("mobile menu navigates and hands off to the contact dialog", async ({
      page,
    }) => {
      await page.setViewportSize({ width: 390, height: 844 });
      await page.goto(`${t.prefix}/services/massage`);
      const menuTrigger = page.getByRole("button", { name: t.menu });
      const menu = page.getByRole("dialog", {
        name: t.menuDialog,
        exact: true,
      });

      await menuTrigger.click();
      expect(await seriousViolations(page)).toEqual([]);
      await menu.getByRole("button", { name: t.bookShort }).click();
      await expect(menu).toHaveCount(0);
      await expect(page.getByRole("dialog", { name: t.dialog })).toBeVisible();
      await page.keyboard.press("Escape");
      await expect(menuTrigger).toBeFocused();

      await menuTrigger.click();
      await menu.getByRole("link", { name: t.contactLink }).click();
      await expect(page).toHaveURL(new RegExp(`${t.home}#contact$`));
      await expect(
        page.getByRole("heading", { name: t.contactTitle }),
      ).toBeInViewport();
    });

    test("home shows the contact bar after the hero leaves view", async ({ page }) => {
      await page.setViewportSize({ width: 390, height: 844 });
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.goto(t.home);
      const bar = page.getByRole("complementary", { name: t.quickContact });
      await expect(bar).toBeHidden();
      await page.getByRole("link", { name: t.find }).click();
      await expect(bar).toBeVisible();
      await page.evaluate(() => window.scrollTo(0, 0));
      await expect(bar).toBeHidden();
    });

    test("bottom bar keeps the phone and booking within reach", async ({
      page,
    }) => {
      await page.setViewportSize({ width: 390, height: 844 });
      await page.goto(`${t.prefix}/services/joints`);
      await expect(
        page.getByRole("link", { name: "0697 15 536" }).first(),
      ).toBeInViewport();
      const bar = page.getByRole("complementary", { name: t.quickContact });
      await expect(
        bar.getByRole("link", { name: t.channels[0] }),
      ).toHaveAttribute("href", destinations[0]);
      const book = bar.getByRole("button", { name: t.bookShort });
      await page.evaluate(() =>
        window.scrollTo({ top: document.body.scrollHeight, behavior: "instant" }),
      );
      // The bar must not hide the end of the footer.
      const clearance = await page.evaluate(
        () =>
          document.querySelector("aside.mobile-action-bar")!
            .getBoundingClientRect().top -
          document.querySelector("footer")!.getBoundingClientRect().bottom,
      );
      expect(clearance).toBeGreaterThanOrEqual(-1);
      await book.click();
      await expect(page.getByRole("dialog", { name: t.dialog })).toBeVisible();
    });

    test("skip link moves focus into main", async ({ page }) => {
      for (const path of [t.home, `${t.prefix}/services/joints`]) {
        await page.goto(path);
        const skip = page.getByRole("link", { name: t.skip });
        await skip.focus();
        await expect(skip).toBeInViewport();
        await page.keyboard.press("Enter");
        await expect(page.locator("main#main-content")).toBeFocused();
      }
    });

    test("unknown pages answer 404 in the right language", async ({ page }) => {
      for (const path of ["/no-such-page", "/services/no-such-service"]) {
        const response = await page.goto(t.prefix + path);
        expect(response?.status()).toBe(404);
        await expect(page.locator("html")).toHaveAttribute("lang", t.lang);
        await expect(
          page.getByRole("heading", { level: 1, name: t.notFound }),
        ).toBeVisible();
      }
    });

    for (const path of ["/", "/services/neurology", "/no-such-page"]) {
      for (const width of [320, 390, 768, 1024, 1280, 1440]) {
        test(`${path} at ${width}px: accessible, no overflow, 44px targets`, async ({
          page,
        }) => {
          await page.emulateMedia({ reducedMotion: "reduce" });
          await page.setViewportSize({ width, height: 844 });
          await page.goto(path === "/" ? t.home : t.prefix + path);
          const layout = await page.evaluate(() => ({
            overflow:
              document.documentElement.scrollWidth -
              document.documentElement.clientWidth,
            shortTargets: [...document.querySelectorAll("a, button")]
              .filter((element) => !element.classList.contains("skip-link"))
              .filter((element) => {
                const { width, height } = element.getBoundingClientRect();
                return width > 0 && Math.round(height) < 44;
              })
              .map((element) => element.textContent?.trim()),
          }));
          expect(layout).toEqual({ overflow: 0, shortTargets: [] });
          expect(await seriousViolations(page)).toEqual([]);
        });
      }
    }
  });
}

test("language switch keeps the current page and section", async ({ page }) => {
  const [ru, ro] = languages;
  await page.goto("/services/joints");
  await expect(
    page.getByRole("heading", { level: 1, name: ru.serviceTitle }),
  ).toBeVisible();
  await page.getByRole("link", { name: "RO — Română" }).click();
  await expect(page).toHaveURL(/\/ro\/services\/joints$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "ro");
  await expect(
    page.getByRole("heading", { level: 1, name: ro.serviceTitle }),
  ).toBeVisible();

  await page.getByRole("link", { name: "RU — Русский" }).click();
  await expect(page).toHaveURL(/:\d+\/services\/joints$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "ru");

  await page.goto("/#questions");
  await page.getByRole("link", { name: "RO — Română" }).click();
  await expect(page).toHaveURL(/\/ro#questions$/);
});
