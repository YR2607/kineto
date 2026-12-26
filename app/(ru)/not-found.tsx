import type { Metadata } from "next";
import NotFoundPage from "@/components/pages/NotFoundPage";
import { getDictionary } from "@/lib/i18n";

export const metadata: Metadata = {
  title: getDictionary("ru").meta.notFoundTitle,
  robots: { index: false },
};

export default function NotFound() {
  return <NotFoundPage locale="ru" />;
}
