import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import StatCard from "../common/StatCard";
import { stats } from "@/lib/constants";

export default function Stats() {
  return (
    <section id="stats" className="section-pad">
      <Container>
        <SectionHeading eyebrow="Results" title="Learning that teams finish — and use" />
        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {stats.map((stat) => <StatCard key={stat.value + stat.label} {...stat} />)}
        </div>
      </Container>
    </section>
  );
}
