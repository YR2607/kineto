import Link from "next/link";
import { getDictionary, localePath, type Locale } from "@/lib/i18n";

export default function Breadcrumbs({
  title,
  locale = "ru",
}: {
  title: string;
  locale?: Locale;
}) {
  const t = getDictionary(locale);

  return (
    <nav aria-label={t.service.breadcrumbs} className="text-sm text-muted">
      <ol className="flex flex-wrap items-center gap-x-2">
        <li>
          <Link href={localePath(locale, "/")} className="text-link">
            {t.common.home}
          </Link>
        </li>
        <li aria-hidden="true">/</li>
        <li>
          <Link
            href={localePath(locale, "/#directions")}
            className="text-link"
          >
            {t.common.directions}
          </Link>
        </li>
        <li aria-hidden="true">/</li>
        <li aria-current="page">{title}</li>
      </ol>
    </nav>
  );
}
