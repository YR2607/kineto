import { Golos_Text } from "next/font/google";
import JsonLd from "@/components/JsonLd";
import MobileActionBar from "@/components/MobileActionBar";
import { ContactDialogProvider } from "@/components/contact/ContactDialogProvider";
import { getSiteUrl, siteConfig, studioId } from "@/config/site";
import { getDictionary, type Locale } from "@/lib/i18n";
import "@/app/globals.css";

const golos = Golos_Text({
  variable: "--font-golos",
  subsets: ["cyrillic", "latin", "latin-ext"],
});

export default function RootDocument({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  const siteUrl = getSiteUrl();
  const t = getDictionary(locale);

  return (
    <html
      lang={locale}
      className={`${golos.variable} h-full`}
      data-scroll-behavior="smooth"
    >
      <body className="flex min-h-full flex-col">
        <a href="#main-content" className="skip-link">
          {t.common.skipLink}
        </a>
        <ContactDialogProvider locale={locale}>
          <JsonLd
            data={{
              "@context": "https://schema.org",
              "@type": "MedicalBusiness",
              name: siteConfig.name,
              description: t.meta.description,
              ...(siteUrl
                ? { "@id": studioId(siteUrl), url: siteUrl.href }
                : {}),
              areaServed: { "@type": "City", name: siteConfig.address.city },
              telephone: siteConfig.phoneInternational,
              address: {
                "@type": "PostalAddress",
                streetAddress: siteConfig.address.street,
                addressLocality: siteConfig.address.city,
                addressCountry: siteConfig.address.country,
              },
              sameAs: [
                siteConfig.channels.instagram,
                siteConfig.channels.facebook,
              ],
            }}
          />
          {children}
          <MobileActionBar locale={locale} />
        </ContactDialogProvider>
      </body>
    </html>
  );
}
