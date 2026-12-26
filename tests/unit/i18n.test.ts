import { describe, expect, it } from "vitest";
import { getAllServices } from "@/data/services";
import { getDictionary, localePath, switchLocalePath } from "@/lib/i18n";
import { buildServiceMetadata } from "@/lib/metadata";

/** Every key path, so a missing or extra translation is visible. */
function shape(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(shape);
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [key, shape(item)]),
    );
  }
  return typeof value;
}

const romanianClaims = [
  /garant/iu,
  /pentru totdeauna/iu,
  /complet sigur/iu,
  /diagnostic (?:exact|precis)/iu,
  /vă vindec/iu,
];

describe("localization", () => {
  it("has the same structure in both languages", () => {
    expect(shape(getDictionary("ro"))).toEqual(shape(getDictionary("ru")));
    const content = (locale: "ru" | "ro") =>
      getAllServices(locale).map(({ slug, sections, relatedSlugs }) => ({
        slug,
        relatedSlugs,
        sections: shape(sections),
      }));
    expect(content("ro")).toEqual(content("ru"));
  });

  it("never mixes Cyrillic or cedilla letters into Romanian", () => {
    const copy = JSON.stringify([getDictionary("ro"), getAllServices("ro")]);
    expect(copy).not.toMatch(/[\u0400-\u04ff]/u);
    expect(copy).not.toMatch(/[şţŞŢ]/u);
  });

  it("makes no outcome claims and keeps metadata within limits", () => {
    const services = getAllServices("ro");
    const copy = JSON.stringify([getDictionary("ro"), services]);
    for (const claim of romanianClaims) expect(copy).not.toMatch(claim);
    expect(new Set(services.map((s) => s.metaTitle)).size).toBe(8);
    for (const service of services) {
      expect(service.metaTitle.length).toBeLessThanOrEqual(60);
      expect(service.metaDescription.length).toBeLessThanOrEqual(155);
    }
    expect(buildServiceMetadata(services[0], "ro").openGraph).toMatchObject({
      locale: "ro_MD",
    });
  });

  it("switches language without leaving the current page", () => {
    expect(switchLocalePath("/", "ro")).toBe("/ro");
    expect(switchLocalePath("/services/joints", "ro")).toBe(
      "/ro/services/joints",
    );
    expect(switchLocalePath("/ro/services/joints", "ru")).toBe(
      "/services/joints",
    );
    expect(switchLocalePath("/ro", "ru")).toBe("/");
    expect(localePath("ro", "/#contact")).toBe("/ro#contact");
  });
});
