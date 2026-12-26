"use client";

import { Plus } from "lucide-react";
import { useState } from "react";
import { getDictionary, type Locale } from "@/lib/i18n";

export default function FAQ({ locale = "ru" }: { locale?: Locale }) {
  const t = getDictionary(locale);
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  return (
    <div>
      <h2 className="text-title">{t.faq.title}</h2>
      <div className="mt-6 border-t border-line">
        {t.faq.items.map((faq, idx) => {
          const isOpen = openIdx === idx;
          const buttonId = `faq-question-${idx}`;
          const panelId = `faq-answer-${idx}`;

          return (
            <article key={faq.q} className="border-b border-line">
              <h3>
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={isOpen ? panelId : undefined}
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="flex min-h-16 w-full items-center justify-between gap-4 py-4 text-left font-medium md:text-lg"
                >
                  <span>{faq.q}</span>
                  <Plus
                    aria-hidden="true"
                    size={22}
                    className={`shrink-0 text-accent transition-transform duration-150 ${isOpen ? "rotate-45" : ""}`}
                  />
                </button>
              </h3>
              {isOpen ? (
                <div id={panelId} role="region" aria-labelledby={buttonId}>
                  <p className="max-w-[65ch] pb-6 text-muted">{faq.a}</p>
                </div>
              ) : null}
            </article>
          );
        })}
      </div>
    </div>
  );
}
