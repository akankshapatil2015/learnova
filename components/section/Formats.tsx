import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import Card from "../common/Card";
import { formats } from "@/lib/constants";

export default function Formats() {
  return (
    <section id="formats" className="section-pad">
      <Container>
        <SectionHeading
          eyebrow="Formats"
          title="Learning that fits around the work"
          description="Choose the format that suits your team's schedule — or combine them into a longer learning path."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {formats.map(({ icon: Icon, title, text }) => (
            <Card key={title} className="h-full">
              <Icon className="text-brand-600" size={30} aria-hidden />
              <h3 className="mt-5 font-bold text-slate-950">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
