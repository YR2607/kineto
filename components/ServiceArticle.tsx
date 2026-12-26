import type { ServiceSection } from "@/data/services";

export default function ServiceArticle({
  sections,
}: {
  sections: ServiceSection[];
}) {
  return (
    <div>
      {sections.map((section, index) => (
        <section
          key={section.heading}
          id={`section-${index + 1}`}
          className="border-b border-line py-9 first:pt-0"
        >
          <h2 className="text-heading tracking-tight">{section.heading}</h2>
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph} className="mt-4 max-w-[65ch] text-[1.0625rem]">
              {paragraph}
            </p>
          ))}
          {section.items ? (
            <ul className="mt-6 max-w-[65ch] list-disc space-y-3 pl-5 text-[1.0625rem] marker:text-accent">
              {section.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          ) : null}
        </section>
      ))}
    </div>
  );
}
