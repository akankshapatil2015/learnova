import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary";

const base =
  "inline-flex items-center justify-center rounded-xl px-6 py-3.5 font-bold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 disabled:cursor-not-allowed disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary: "bg-brand-600 text-white shadow-lg shadow-brand-600/20 hover:bg-brand-700",
  secondary: "border border-slate-300 bg-white text-slate-900 hover:border-brand-500 hover:text-brand-600",
};

type LinkButtonProps = { href: string; variant?: Variant } & Omit<ComponentProps<typeof Link>, "href">;
type NativeButtonProps = { href?: undefined; variant?: Variant } & ComponentProps<"button">;

/** Renders a Next.js `Link` when `href` is given, otherwise a native `<button>`. */
export default function Button(props: LinkButtonProps | NativeButtonProps) {
  if (props.href !== undefined) {
    const { variant = "primary", className, ...rest } = props;
    return <Link className={cn(base, variants[variant], className)} {...rest} />;
  }

  const { variant = "primary", className, type = "button", ...rest } = props;
  return <button type={type} className={cn(base, variants[variant], className)} {...rest} />;
}
