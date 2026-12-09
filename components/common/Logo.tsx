import { cn } from "@/lib/utils";
import { site } from "@/lib/site";

/** The Learnova mark: an "L" rising to a spark. Kept in sync with app/icon.svg. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden className={cn("size-8 shrink-0", className)}>
      <rect width="32" height="32" rx="9" className="fill-brand-600" />
      <path
        d="M10.5 8.5v14h11"
        fill="none"
        stroke="#fff"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M22.5 5.5c.45 2.55 1.95 4.05 4.5 4.5-2.55.45-4.05 1.95-4.5 4.5-.45-2.55-1.95-4.05-4.5-4.5 2.55-.45 4.05-1.95 4.5-4.5Z"
        className="fill-accent-400"
      />
    </svg>
  );
}

export default function Logo({ inverted = false, className }: { inverted?: boolean; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark />
      <span className={cn("text-xl font-extrabold tracking-tight", inverted ? "text-white" : "text-slate-950")}>
        Learn<span className={inverted ? "text-brand-300" : "text-brand-600"}>ova</span>
        <span className="sr-only"> — {site.product}</span>
      </span>
    </span>
  );
}
