import Card from "./Card";
import type { Testimonial } from "@/types";

export default function TestimonialCard({ company, quote }: Testimonial) {
  return (
    <Card className="h-full">
      <div className="mb-6 flex h-12 w-24 items-center justify-center rounded-lg bg-slate-50 text-sm font-extrabold tracking-widest text-slate-700">
        {company}
      </div>
      <p className="text-lg leading-8 text-slate-700">“{quote}”</p>
    </Card>
  );
}
