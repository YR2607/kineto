import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/config/site";
import { getAllServiceSlugs } from "@/data/services";
import { localePath, locales } from "@/lib/i18n";
import { languageUrls } from "@/lib/metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  if (!siteUrl) return [];
  const paths = [
    "/",
    ...getAllServiceSlugs().map((slug) => `/services/${slug}`),
  ];
  return paths.flatMap((path) =>
    locales.map((locale) => ({
      url: new URL(localePath(locale, path), siteUrl).toString(),
      alternates: { languages: languageUrls(siteUrl, path) },
    })),
  );
}
