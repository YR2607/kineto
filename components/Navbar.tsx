import Link from "next/link";
import { getDictionary, localePath, type Locale } from "@/lib/i18n";
import { getNavLinks } from "@/lib/navigation";
import { siteConfig } from "@/config/site";
import Brand from "./Brand";
import LanguageSwitcher from "./LanguageSwitcher";
import ContactTrigger from "./contact/ContactTrigger";
import MobileNavigation from "./MobileNavigation";

export default function Navbar({ locale = "ru" }: { locale?: Locale }) {
  const t = getDictionary(locale);
  const navLinks = getNavLinks(locale);

  return (
    <header className="sticky top-0 z-40 bg-white">
      <div className="wrap flex h-16 items-center justify-between gap-2 md:gap-4 xl:h-20">
        <Link
          href={localePath(locale, "/")}
          className="flex min-h-11 items-center"
          aria-label={`${siteConfig.name} — ${t.common.homeLabel}`}
        >
          <Brand />
        </Link>
        <nav className="hidden xl:block" aria-label={t.nav.main}>
          <ul className="flex items-center gap-6">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="flex min-h-11 items-center text-[0.9375rem] transition-colors hover:text-accent"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2 md:gap-4">
          <LanguageSwitcher locale={locale} />
          <a
            href={`tel:${siteConfig.phoneInternational}`}
            className="hidden min-h-11 items-center font-semibold tabular-nums hover:underline md:flex"
          >
            {siteConfig.phoneDisplay}
          </a>
          <ContactTrigger className="btn bg-ink text-white hover:bg-ink-soft max-md:hidden! min-h-11! text-[0.9375rem]">
            {t.common.book}
          </ContactTrigger>
          <MobileNavigation links={navLinks} locale={locale} />
        </div>
      </div>
    </header>
  );
}
