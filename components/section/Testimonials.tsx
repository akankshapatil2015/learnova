import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import TestimonialCard from "../common/TestimonialCard";
import { testimonials } from "@/lib/constants";

export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-slate-50 section-pad">
      <Container>
        <SectionHeading eyebrow="Testimonials from Our Partners" title="What Our Clients Are Saying" />
        <div className="grid gap-5 lg:grid-cols-3">
          {testimonials.map((item) => <TestimonialCard key={item.company} {...item} />)}
        </div>
      </Container>
    </section>
  );
}
