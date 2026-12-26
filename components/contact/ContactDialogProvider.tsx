"use client";

import {
  createContext,
  useCallback,
  useContext,
  useRef,
  useState,
} from "react";
import type { Locale } from "@/lib/i18n/config";
import ContactDialog from "./ContactDialog";

export type ContactIntent = "booking" | "pricing" | "question";

interface ContactDialogContextValue {
  openContactDialog: (trigger: HTMLElement, intent?: ContactIntent) => void;
  closeContactDialog: () => void;
}

const ContactDialogContext = createContext<ContactDialogContextValue | null>(
  null,
);

export function ContactDialogProvider({
  children,
  locale = "ru",
}: {
  children: React.ReactNode;
  locale?: Locale;
}) {
  const [intent, setIntent] = useState<ContactIntent | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const openContactDialog = useCallback((trigger: HTMLElement, purpose: ContactIntent = "booking") => {
    triggerRef.current = trigger;
    setIntent(purpose);
  }, []);

  const closeContactDialog = useCallback(() => {
    setIntent(null);
    requestAnimationFrame(() => triggerRef.current?.focus());
  }, []);

  return (
    <ContactDialogContext.Provider
      value={{ openContactDialog, closeContactDialog }}
    >
      {children}
      {intent ? <ContactDialog intent={intent} locale={locale} onClose={closeContactDialog} /> : null}
    </ContactDialogContext.Provider>
  );
}

export function useContactDialog() {
  const value = useContext(ContactDialogContext);
  if (!value) {
    throw new Error(
      "useContactDialog must be used inside ContactDialogProvider",
    );
  }
  return value;
}
