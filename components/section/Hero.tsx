import { CheckCircle2, ArrowRight } from "lucide-react";
import Button from "../common/Button";
import HeroVisual from "./HeroVisual";
import { heroHighlights } from "@/lib/constants";
import { site } from "@/lib/site";

export default function Hero() {
  return (
    <section id="home" className="bg-slate-50 py-6 sm:py-8">
      <div className="section-shell overflow-hidden rounded-[30px] bg-brand-50 bg-radial-[at_top_right] from-brand-100 to-transparent to-60%">
        <div className="grid items-center gap-4 lg:grid-cols-[1.05fr_.95fr]">
          <div className="px-6 pt-12 sm:px-10 lg:px-16 lg:py-20">
            <p className="mb-5 text-sm font-bold uppercase tracking-[0.18em] text-brand-700">{site.product}</p>
            <h1 className="max-w-3xl text-4xl font-extrabold leading-[1.08] tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
              Upskill your teams for <span className="text-brand-600">what’s next</span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-slate-700 sm:text-xl">
              Live, practitioner-led programs in AI, data, product and leadership — designed around your goals and
              measured against them.
            </p>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {heroHighlights.map((feature) => (
                <li key={feature} className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                  <CheckCircle2 size={19} className="shrink-0 text-emerald-600" aria-hidden />
                  {feature}
                </li>
              ))}
            </ul>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button href="#contact">
                Talk to our team <ArrowRight size={18} className="ml-2" aria-hidden />
              </Button>
              <Button href="#programs" variant="secondary">
                Explore programs
              </Button>
            </div>
          </div>
          <div className="px-8 pb-6 sm:px-14 lg:pb-0 lg:pl-0 lg:pr-16">
            <HeroVisual />
          </div>
        </div>
      </div>
    </section>
  );
}
