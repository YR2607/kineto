import type { Metadata, Viewport } from "next";
import RootDocument from "@/components/RootDocument";
import { buildRootMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildRootMetadata("ru");

export const viewport: Viewport = { themeColor: "#f5f2eb" };

export default function RuLayout({ children }: { children: React.ReactNode }) {
  return <RootDocument locale="ru">{children}</RootDocument>;
}
