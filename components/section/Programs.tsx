import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import Card from "../common/Card";
import { programs } from "@/lib/constants";

export default function Programs() {
  return (
    <section id="programs" className="bg-slate-50 section-pad">
      <Container>
        <SectionHeading
          eyebrow="Programs"
          title="Skills your teams need this year"
          description="Six focused tracks, each adaptable to your tools, industry and the level of your learners."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {programs.map(({ icon: Icon, title, text }) => (
            <Card key={title} className="h-full">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-600 text-white">
                <Icon size={23} aria-hidden />
              </div>
              <h3 className="text-xl font-bold text-slate-950">{title}</h3>
              <p className="mt-3 leading-7 text-slate-600">{text}</p>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
