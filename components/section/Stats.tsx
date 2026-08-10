import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import StatCard from "../common/StatCard";
import { stats } from "@/lib/constants";

export default function Stats() {
  return (
    <section id="stats" className="section-pad">
      <Container>
        <SectionHeading eyebrow="Our Track Record" title="The Numbers Behind Our Success" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => <StatCard key={stat.value + stat.label} {...stat} />)}
        </div>
      </Container>
    </section>
  );
}
