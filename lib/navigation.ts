import { getDictionary, localePath, type Locale } from "@/lib/i18n";

export function getNavLinks(locale: Locale) {
  const { nav } = getDictionary(locale);
  return [
    { href: localePath(locale, "/#directions"), label: nav.directions },
    { href: localePath(locale, "/#first-visit"), label: nav.firstVisit },
    { href: localePath(locale, "/#questions"), label: nav.questions },
    { href: localePath(locale, "/#contact"), label: nav.contact },
  ];
}
