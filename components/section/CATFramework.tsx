import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import { catSteps } from "@/lib/constants";

export default function CATFramework() {
  return (
    <section id="cat" className="section-pad bg-slate-50">
      <Container>
        <SectionHeading eyebrow="The CAT Framework" title="Our Proven Approach to Learning Excellence" description="How we deliver results that matter through a structured three-step approach to skill development." />
        <ol id="how-it-works" className="relative grid gap-5 md:grid-cols-3">
          {catSteps.map(({ number, icon: Icon, title, text }) => (
            <li key={number} className="relative rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-4xl font-black text-blue-100" aria-hidden>{number}</span>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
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
