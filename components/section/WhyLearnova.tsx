import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import Card from "../common/Card";
import { reasons } from "@/lib/constants";

export default function WhyLearnova() {
  return (
    <section id="why" className="section-pad">
      <Container>
        <SectionHeading
          eyebrow="Why Learnova"
          title="Training that shows up in the work"
          description="Most corporate training is forgotten within weeks. Ours is designed around how teams actually learn and apply new skills."
        />
        <div className="grid gap-5 md:grid-cols-2">
          {reasons.map(({ icon: Icon, title, text }) => (
            <Card key={title} className="flex gap-5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                <Icon size={24} aria-hidden />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-950">{title}</h3>
                <p className="mt-2 leading-7 text-slate-600">{text}</p>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
