import Card from "./Card";
import type { Testimonial } from "@/types";

export default function TestimonialCard({ name, role, company, quote }: Testimonial) {
  const initials = name
    .split(" ")
    .map((part) => part[0])
    .join("");

  return (
    <Card className="h-full">
      <figure className="flex h-full flex-col">
        <blockquote className="flex-1 text-lg leading-8 text-slate-700">
          <p>“{quote}”</p>
        </blockquote>
        <figcaption className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-5">
          <span
            aria-hidden
            className="flex size-11 shrink-0 items-center justify-center rounded-full bg-brand-100 text-sm font-bold text-brand-700"
          >
            {initials}
          </span>
          <span>
            <span className="block font-bold text-slate-950">{name}</span>
            <span className="block text-sm text-slate-600">
              {role}, {company}
            </span>
          </span>
        </figcaption>
      </figure>
    </Card>
  );
}
