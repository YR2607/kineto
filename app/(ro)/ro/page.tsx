import type { Metadata } from "next";
import HomePage from "@/components/pages/HomePage";
import { buildHomeMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildHomeMetadata("ro");

export default function Page() {
  return <HomePage locale="ro" />;
}
