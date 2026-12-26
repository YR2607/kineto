"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { Phone } from "lucide-react";
import ContactTrigger from "@/components/contact/ContactTrigger";
import { siteConfig } from "@/config/site";
import { getDictionary, type Locale } from "@/lib/i18n";

export default function MobileActionBar({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);

  const path = usePathname();
  const bar = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = bar.current;
    const hero = document.getElementById("hero");
    if (!element || !hero) return;
    const observer = new IntersectionObserver(([entry]) => {
      element.toggleAttribute("data-scrolled", !entry.isIntersecting);
    }, { rootMargin: "-96px 0px 0px" });
    observer.observe(hero);
    return () => {
      observer.disconnect();
      element.removeAttribute("data-scrolled");
    };
  }, [path]);

  return (
    <aside
      ref={bar}
      aria-label={t.common.quickContact}
      className="mobile-action-bar fixed inset-x-0 bottom-0 z-30 grid-cols-[auto_1fr] gap-2 border-t border-line bg-white px-3 pt-2.5 md:hidden"
    >
      <a
        href={`tel:${siteConfig.phoneInternational}`}
        className="btn btn-secondary"
      >
        <Phone aria-hidden="true" size={18} />
        {t.common.call}
      </a>
      <ContactTrigger className="btn btn-primary">
        {t.common.book}
      </ContactTrigger>
    </aside>
  );
}
