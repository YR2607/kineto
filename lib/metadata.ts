import type { Metadata } from "next";
import { getSiteUrl, siteConfig } from "@/config/site";
import type { ServiceData } from "@/data/services";
import { getDictionary, localePath, type Locale } from "@/lib/i18n";

/** Absolute URLs of every language version; only with a configured origin. */
export function languageUrls(siteUrl: URL, path: string) {
  const url = (locale: Locale) =>
    new URL(localePath(locale, path), siteUrl).toString();
  return { ru: url("ru"), ro: url("ro"), "x-default": url("ru") };
}

function alternates(siteUrl: URL, path: string, locale: Locale) {
  const languages = languageUrls(siteUrl, path);
  return { canonical: languages[locale], languages };
}

export function buildRootMetadata(locale: Locale = "ru"): Metadata {
  const siteUrl = getSiteUrl();
  const { meta } = getDictionary(locale);
  return {
    ...(siteUrl ? { metadataBase: siteUrl } : {}),
    title: { default: meta.title, template: `%s | ${siteConfig.name}` },
    description: meta.description,
    verification: process.env.GOOGLE_SITE_VERIFICATION
      ? { google: process.env.GOOGLE_SITE_VERIFICATION }
      : undefined,
    applicationName: siteConfig.name,
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    openGraph: {
      title: meta.title,
      description: meta.description,
      siteName: siteConfig.name,
      locale: meta.ogLocale,
      type: "website",
      ...(siteUrl ? { url: new URL(localePath(locale, "/"), siteUrl) } : {}),
    },
  };
}

export function buildHomeMetadata(locale: Locale = "ru"): Metadata {
  const siteUrl = getSiteUrl();
  if (!siteUrl) return {};
  return {
    alternates: alternates(siteUrl, "/", locale),
    openGraph: {
      ...buildRootMetadata(locale).openGraph,
      images: [
        {
          url: new URL("/images/guided-motion.png", siteUrl),
          alt: getDictionary(locale).hero.alt,
        },
      ],
    },
  };
}

export function buildServiceMetadata(
  service: ServiceData,
  locale: Locale = "ru",
): Metadata {
  const siteUrl = getSiteUrl();
  const path = `/services/${service.slug}`;
  return {
    title: { absolute: service.metaTitle },
    description: service.metaDescription,
    ...(siteUrl ? { alternates: alternates(siteUrl, path, locale) } : {}),
    openGraph: {
      title: service.metaTitle,
      description: service.metaDescription,
      siteName: siteConfig.name,
      locale: getDictionary(locale).meta.ogLocale,
      type: "website",
      ...(siteUrl
        ? {
            url: new URL(localePath(locale, path), siteUrl),
            images: [
              { url: new URL(service.heroImage, siteUrl), alt: service.heroAlt },
            ],
          }
        : {}),
    },
  };
}
