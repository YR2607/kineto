import Image from "next/image";
import { getDictionary, type Locale } from "@/lib/i18n";

export default function Approach({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);

  return (
    <section aria-labelledby="approach-title" className="py-14 md:py-24">
      <div className="wrap grid gap-10 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-16">
        <div className="relative aspect-[4/3] overflow-hidden rounded-tl-[24%] md:aspect-auto">
          <Image
            src="/images/studio-equipment.jpg"
            alt={t.approach.alt}
            fill
            sizes="(max-width: 767px) 100vw, 40vw"
            className="object-cover"
          />
        </div>
        <div>
          <h2 id="approach-title" className="text-title">
            {t.approach.title}
          </h2>
          <dl className="mt-8 divide-y divide-line border-y border-line">
            {t.approach.principles.map((item) => (
              <div key={item.title} className="py-5">
                <dt className="text-lg font-semibold">{item.title}</dt>
                <dd className="mt-1 text-muted">{item.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
