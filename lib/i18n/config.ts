export const locales = ["ru", "ro"] as const;
export type Locale = (typeof locales)[number];

/** Russian keeps the original root URLs; Romanian lives under /ro. */
export function localePath(locale: Locale, path: string): string {
  if (locale === "ru") return path;
  if (path === "/") return "/ro";
  if (path.startsWith("/#")) return `/ro${path.slice(1)}`;
  return `/ro${path}`;
}

/** The same page in another language. */
export function switchLocalePath(pathname: string, target: Locale): string {
  const bare = pathname.replace(/^\/ro(?=\/|$)/, "") || "/";
  return localePath(target, bare);
}
