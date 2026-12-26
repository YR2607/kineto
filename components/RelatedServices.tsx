import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { getServiceBySlug, type ServiceSlug } from "@/data/services";
import { getDictionary, localePath, type Locale } from "@/lib/i18n";

export default function RelatedServices({
  slugs,
  locale = "ru",
}: {
  slugs: ServiceSlug[];
  locale?: Locale;
}) {
  return (
    <section
      aria-labelledby="related-services-title"
      className="bg-porcelain py-12 md:py-16"
    >
      <div className="wrap">
        <h2 id="related-services-title" className="text-title">
          {getDictionary(locale).service.related}
        </h2>
        <ul className="mt-6 grid gap-x-8 md:grid-cols-3">
          {slugs.map((slug) => (
            <li key={slug} className="relative rounded-2xl bg-white p-6 hover:shadow-sm">
              <div className="flex items-center justify-between gap-3">
                <Link
                  href={localePath(locale, `/services/${slug}`)}
                  className="flex min-h-11 items-center text-lg font-semibold underline-offset-4 after:absolute after:inset-0 hover:underline"
                >
                  {getServiceBySlug(slug, locale)!.shortTitle}
                </Link>
                <ArrowRight
                  aria-hidden="true"
                  size={20}
                  className="shrink-0 text-accent"
                />
              </div>
              <p className="text-muted">{getServiceBySlug(slug, locale)!.subtitle}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
