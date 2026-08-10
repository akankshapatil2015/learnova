import Link from "next/link";

export default function Button({
  children,
  href = "#contact",
  variant = "primary",
  className = "",
}: {
  children: React.ReactNode;
  href?: string;
  variant?: "primary" | "secondary";
  className?: string;
}) {
  const styles =
    variant === "primary"
      ? "bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-600/20"
      : "border border-slate-300 bg-white text-slate-900 hover:border-blue-500 hover:text-blue-600";

  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center rounded-xl px-6 py-3.5 font-bold transition ${styles} ${className}`}
    >
      {children}
    </Link>
  );
}
