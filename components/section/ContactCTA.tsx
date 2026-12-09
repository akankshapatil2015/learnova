import Container from "../common/Container";
import EnquiryForm from "../forms/EnquiryForm";

export default function ContactCTA() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="section-pad">
      <Container>
        <div className="overflow-hidden rounded-[28px] bg-slate-950 p-7 text-white sm:p-10 lg:p-14">
          <div className="grid gap-10 lg:grid-cols-[1fr_.9fr] lg:items-center">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-blue-300">Want to learn more?</p>
              <h2 id="contact-heading" className="mt-3 text-3xl font-extrabold sm:text-4xl">
                Let’s build a future-ready learning journey.
              </h2>
              <p className="mt-5 max-w-xl leading-7 text-slate-300">
                Speak with our advisor to explore tailored enterprise training solutions.
              </p>
              <div className="mt-7">
                <a href="mailto:enterprise@accredian.com" className="font-semibold text-blue-300 hover:text-white">
                  enterprise@accredian.com
                </a>
              </div>
            </div>

            <EnquiryForm />
          </div>
        </div>
      </Container>
    </section>
  );
}
