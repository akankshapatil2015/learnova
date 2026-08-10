"use client";

import { FormEvent, useState } from "react";
import Container from "../common/Container";
import Button from "../common/Button";

export default function ContactCTA() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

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
    <section id="contact" className="section-pad">
      <Container>
        <div className="overflow-hidden rounded-[28px] bg-slate-950 p-7 text-white sm:p-10 lg:p-14">
          <div className="grid gap-10 lg:grid-cols-[1fr_.9fr] lg:items-center">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-blue-300">Want to learn more?</p>
              <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">Let’s build a future-ready learning journey.</h2>
              <p className="mt-5 max-w-xl leading-7 text-slate-300">
                Speak with our advisor to explore tailored enterprise training solutions.
              </p>
              <div className="mt-7">
                <a href="mailto:enterprise@accredian.com" className="font-semibold text-blue-300 hover:text-white">
                  enterprise@accredian.com
                </a>
              </div>
            </div>

            <form onSubmit={submit} className="rounded-2xl bg-white p-6 text-slate-900 shadow-xl sm:p-7">
              <h3 className="text-xl font-bold">Speak with our Advisor</h3>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <input name="name" required placeholder="Full name" className="rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500" />
                <input name="email" type="email" required placeholder="Work email" className="rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500" />
                <input name="company" required placeholder="Company" className="rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500 sm:col-span-2" />
                <textarea name="message" placeholder="Tell us about your training needs" rows={4} className="resize-none rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500 sm:col-span-2" />
              </div>
              <button disabled={status === "loading"} type="submit" className="mt-5 w-full rounded-xl bg-blue-600 px-5 py-3.5 font-bold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60">
                {status === "loading" ? "Sending..." : "Enquire Now"}
              </button>
              {status === "success" && <p className="mt-3 text-sm font-semibold text-green-600">Thanks! Your enquiry was submitted successfully.</p>}
              {status === "error" && <p className="mt-3 text-sm font-semibold text-red-600">Something went wrong. Please try again.</p>}
            </form>
          </div>
        </div>
      </Container>
    </section>
  );
}
