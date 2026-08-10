"use client";

import Link from "next/link";
import { X } from "lucide-react";
import { navigation } from "@/lib/navigation";
import Button from "../common/Button";

export default function MobileMenu({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  if (!open) return null;

  return (
    <>
      {/* Overlay */}
      <button
        type="button"
        aria-label="Close navigation menu"
        onClick={onClose}
        className="fixed inset-0 z-[60] bg-black/40 xl:hidden"
      />

      {/* Drawer */}
      <aside
        className="fixed right-0 top-0 z-[70] h-dvh w-[min(88vw,360px)] overflow-y-auto bg-white p-6 shadow-2xl xl:hidden"
        aria-label="Mobile navigation"
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-5">
          <span className="text-lg font-extrabold text-slate-950">
            Enterprise
          </span>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="rounded-lg p-2 text-slate-900 transition hover:bg-slate-100"
          >
            <X size={26} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="mt-4 flex flex-col">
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

        {/* CTA */}
        <Button
          href="#contact"
          className="mt-8 w-full"
        >
          Enquire Now
        </Button>
      </aside>
    </>
  );
}