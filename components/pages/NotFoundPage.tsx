import Link from "next/link";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { getDictionary, localePath, type Locale } from "@/lib/i18n";

export default function NotFoundPage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);

  return (
    <>
      <Navbar locale={locale} />
      <main
        id="main-content"
        tabIndex={-1}
        className="wrap flex-1 py-20 md:py-32"
      >
        <p className="text-7xl font-semibold tracking-tight text-accent">404</p>
        <h1 className="mt-6 max-w-[40rem] text-display">{t.notFound.title}</h1>
        <p className="mt-5 max-w-[34rem] text-lead text-muted">
          {t.notFound.text}
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href={localePath(locale, "/")} className="btn btn-primary">
            {t.notFound.home}
          </Link>
          <Link
            href={localePath(locale, "/#directions")}
            className="btn btn-secondary"
          >
            {t.notFound.all}
          </Link>
        </div>
      </main>
      <Footer locale={locale} />
    </>
  );
}
