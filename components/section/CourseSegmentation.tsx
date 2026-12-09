import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import Card from "../common/Card";
import { segmentation } from "@/lib/constants";

export default function CourseSegmentation() {
  return (
    <section id="segmentation" className="section-pad">
      <Container>
        <SectionHeading eyebrow="Tailored Course Segmentation" title="Explore Custom-fit Courses Designed to Address Every Professional Focus" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {segmentation.map(({ icon: Icon, title, text }) => (
            <Card key={title} className="h-full">
              <Icon className="text-blue-600" size={30} aria-hidden />
              <h3 className="mt-5 font-bold text-slate-950">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
