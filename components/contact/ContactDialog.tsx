"use client";

import type { ContactIntent } from "./ContactDialogProvider";
import { Copy, ArrowUpRight, MessageCircle, Phone, Send, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/config/site";
import { getDictionary, type Locale } from "@/lib/i18n";

interface ContactDialogProps {
  intent: ContactIntent;
  locale: Locale;
  onClose: () => void;
}

const messengers = [
  {
    href: siteConfig.channels.telegram,
    key: "telegram",
    Icon: Send,
    external: true,
  },
  {
    href: siteConfig.channels.whatsapp,
    key: "whatsapp",
    Icon: MessageCircle,
    external: true,
  },
  {
    href: siteConfig.channels.viber,
    key: "viber",
    Icon: MessageCircle,
    external: false,
  },
] as const;

export default function ContactDialog({
  intent,
  locale,
  onClose,
}: ContactDialogProps) {
  const t = getDictionary(locale);
  const [copyLabel, setCopyLabel] = useState(t.dialog.copy);
  const title = {
    booking: t.dialog.title,
    pricing: t.pricing.cta,
    question: t.directions.ask,
  }[intent];

  async function copyMessage() {
    try {
      await navigator.clipboard.writeText(t.dialog[intent]);
      setCopyLabel(t.dialog.copied);
    } catch {
      setCopyLabel(t.dialog.manual);
    }
  }

  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    dialog.showModal();
    const handleCancel = (event: Event) => {
      event.preventDefault();
      onClose();
    };
    dialog.addEventListener("cancel", handleCancel);
    return () => dialog.removeEventListener("cancel", handleCancel);
  }, [onClose]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="contact-dialog-title"
      aria-describedby="contact-dialog-description"
      className="contact-dialog"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <h2 id="contact-dialog-title" className="text-2xl leading-tight font-semibold tracking-tight">
            {title}
          </h2>
          <button
            type="button"
            aria-label={t.dialog.close}
            className="-mt-2 -mr-2 grid size-11 shrink-0 place-items-center rounded-md hover:bg-white"
            onClick={onClose}
          >
            <X aria-hidden="true" size={22} />
          </button>
        </div>
        <p id="contact-dialog-description" className="mt-3 text-muted">
          {t.dialog.description}
        </p>

        <div className="mt-4 rounded-2xl bg-porcelain px-4 pt-4 pb-1 text-sm">
          <p className="select-all">{t.dialog[intent]}</p>
          <button onClick={copyMessage} className="text-link font-medium text-accent no-underline">
            <Copy size={16} aria-hidden="true" />
            <span aria-live="polite">{copyLabel}</span>
          </button>
        </div>

        <a
          href={`tel:${siteConfig.phoneInternational}`}
          aria-label={t.common.call}
          aria-describedby="contact-dialog-phone"
          className="btn btn-primary mt-4 w-full justify-between! px-3 max-sm:text-sm"
        >
          <span className="flex items-center gap-3">
            <Phone aria-hidden="true" size={20} />
            {t.common.call}
          </span>
          <span id="contact-dialog-phone" className="tabular-nums">
            {siteConfig.phoneDisplay}
          </span>
        </a>

        <ul className="mt-2 divide-y divide-line">
          {messengers.map(({ href, key, Icon, external }) => (
            <li key={key}>
              <a
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                className="flex min-h-14 items-center gap-3 px-2 font-medium hover:underline"
              >
                <Icon aria-hidden="true" size={20} className="text-accent" />
                {t.dialog[key]}
                <ArrowUpRight aria-hidden="true" size={18} className="ml-auto" />
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-muted">
          {siteConfig.address.street}, {siteConfig.address.city}
        </p>
      </div>
    </dialog>
  );
}
