import Card from "./Card";
import type { Testimonial } from "@/types";

export default function TestimonialCard({ company, quote }: Testimonial) {
  return (
    <Card className="h-full">
      <figure>
        <figcaption className="mb-6 flex h-12 w-24 items-center justify-center rounded-lg bg-slate-50 text-sm font-extrabold tracking-widest text-slate-700">
          {company}
        </figcaption>
        <blockquote className="text-lg leading-8 text-slate-700">
          <p>“{quote}”</p>
        </blockquote>
      </figure>
    </Card>
  );
}
