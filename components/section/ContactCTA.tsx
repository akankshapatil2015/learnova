import { Mail, MapPin } from "lucide-react";
import Container from "../common/Container";
import EnquiryForm from "../forms/EnquiryForm";
import { site } from "@/lib/site";

const nextSteps = [
  "A learning advisor replies to your enquiry",
  "A 30-minute call to understand your goals",
  "A proposed program plan for you to review",
];

export default function ContactCTA() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="section-pad">
      <Container>
        <div className="overflow-hidden rounded-[28px] bg-slate-950 p-7 text-white sm:p-10 lg:p-14">
          <div className="grid gap-10 lg:grid-cols-[1fr_.9fr] lg:items-center">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand-300">Talk to our team</p>
              <h2 id="contact-heading" className="mt-3 text-3xl font-extrabold sm:text-4xl">
                Plan a program for your team
              </h2>
              <p className="mt-5 max-w-xl leading-7 text-slate-300">
                Tell us what your team needs to get better at. Here’s what happens next:
              </p>
              <ol className="mt-6 space-y-3">
                {nextSteps.map((step, index) => (
                  <li key={step} className="flex items-center gap-3 text-slate-200">
                    <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-brand-500/20 text-sm font-bold text-brand-200">
                      {index + 1}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
              <div className="mt-8 space-y-2 text-sm">
                <a href={`mailto:${site.email}`} className="flex items-center gap-2 font-semibold text-brand-300 hover:text-white">
                  <Mail size={16} aria-hidden /> {site.email}
                </a>
                <p className="flex items-center gap-2 text-slate-400">
                  <MapPin size={16} aria-hidden /> {site.city}
                </p>
              </div>
            </div>

            <EnquiryForm />
          </div>
        </div>
      </Container>
    </section>
  );
}
