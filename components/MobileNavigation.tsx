"use client";

import Brand from "./Brand";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useContactDialog } from "@/components/contact/ContactDialogProvider";
import { siteConfig } from "@/config/site";
import { getDictionary, type Locale } from "@/lib/i18n";

interface MobileNavigationProps {
  links: ReadonlyArray<{ href: string; label: string }>;
  locale: Locale;
}

export default function MobileNavigation({
  links,
  locale,
}: MobileNavigationProps) {
  const t = getDictionary(locale);
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const { openContactDialog } = useContactDialog();

  useEffect(() => {
    if (open) dialogRef.current?.showModal();
  }, [open]);

  const close = () => {
    setOpen(false);
    requestAnimationFrame(() =>
      triggerRef.current?.focus({ preventScroll: true }),
    );
  };

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        aria-label={t.nav.open}
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
        className="-mr-2 grid size-11 place-items-center rounded-md xl:hidden"
      >
        <Menu aria-hidden="true" size={24} />
      </button>
      {open ? (
        <dialog
          ref={dialogRef}
          aria-label={t.nav.dialog}
          className="mobile-menu"
          onCancel={(event) => {
            event.preventDefault();
            close();
          }}
        >
          <div className="flex min-h-full flex-col px-5 pt-3 pb-8">
            <div className="flex items-center justify-between">
              <Brand />
            <button
              type="button"
              aria-label={t.nav.close}
              onClick={close}
              className="-mr-2 grid size-11 place-items-center self-end rounded-md"
            >
              <X aria-hidden="true" size={24} />
            </button>
            </div>
            <nav aria-label={t.nav.mobile} className="mt-4">
              <ul className="divide-y divide-line border-y border-line">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={close}
                      className="flex min-h-16 items-center text-2xl font-semibold"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="mt-auto pt-8">
              <p className="text-muted">
                {siteConfig.address.street}, {siteConfig.address.city}
              </p>
              <a
                href={`tel:${siteConfig.phoneInternational}`}
                className="text-link text-xl font-semibold"
              >
                {siteConfig.phoneDisplay}
              </a>
              <button
                type="button"
                onClick={() => {
                  close();
                  if (triggerRef.current) openContactDialog(triggerRef.current);
                }}
                className="btn btn-primary mt-4 w-full"
              >
                {t.common.book}
              </button>
            </div>
          </div>
        </dialog>
      ) : null}
    </>
  );
}
