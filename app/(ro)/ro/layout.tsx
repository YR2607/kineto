import type { Metadata, Viewport } from "next";
import RootDocument from "@/components/RootDocument";
import { buildRootMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildRootMetadata("ro");

export const viewport: Viewport = { themeColor: "#f5f2eb" };

export default function RoLayout({ children }: { children: React.ReactNode }) {
  return <RootDocument locale="ro">{children}</RootDocument>;
}
