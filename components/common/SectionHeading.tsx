import { cn } from "@/lib/utils";

export default function SectionHeading({
  eyebrow,
  title,
  description,
  light = false,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  light?: boolean;
}) {
  return (
    <div className="mx-auto mb-12 max-w-3xl text-center">
      {eyebrow && (
        <p className={cn("mb-3 text-sm font-bold uppercase tracking-[0.16em]", light ? "text-brand-100" : "text-brand-600")}>
          {eyebrow}
        </p>
      )}
      <h2 className={cn("text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl", light ? "text-white" : "text-slate-950")}>
        {title}
      </h2>
      {description && (
        <p className={cn("mt-5 text-lg leading-8", light ? "text-brand-100" : "text-slate-600")}>
          {description}
        </p>
      )}
    </div>
  );
}
