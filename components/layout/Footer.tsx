import Link from "next/link";
import Image from "next/image";
import { footerLinks } from "@/lib/navigation";

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300">
      <div className="section-shell grid gap-10 py-14 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <Image src="/images/logo.webp" alt="Accredian Enterprise" width={150} height={44} className="rounded bg-white p-1" />
          <p className="mt-5 max-w-sm leading-7 text-slate-400">
            Corporate learning solutions designed to build future-ready teams and measurable business impact.
          </p>
        </div>

        <div>
          <h2 className="font-bold text-white">Quick Links</h2>
          <nav aria-label="Footer" className="mt-4 grid gap-3">
            {footerLinks.map((link) => (
              <Link key={link.href} href={link.href} className="text-sm hover:text-white">{link.label}</Link>
            ))}
          </nav>
        </div>

        <div>
          <h2 className="font-bold text-white">Contact Us</h2>
          <div className="mt-4 space-y-3 text-sm leading-6 text-slate-400">
            <p>enterprise@accredian.com</p>
            <p>4th Floor, 250, Phase IV, Udyog Vihar, Sector 18, Gurugram, Haryana</p>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="section-shell flex flex-col gap-2 py-5 text-xs text-slate-400 sm:flex-row sm:justify-between">
          <span>© {new Date().getFullYear()} Accredian Enterprise. All rights reserved.</span>
          <span>Built with Next.js, TypeScript & Tailwind CSS.</span>
        </div>
      </div>
    </footer>
  );
}
