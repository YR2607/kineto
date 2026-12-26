"use client";

import type { ButtonHTMLAttributes } from "react";
import { type ContactIntent, useContactDialog } from "./ContactDialogProvider";

export default function ContactTrigger({
  children,
  intent,
  type = "button",
  onClick,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { intent?: ContactIntent }) {
  const { openContactDialog } = useContactDialog();

  return (
    <button
      {...props}
      type={type}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) openContactDialog(event.currentTarget, intent);
      }}
    >
      {children}
    </button>
  );
}
