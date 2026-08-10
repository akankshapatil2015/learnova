"use client";

import Link from "next/link";
import { X } from "lucide-react";
import { navigation } from "@/lib/navigation";
import Button from "../common/Button";

export default function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  if (!open) return null;

  return (
    <>
      <button aria-label="Close menu overlay" className="fixed inset-0 z-40 bg-black/40" onClick={onClose} />
      <aside className="fixed right-0 top-0 z-50 h-full w-[min(88vw,360px)] overflow-y-auto bg-white p-6 shadow-2xl">
        <div className="mb-8 flex items-center justify-between">
          <span className="text-lg font-extrabold text-slate-900">Enterprise</span>
          <button type="button" onClick={onClose} aria-label="Close navigation menu" className="rounded-lg p-2 hover:bg-slate-100">
            <X size={24} />
          </button>
        </div>
        <nav className="flex flex-col">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href} onClick={onClose} className="border-b border-slate-100 py-4 font-semibold text-slate-700">
              {item.label}
            </Link>
          ))}
        </nav>
        <Button href="#contact" className="mt-8 w-full">Enquire Now</Button>
      </aside>
    </>
  );
}
