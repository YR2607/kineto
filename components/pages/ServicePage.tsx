import { ArrowUpRight, Check } from "lucide-react";
import Image from "next/image";
import Breadcrumbs from "@/components/Breadcrumbs";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import Navbar from "@/components/Navbar";
import RelatedServices from "@/components/RelatedServices";
import ServiceArticle from "@/components/ServiceArticle";
import ContactTrigger from "@/components/contact/ContactTrigger";
import { getSiteUrl, siteConfig, studioId } from "@/config/site";
import type { ServiceData } from "@/data/services";
import { getDictionary, localePath, type Locale } from "@/lib/i18n";

export default function ServicePage({
  service,
  locale,
}: {
  service: ServiceData;
  locale: Locale;
}) {
  const t = getDictionary(locale);

  const siteUrl = getSiteUrl();
  const serviceUrl = siteUrl
    ? new URL(localePath(locale, `/services/${service.slug}`), siteUrl).toString()
    : undefined;
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.metaDescription,
    ...(serviceUrl ? { url: serviceUrl } : {}),
    provider: siteUrl
      ? { "@id": studioId(siteUrl) }
      : { "@type": "MedicalBusiness", name: siteConfig.name },
    areaServed: { "@type": "City", name: t.meta.areaServed },
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: t.common.home,
        ...(siteUrl
          ? { item: new URL(localePath(locale, "/"), siteUrl).toString() }
          : {}),
      },
      {
        "@type": "ListItem",
        position: 2,
        name: t.common.directions,
        ...(siteUrl
          ? { item: new URL(localePath(locale, "/#directions"), siteUrl).toString() }
          : {}),
      },
      {
        "@type": "ListItem",
        position: 3,
        name: service.title,
        ...(serviceUrl ? { item: serviceUrl } : {}),
      },
    ],
  };

  const toc = [
    ...service.sections.map((section, index) => ({
      href: `#section-${index + 1}`,
      label: section.heading,
    })),
    { href: "#prepare", label: t.service.prepareTitle },
  ];

  return (
    <>
      <JsonLd data={[serviceSchema, breadcrumbSchema]} />
      <Navbar locale={locale} />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <div className="wrap pt-2">
          <Breadcrumbs title={service.title} locale={locale} />
        </div>

        <section className="wrap grid items-stretch gap-6 pt-4 pb-10 lg:grid-cols-[1.2fr_1fr] lg:pt-6 lg:pb-14">
          <div className="rounded-2xl bg-porcelain p-5 md:p-10">
            <h1 className="text-display hyphens-auto">{service.title}</h1>
            <p className="mt-5 max-w-[34rem] text-lead text-muted">
              {service.subtitle}
            </p>
            <ContactTrigger className="btn btn-primary mt-6 w-full px-3 sm:w-auto">
              {t.common.bookAssessment}
            </ContactTrigger>
            <div className="mt-2 flex flex-wrap items-center gap-x-4 text-sm">
              <ContactTrigger intent="pricing" className="text-link font-medium text-accent">
                {t.dialog.price}
              </ContactTrigger>
              <span>
                {t.service.orCall}{" "}
                <a
                  href={`tel:${siteConfig.phoneInternational}`}
                  className="text-link font-semibold text-ink tabular-nums"
                >
                  {siteConfig.phoneDisplay}
                </a>
              </span>
            </div>
          </div>
          <div className="scroll-photo relative aspect-[2/1] overflow-hidden rounded-2xl lg:aspect-auto">
            <Image
              src={service.heroImage}
              alt={service.heroAlt}
              fill
              loading="eager"
              fetchPriority="high"
              sizes="(min-width: 64rem) min(45vw, 35rem), (min-width: 48rem) calc(100vw - 4rem), calc(100vw - 2.5rem)"
              className="object-cover saturate-[.8]"
            />
          </div>
        </section>

        <div className="bg-white">
          <div className="wrap grid gap-8 pb-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16 lg:pb-16">
            <aside className="self-start rounded-2xl border border-line p-6 lg:sticky lg:top-24">
              <nav aria-label={t.service.onThisPage}>
                <p className="font-semibold">{t.service.onThisPage}</p>
                <ul className="mt-2">
                  {toc.map((item) => (
                    <li key={item.href}>
                      <a href={item.href} className="text-link no-underline hover:text-accent">
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
              <p className="mt-6 border-l-2 border-accent pl-4 text-muted">
                {t.service.disclaimer}
              </p>
            </aside>
            <div>
              <ServiceArticle sections={service.sections} />
              <section id="prepare" className="mt-8 rounded-2xl bg-porcelain p-6 md:p-9">
                <h2 className="text-heading">{t.firstVisit.intro}</h2>
                <ul className="my-6 space-y-3">
                  {t.firstVisit.steps.map((step) => (
                    <li key={step.title} className="flex gap-3">
                      <Check size={18} className="mt-1 shrink-0 text-accent" aria-hidden="true" />
                      {step.text}
                    </li>
                  ))}
                </ul>
                <h2 className="text-heading">{t.service.prepareTitle}</h2>
                <p className="mt-4 max-w-[65ch] text-[1.0625rem]">
                  {t.service.prepare}
                </p>
                <ContactTrigger className="btn btn-primary mt-6 w-full px-3 sm:w-auto">
                  {t.service.arrange}
                  <ArrowUpRight size={18} aria-hidden="true" />
                </ContactTrigger>
              </section>
            </div>
          </div>
        </div>

        <RelatedServices slugs={service.relatedSlugs} locale={locale} />
      </main>
      <Footer locale={locale} />
    </>
  );
}
