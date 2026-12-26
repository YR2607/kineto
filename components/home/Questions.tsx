import ContactTrigger from "@/components/contact/ContactTrigger";
import FAQ from "@/components/FAQ";
import { getDictionary, type Locale } from "@/lib/i18n";

export default function Questions({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);

  return (
    <section
      id="questions"
      aria-label={t.pricing.sectionLabel}
      className="bg-white py-14 md:py-24"
    >
      <div className="wrap grid gap-14 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-16">
        <div className="rounded-3xl bg-porcelain p-7 lg:sticky lg:top-28 lg:self-start lg:p-10">
          <h2 className="text-title">{t.pricing.title}</h2>
          <p className="mt-4 text-muted">
            {t.pricing.text}
          </p>
          <ContactTrigger intent="pricing" className="btn btn-primary mt-6 w-full sm:w-auto">
            {t.pricing.cta}
          </ContactTrigger>
        </div>
        <FAQ locale={locale} />
      </div>
    </section>
  );
}
