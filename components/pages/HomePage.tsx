import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import ContactSection from "@/components/home/ContactSection";
import Directions from "@/components/home/Directions";
import FirstVisit from "@/components/home/FirstVisit";
import Hero from "@/components/home/Hero";
import Questions from "@/components/home/Questions";
import type { Locale } from "@/lib/i18n";

export default function HomePage({ locale }: { locale: Locale }) {
  return (
    <>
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
