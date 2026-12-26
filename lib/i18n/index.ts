import type { Locale } from "./config";
import { ro } from "./ro";
import { ru, type Dictionary } from "./ru";

export * from "./config";
export type { Dictionary };

const dictionaries: Record<Locale, Dictionary> = { ru, ro };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
