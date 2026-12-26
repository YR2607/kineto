import JsonLd from "@/components/JsonLd";
import { getSiteUrl, siteConfig, studioId } from "@/config/site";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import ContactSection from "@/components/home/ContactSection";
import Directions from "@/components/home/Directions";
import FirstVisit from "@/components/home/FirstVisit";
import Hero from "@/components/home/Hero";
import Questions from "@/components/home/Questions";
import type { Locale } from "@/lib/i18n";

export default function HomePage({ locale }: { locale: Locale }) {
  const origin = getSiteUrl();
  return (
    <>
      {origin && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "WebSite",
            "@id": new URL("/#website", origin).href,
            name: siteConfig.name,
            url: origin.href,
            publisher: { "@id": studioId(origin) },
          }}
        />
      )}
      <Navbar locale={locale} />
      <main id="main-content" tabIndex={-1}>
        <Hero locale={locale} />
        <Directions locale={locale} />
        <FirstVisit locale={locale} />
        <Questions locale={locale} />
        <ContactSection locale={locale} />
      </main>
      <Footer locale={locale} />
    </>
  );
}
