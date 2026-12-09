import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import TestimonialCard from "../common/TestimonialCard";
import { testimonials } from "@/lib/constants";

export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-slate-50 section-pad">
      <Container>
        <SectionHeading eyebrow="Customer stories" title="What L&D and engineering leaders say" />
        <div className="grid gap-5 lg:grid-cols-3">
          {testimonials.map((item) => <TestimonialCard key={item.name} {...item} />)}
        </div>
      </Container>
    </section>
  );
}
