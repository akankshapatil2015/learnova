import Link from "next/link";
import { Mail, MapPin } from "lucide-react";
import Logo from "../common/Logo";
import { footerLinks } from "@/lib/navigation";
import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300">
      <div className="section-shell grid gap-10 py-14 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <Logo inverted />
          <p className="mt-5 max-w-sm leading-7 text-slate-400">{site.tagline} Live programs that help teams learn, apply and prove new skills.</p>
        </div>

        <div>
          <h2 className="font-bold text-white">Explore</h2>
          <nav aria-label="Footer" className="mt-4 grid gap-3">
            {footerLinks.map((link) => (
              <Link key={link.href} href={link.href} className="text-sm hover:text-white">
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div>
          <h2 className="font-bold text-white">Contact</h2>
          <div className="mt-4 space-y-3 text-sm leading-6 text-slate-400">
            <a href={`mailto:${site.email}`} className="flex items-center gap-2 hover:text-white">
              <Mail size={16} aria-hidden /> {site.email}
            </a>
            <p className="flex items-center gap-2">
              <MapPin size={16} aria-hidden /> {site.city}
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="section-shell flex flex-col gap-2 py-5 text-xs text-slate-400 sm:flex-row sm:justify-between">
          <span>
            © {new Date().getFullYear()} {site.name}. {site.name} is a fictional company; clients, people and figures on
            this page are illustrative.
          </span>
          <span>
            Portfolio project designed &amp; built by{" "}
            <a href={site.author.url} className="font-semibold text-slate-200 underline underline-offset-2 hover:text-white">
              {site.author.name}
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
