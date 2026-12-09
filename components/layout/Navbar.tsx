"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu } from "lucide-react";
import { useCallback, useState } from "react";

import MobileMenu from "./MobileMenu";
import Button from "../common/Button";
import { desktopNavigation } from "@/lib/navigation";

const MOBILE_MENU_ID = "mobile-menu";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-slate-100 bg-white/95 shadow-sm backdrop-blur">
        <div className="section-shell flex h-[76px] items-center justify-between">
          <Link href="#home" aria-label="Accredian Enterprise home">
            <Image
              src="/images/logo.webp"
              alt=""
              width={150}
              height={44}
              priority
              className="h-auto w-[140px] sm:w-[150px]"
            />
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-6 xl:flex">
            {desktopNavigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-semibold text-slate-700 transition hover:text-blue-600"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:block">
            <Button href="#contact" className="px-5 py-2.5 text-sm">
              Enquire Now
            </Button>
          </div>

          <button
            type="button"
            className="rounded-lg p-2 text-slate-800 transition hover:bg-slate-100 xl:hidden"
            onClick={() => setOpen(true)}
            aria-label="Open navigation menu"
            aria-haspopup="dialog"
            aria-controls={MOBILE_MENU_ID}
            aria-expanded={open}
          >
            <Menu size={28} aria-hidden />
          </button>
        </div>
      </header>

      <MobileMenu id={MOBILE_MENU_ID} open={open} onClose={close} />
    </>
  );
}
