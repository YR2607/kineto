import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { getDictionary, type Locale } from "@/lib/i18n";

const channels = [
  { href: siteConfig.channels.telegram, label: "Telegram", external: true },
  { href: siteConfig.channels.whatsapp, label: "WhatsApp", external: true },
  { href: siteConfig.channels.viber, label: "Viber", external: false },
];

export default function ContactSection({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="wrap pb-12 md:pb-20"
    >
      <div className="on-ink grid items-center gap-8 rounded-3xl bg-ink px-5 py-9 text-white md:grid-cols-2 md:gap-12 md:p-12">
        <div>
          <h2 id="contact-title" className="text-title">
            {t.contact.title}
          </h2>
          <p className="mt-4 max-w-[30rem] text-mist">
            {t.contact.text}
          </p>
          <address className="mt-5 flex flex-wrap items-center gap-x-5 not-italic">
            <p className="font-medium">
              {siteConfig.address.street}
              ,{" "}
              {siteConfig.address.city}
            </p>
            <a
              href={siteConfig.routeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link text-accent-light"
            >
              <MapPin aria-hidden="true" size={18} />
              {t.contact.route}
            </a>
          </address>
        </div>
        <div>
          <a
            href={`tel:${siteConfig.phoneInternational}`}
            className="flex min-h-16 items-center justify-center gap-3 rounded-2xl bg-white text-2xl font-semibold text-ink tabular-nums hover:bg-porcelain"
          >
            <Phone size={22} aria-hidden="true" />
            {siteConfig.phoneDisplay}
          </a>
          <ul className="mt-4 grid gap-3 sm:grid-cols-3 md:grid-cols-1 lg:grid-cols-3">
            {channels.map((channel) => (
              <li key={channel.label}>
                <a
                  href={channel.href}
                  target={channel.external ? "_blank" : undefined}
                  rel={channel.external ? "noopener noreferrer" : undefined}
                  className="btn btn-secondary w-full px-2"
                >
                  {channel.label}
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
