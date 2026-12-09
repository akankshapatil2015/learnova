import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import { steps } from "@/lib/constants";

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="section-pad bg-slate-50">
      <Container>
        <SectionHeading
          eyebrow="How it works"
          title="From skill gap to measurable results"
          description="A simple three-step process, with your approval before anything starts."
        />
        <ol className="relative grid gap-5 md:grid-cols-3">
          {steps.map(({ number, icon: Icon, title, text }) => (
            <li key={number} className="relative rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-4xl font-black text-brand-500" aria-hidden>{number}</span>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                  <Icon size={24} aria-hidden />
                </div>
              </div>
              <h3 className="mt-7 text-xl font-bold text-slate-950">{title}</h3>
              <p className="mt-3 leading-7 text-slate-600">{text}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
