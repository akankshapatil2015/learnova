import { Lightbulb, Brain, Crown, Database, Settings, MonitorSmartphone, Landmark } from "lucide-react";
import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import Card from "../common/Card";
import { solutions } from "@/lib/constants";

const icons = [Lightbulb, Brain, Crown, Database, Settings, MonitorSmartphone, Landmark];

export default function Solutions() {
  return (
    <section id="programs" className="bg-slate-50 section-pad">
      <Container>
        <SectionHeading eyebrow="Our Domain Expertise" title="Specialized Programs Designed to Fuel Innovation" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {solutions.map((item, index) => {
            const Icon = icons[index];
            return (
              <Card key={item.title} className="h-full">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600 text-white">
                  <Icon size={23} />
                </div>
                <h3 className="text-xl font-bold text-slate-950">{item.title}</h3>
                <p className="mt-3 leading-7 text-slate-600">{item.text}</p>
              </Card>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
