import { Code2, BriefcaseBusiness, Rocket, ShieldCheck } from "lucide-react";
import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import Card from "../common/Card";
import { audiences } from "@/lib/constants";

const icons = [Code2, BriefcaseBusiness, Rocket, ShieldCheck];

export default function Audience() {
  return (
    <section id="audience" className="bg-blue-600 section-pad">
      <Container>
        <SectionHeading light eyebrow="Who Should Join?" title="Strategic Skill Enhancement" description="Learning pathways for professionals at every stage of their career." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {audiences.map((item, index) => {
            const Icon = icons[index];
            return (
              <Card key={item.title} className="border-white/20 bg-white/10 text-white backdrop-blur">
                <Icon size={28} className="text-blue-100" />
                <h3 className="mt-5 text-xl font-bold">{item.title}</h3>
                <p className="mt-3 leading-7 text-blue-50">{item.text}</p>
              </Card>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
