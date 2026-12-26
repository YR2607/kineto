import Link from "next/link";
import { getDictionary, localePath, type Locale } from "@/lib/i18n";
import { getNavLinks } from "@/lib/navigation";
import { siteConfig } from "@/config/site";
import { getAllServices } from "@/data/services";
import Brand from "./Brand";

const social = [
  { href: siteConfig.channels.instagram, label: "Instagram" },
  { href: siteConfig.channels.facebook, label: "Facebook" },
];

const linkClass =
  "flex min-h-11 items-center text-muted underline-offset-4 hover:text-accent hover:underline";

export default function Footer({ locale = "ru" }: { locale?: Locale }) {
  const t = getDictionary(locale);

  return (
    <footer className="border-t border-line bg-porcelain">
      <div className="wrap grid gap-10 py-10 lg:grid-cols-[1.2fr_2fr_1fr]">
        <div>
          <Brand />
          <p className="mt-4 max-w-[18rem] text-muted">
            {t.footer.about}
          </p>
          <a
            href={`tel:${siteConfig.phoneInternational}`}
            className="text-link mt-2 font-semibold"
          >
            {siteConfig.phoneDisplay}
          </a>
          <p className="text-muted">
            {siteConfig.address.street}, {siteConfig.address.city}
          </p>
        </div>
        <nav aria-label={t.footer.services}>
          <p className="mb-2 font-semibold">{t.common.directions}</p>
          <ul className="grid grid-cols-2 gap-x-6">
            {getAllServices(locale).map((service) => (
              <li key={service.slug}>
                <Link href={localePath(locale, `/services/${service.slug}`)} className={linkClass}>
                  {service.shortTitle}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label={t.footer.sections}>
          <p className="mb-2 font-semibold">Kineto One</p>
          <ul>
            {getNavLinks(locale).map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={linkClass}>
                  {link.label}
                </Link>
              </li>
            ))}
            {social.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="wrap border-t border-line py-6 text-sm text-muted">
        © 2026 {siteConfig.name}. {t.footer.disclaimer}
      </div>
    </footer>
  );
}
