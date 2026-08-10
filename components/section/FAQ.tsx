"use client";

import { faqs } from "@/lib/constants";
import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import Accordion from "../common/Accordion";

export default function FAQ() {
  return (
    <section id="faq" className="section-pad">
      <Container>
        <SectionHeading eyebrow="Frequently Asked Questions" title="About the Course" />
        <div className="mx-auto max-w-4xl rounded-2xl border border-slate-200 bg-white px-5 shadow-sm sm:px-8">
          {faqs.map((faq) => <Accordion key={faq.question} {...faq} />)}
        </div>
      </Container>
    </section>
  );
}
