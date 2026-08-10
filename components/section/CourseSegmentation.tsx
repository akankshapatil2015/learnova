import { Layers3, Building2, BookOpenCheck, Gauge } from "lucide-react";
import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import Card from "../common/Card";
import { segmentation } from "@/lib/constants";

const icons = [Layers3, Building2, BookOpenCheck, Gauge];

export default function CourseSegmentation() {
  return (
    <section className="section-pad">
      <Container>
        <SectionHeading eyebrow="Tailored Course Segmentation" title="Explore Custom-fit Courses Designed to Address Every Professional Focus" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {segmentation.map((item, index) => {
            const Icon = icons[index];
            return (
              <Card key={item.title} className="h-full">
                <Icon className="text-blue-600" size={30} />
                <h3 className="mt-5 font-bold text-slate-950">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{item.text}</p>
              </Card>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
