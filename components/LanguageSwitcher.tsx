"use client";

import { usePathname } from "next/navigation";
import {
  getDictionary,
  locales,
  switchLocalePath,
  type Locale,
} from "@/lib/i18n";

const names: Record<Locale, string> = { ru: "Русский", ro: "Română" };

export default function LanguageSwitcher({ locale }: { locale: Locale }) {
  const pathname = usePathname() ?? "/";

  return (
    <nav aria-label={getDictionary(locale).common.language}>
      <ul className="flex">
        {locales.map((target) => (
          <li key={target}>
            {/* A plain anchor: each language has its own root layout. */}
            <a
              href={switchLocalePath(pathname, target)}
              lang={target}
              hrefLang={target}
              aria-current={target === locale ? "true" : undefined}
              aria-label={`${target.toUpperCase()} — ${names[target]}`}
              onClick={(event) => {
                event.currentTarget.hash = window.location.hash;
              }}
              className="grid min-h-11 min-w-11 place-items-center text-sm font-semibold uppercase text-muted aria-[current=true]:text-ink aria-[current=true]:underline aria-[current=true]:decoration-accent aria-[current=true]:decoration-2 aria-[current=true]:underline-offset-8"
            >
              {target}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
