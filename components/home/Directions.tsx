import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import ContactTrigger from "@/components/contact/ContactTrigger";
import {
  getAllServices,
  type ServiceData,
  type ServiceSlug,
} from "@/data/services";
import { getDictionary, localePath, type Locale } from "@/lib/i18n";

const situations = [
  "back-pain",
  "joints",
  "sports-rehab",
  "post-op",
  "neurology",
] as const satisfies readonly ServiceSlug[];

const formats: ServiceSlug[] = ["kinesiotherapy", "massage", "manual-therapy"];

export default function Directions({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const services = Object.fromEntries(
    getAllServices(locale).map((service) => [service.slug, service]),
  ) as Record<ServiceSlug, ServiceData>;

  return (
    <section id="directions" aria-labelledby="directions-title" className="wrap py-12 md:py-16">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id="directions-title" className="text-title">{t.directions.title}</h2>
        <ContactTrigger intent="question" className="text-link gap-2 text-left font-medium text-accent no-underline hover:underline">
          {t.directions.notFound} {t.directions.ask}
          <ArrowRight size={17} aria-hidden="true" />
        </ContactTrigger>
      </div>
      <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
        {situations.map((slug) => {
          const service = services[slug];
          const { need, detail } = t.directions.situations[slug];
          return (
            <li key={slug}>
              <Link
                href={localePath(locale, `/services/${slug}`)}
                className="group flex h-full items-center gap-4 rounded-xl transition-colors hover:text-accent lg:block"
              >
                <span className="relative block size-24 shrink-0 overflow-hidden rounded-xl lg:aspect-[1.18] lg:size-auto">
                  <Image src={service.heroImage} alt="" fill sizes="(max-width: 1023px) 96px, 250px" className="object-cover saturate-[.8] transition-transform duration-500 motion-safe:group-hover:scale-105 motion-safe:group-focus-visible:scale-105" />
                </span>
                <span className="flex-1">
                  <span className="flex items-center justify-between gap-1 text-lg font-medium tracking-tight lg:mt-4">
                    {service.shortTitle}
                    <span className="sr-only">{need}</span>
                    <ArrowUpRight className="shrink-0 text-accent transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5" size={19} aria-hidden="true" />
                  </span>
                  <span className="mt-1 block text-sm leading-relaxed text-muted">{detail}</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
      <div className="mt-8 flex flex-wrap items-center gap-x-8 border-t border-line pt-4">
        <h3 className="mr-auto text-muted">{t.directions.formats}</h3>
        {formats.map((slug) => (
          <Link key={slug} href={localePath(locale, `/services/${slug}`)} className="text-link font-medium no-underline hover:text-accent">
            {services[slug].title}
            <ArrowRight className="text-accent" size={17} aria-hidden="true" />
          </Link>
        ))}
      </div>
    </section>
  );
}
