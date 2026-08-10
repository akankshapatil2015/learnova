import Image from "next/image";
import { CheckCircle2, ArrowRight } from "lucide-react";
import Button from "../common/Button";

const features = ["Tailored Solutions", "Industry Insights", "Expert Guidance", "Measurable Impact"];

export default function Hero() {
  return (
    <section id="home" className="bg-slate-50 py-6 sm:py-8">
      <div className="section-shell overflow-hidden rounded-[30px] bg-[#eef4ff]">
        <div className="grid items-center lg:grid-cols-[1.05fr_.95fr]">
          <div className="px-6 py-12 sm:px-10 lg:px-16 lg:py-20">
            <p className="mb-5 text-sm font-bold uppercase tracking-[0.18em] text-blue-600">Accredian Enterprise</p>
            <h1 className="max-w-3xl text-4xl font-extrabold leading-[1.08] tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
              Next-Gen <span className="text-blue-600">Expertise</span>
              <br />for Your <span className="text-blue-600">Enterprise</span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-slate-700 sm:text-xl">
              Cultivate high-performance teams through expert learning.
            </p>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {features.map((feature) => (
                <div key={feature} className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                  <CheckCircle2 size={19} className="shrink-0 text-green-600" />
                  {feature}
                </div>
              ))}
            </div>
            <Button href="#contact" className="mt-9">
              Enquire Now <ArrowRight size={18} className="ml-2" />
            </Button>
          </div>
          <div className="flex items-end justify-center px-4 pt-2 lg:px-0 lg:pt-8">
            <Image
              src="/images/corporate-big-hero.webp"
              alt="Corporate learning and enterprise training"
              width={720}
              height={720}
              priority
              className="h-auto w-full max-w-[620px] object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
