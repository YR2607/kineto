import { ChevronDown } from "lucide-react";
import Image from "next/image";
import ContactTrigger from "@/components/contact/ContactTrigger";
import { getDictionary, type Locale } from "@/lib/i18n";

export default function FirstVisit({ locale }: { locale: Locale }) {
  const { firstVisit, approach, common } = getDictionary(locale);
  const details = [
    { label: firstVisit.bringTitle, items: firstVisit.bring },
    { label: approach.progress, items: approach.principles.map(({ title, text }) => `${title}. ${text}`) },
    { label: firstVisit.doctorTitle, items: [firstVisit.doctor] },
  ];
  return (
    <section id="first-visit" aria-labelledby="first-visit-title" className="bg-porcelain py-12 md:py-20">
      <div className="wrap grid gap-8 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 id="first-visit-title" className="text-title">{firstVisit.title}</h2>
          <ol className="my-7 space-y-6">
            {firstVisit.steps.map((step, index) => (
              <li key={step.title} className="visit-step flex gap-4">
                <span className="grid size-10 shrink-0 place-items-center rounded-full border border-accent/40 font-medium text-accent">
                  0{index + 1}
                </span>
                <div>
                  <h3 className="text-xl">{step.title}</h3>
                  <p className="mt-1 text-muted">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <ContactTrigger className="btn btn-primary w-full sm:w-auto">
            {common.bookAssessment}
          </ContactTrigger>
        </div>
        <div>
          <div className="scroll-photo relative aspect-[2/1] overflow-hidden rounded-xl">
            <Image src="/images/studio-equipment.jpg" alt={approach.alt} fill sizes="(max-width: 1023px) 100vw, 560px" className="object-cover" />
          </div>
          {details.map(({ label, items }) => (
            <details key={label} open={label === firstVisit.doctorTitle} className="group border-b border-line">
              <summary className="flex min-h-16 items-center justify-between gap-2 font-medium">
                {label}
                <ChevronDown size={19} className="shrink-0 text-accent group-open:rotate-180" aria-hidden="true" />
              </summary>
              <ul className="list-disc space-y-2 pb-5 pl-5 text-muted marker:text-accent">
                {items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
