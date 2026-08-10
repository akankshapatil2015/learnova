import { Target, Users, BarChart3, Sparkles } from "lucide-react";
import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import Card from "../common/Card";

const items = [
  { icon: Target, title: "Business-Aligned Learning", text: "Programs start from business goals and translate them into practical capability building." },
  { icon: Users, title: "Expert-Led Training", text: "Learn from experienced practitioners who bring real-world context into every session." },
  { icon: BarChart3, title: "Measurable Outcomes", text: "Use structured measurement and feedback to understand learner and program impact." },
  { icon: Sparkles, title: "Future-Ready Skills", text: "Prepare teams for emerging technology, leadership and digital transformation." },
];

export default function AccredianEdge() {
  return (
    <section id="edge" className="section-pad">
      <Container>
        <SectionHeading eyebrow="The Accredian Edge" title="Key Aspects of Our Strategic Training" description="A practical, outcome-focused approach to enterprise learning." />
        <div className="grid gap-5 md:grid-cols-2">
          {items.map(({ icon: Icon, title, text }) => (
            <Card key={title} className="flex gap-5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <Icon size={24} />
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
