"use client";

import { FormEvent, useState } from "react";
import Container from "../common/Container";
import Button from "../common/Button";
import { cn } from "@/lib/utils";

type Status = "idle" | "loading" | "success" | "error";

const fieldClass =
  "mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 placeholder:text-slate-500 outline-none transition focus-visible:border-blue-600 focus-visible:ring-2 focus-visible:ring-blue-600/30";
const labelClass = "text-sm font-semibold text-slate-800";

export default function ContactCTA() {
  const [status, setStatus] = useState<Status>("idle");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");

    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!response.ok) throw new Error("Request failed");
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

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

            <form
              onSubmit={submit}
              aria-labelledby="enquiry-form-heading"
              aria-busy={status === "loading"}
              className="rounded-2xl bg-white p-6 text-slate-900 shadow-xl sm:p-7"
            >
              <h3 id="enquiry-form-heading" className="text-xl font-bold">Speak with our Advisor</h3>
              <p className="mt-1 text-sm text-slate-600">
                Fields marked <span aria-hidden>*</span><span className="sr-only">with an asterisk</span> are required.
              </p>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="enquiry-name" className={labelClass}>
                    Full name <span aria-hidden>*</span>
                  </label>
                  <input id="enquiry-name" name="name" required autoComplete="name" className={fieldClass} />
                </div>
                <div>
                  <label htmlFor="enquiry-email" className={labelClass}>
                    Work email <span aria-hidden>*</span>
                  </label>
                  <input
                    id="enquiry-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@company.com"
                    className={fieldClass}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="enquiry-company" className={labelClass}>
                    Company <span aria-hidden>*</span>
                  </label>
                  <input
                    id="enquiry-company"
                    name="company"
                    required
                    autoComplete="organization"
                    className={fieldClass}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="enquiry-message" className={labelClass}>
                    Training needs <span className="font-normal text-slate-600">(optional)</span>
                  </label>
                  <textarea
                    id="enquiry-message"
                    name="message"
                    rows={4}
                    placeholder="Team size, topics, timelines…"
                    className={cn(fieldClass, "resize-none")}
                  />
                </div>
              </div>

              <Button type="submit" disabled={status === "loading"} className="mt-5 w-full">
                {status === "loading" ? "Sending…" : "Enquire Now"}
              </Button>

              {/* Always rendered so screen readers announce changes to its content. */}
              <p role="status" className="mt-3 min-h-5 text-sm font-semibold">
                {status === "success" && (
                  <span className="text-green-700">Thanks! Your enquiry was submitted successfully.</span>
                )}
                {status === "error" && (
                  <span className="text-red-700">Something went wrong. Please try again.</span>
                )}
              </p>
            </form>
          </div>
        </div>
      </Container>
    </section>
  );
}
