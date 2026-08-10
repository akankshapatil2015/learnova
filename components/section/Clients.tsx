import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import ClientLogo from "../common/ClientLogo";
import { clients } from "@/lib/constants";

export default function Clients() {
  return (
    <section id="clients" className="bg-slate-50 section-pad">
      <Container>
        <SectionHeading eyebrow="Our Proven Partnerships" title="Successful Collaborations With the Industry’s Best" />
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {clients.map((client) => <ClientLogo key={client} name={client} />)}
        </div>
      </Container>
    </section>
  );
}
