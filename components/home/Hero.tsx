import { ArrowDown, ArrowUpRight, MapPin, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import ContactTrigger from "@/components/contact/ContactTrigger";
import { siteConfig } from "@/config/site";
import { getDictionary, type Locale } from "@/lib/i18n";

export default function Hero({ locale }: { locale: Locale }) {
  const { hero, common, dialog } = getDictionary(locale);

  return (
    <section id="hero" aria-labelledby="hero-title" className="hero on-ink">
      <figure className="hero-photo">
        <Image
          src="/images/guided-motion.png"
          alt={hero.alt}
          fill
          loading="eager"
          fetchPriority="high"
          sizes="(min-width: 48rem) min(85vw, 89rem), 100vw"
          className="object-cover object-right-top"
        />
      </figure>
      <div className="wrap hero-content">
        <p className="flex items-center gap-3 text-xs font-medium tracking-[0.13em] uppercase before:h-px before:w-9 before:bg-accent-light">
          {hero.studio}
        </p>
        <h1 id="hero-title" className="hero-title">
          {hero.title} <span className="block">{hero.accent}</span>
        </h1>
        <p className="hero-lead">{hero.lead}</p>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-1 max-sm:justify-center lg:mt-8">
          <ContactTrigger className="btn btn-primary min-h-14 gap-4 px-3 text-sm max-sm:w-full xl:px-6 xl:text-base">
            {common.bookAssessment}
            <ArrowUpRight size={20} className="shrink-0 max-[360px]:hidden" aria-hidden="true" />
          </ContactTrigger>
          <ContactTrigger intent="pricing" className="text-link text-sm font-medium hover:text-accent-light">
            {dialog.price}
          </ContactTrigger>
        </div>
        <div className="hero-info">
          <Link href="#directions" className="text-link gap-1.5 text-sm no-underline hover:text-accent-light">
            <ArrowDown size={16} className="text-accent-light" aria-hidden="true" />
            {hero.find}
          </Link>
          <address className="flex flex-wrap items-center gap-x-4 text-sm text-mist not-italic md:gap-x-8">
            <a href={siteConfig.routeUrl} target="_blank" rel="noopener noreferrer" className="text-link no-underline hover:text-white">
              <MapPin size={16} aria-hidden="true" className="text-accent-light" />
              {siteConfig.address.street}
            </a>
            <a href={`tel:${siteConfig.phoneInternational}`} className="text-link no-underline hover:text-white">
              <Phone size={16} aria-hidden="true" className="text-accent-light" />
              {siteConfig.phoneDisplay}
            </a>
          </address>
        </div>
      </div>
    </section>
  );
}
