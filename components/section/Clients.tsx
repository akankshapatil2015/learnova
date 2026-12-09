import Container from "../common/Container";
import ClientLogo from "../common/ClientLogo";
import { clients } from "@/lib/constants";

export default function Clients() {
  return (
    <section id="clients" aria-labelledby="clients-heading" className="py-14">
      <Container>
        <h2 id="clients-heading" className="text-center text-sm font-bold uppercase tracking-[0.16em] text-slate-600">
          Teams learning with Learnova
        </h2>
        <ul className="mt-8 grid grid-cols-3 gap-2 sm:gap-3 md:grid-cols-4 lg:grid-cols-6">
          {clients.map((client) => (
            <li key={client}>
              <ClientLogo name={client} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
