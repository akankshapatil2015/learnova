"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { navigation } from "@/lib/navigation";
import Button from "../common/Button";

/** Matches Tailwind's `xl` breakpoint, where the desktop navigation takes over. */
const DESKTOP_QUERY = "(min-width: 80rem)";

/**
 * Slide-in navigation drawer built on the native modal <dialog>:
 * the browser makes the rest of the page inert, closes it on Escape
 * and returns focus to the button that opened it.
 */
export default function MobileMenu({
  id,
  open,
  onClose,
}: {
  id: string;
  open: boolean;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  // Keep the dialog in sync with React state and lock page scroll while it is open.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();

    if (!open) return;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = overflow;
    };
  }, [open]);

  // Close the drawer if the viewport grows to the desktop layout while it is open.
  useEffect(() => {
    if (!open) return;
    const media = window.matchMedia(DESKTOP_QUERY);
    const handleChange = (event: MediaQueryListEvent) => {
      if (event.matches) onClose();
    };
    media.addEventListener("change", handleChange);
    return () => media.removeEventListener("change", handleChange);
  }, [open, onClose]);

  return (
    <dialog
      id={id}
      ref={dialogRef}
      aria-label="Site navigation"
      // Fires for Escape and for dialog.close(), so React state never drifts from the DOM.
      onClose={onClose}
      // The inner panel covers the whole dialog, so a click on the dialog itself is a backdrop click.
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className="fixed inset-y-0 left-auto right-0 m-0 h-dvh max-h-none w-[min(88vw,360px)] max-w-none bg-white shadow-2xl backdrop:bg-black/40"
    >
      <div className="h-full overflow-y-auto p-6">
        <div className="flex items-center justify-between border-b border-slate-100 pb-5">
          <span className="text-lg font-extrabold text-slate-950">Enterprise</span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="rounded-lg p-2 text-slate-900 transition hover:bg-slate-100"
          >
            <X size={26} aria-hidden />
          </button>
        </div>

        <nav aria-label="Mobile" className="mt-4 flex flex-col">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className="border-b border-slate-100 py-4 text-base font-semibold text-slate-700 transition hover:text-blue-600"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Button href="#contact" onClick={onClose} className="mt-8 w-full">
          Enquire Now
        </Button>
      </div>
    </dialog>
  );
}
