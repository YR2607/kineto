import { notFound } from "next/navigation";

// Unmatched URLs must render inside this language's root layout.
export default function MissingPage() {
  notFound();
}
