import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import Card from "../common/Card";
import { audiences } from "@/lib/constants";

export default function Audience() {
  return (
    <section id="audience" className="bg-brand-700 section-pad">
      <Container>
        <SectionHeading light eyebrow="Who it’s for" title="Programs for every stage of a career" description="From a new joiner’s first month to a leader’s next big decision." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {audiences.map(({ icon: Icon, title, text }) => (
            <Card key={title} className="border-white/20 bg-white/10 text-white backdrop-blur">
              <Icon size={28} className="text-brand-100" aria-hidden />
              <h3 className="mt-5 text-xl font-bold">{title}</h3>
              <p className="mt-3 leading-7 text-brand-50">{text}</p>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
