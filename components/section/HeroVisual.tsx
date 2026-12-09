import { BadgeCheck, TrendingUp } from "lucide-react";

const skills = [
  { label: "SQL & data modelling", value: 82 },
  { label: "Dashboards", value: 68 },
  { label: "Data storytelling", value: 54 },
  { label: "Python for analysis", value: 41 },
];

const learners = ["NS", "AK", "RD", "PM"];

/**
 * Product-style illustration of the Learnova cohort dashboard, built in HTML/CSS.
 * Exposed to assistive tech as a single image with a description.
 */
export default function HeroVisual() {
  return (
    <div
      role="img"
      aria-label="Illustration of the Learnova dashboard: a data analytics cohort's skill progress, a rising assessment score and a newly earned certificate."
      className="relative mx-auto w-full max-w-[460px] select-none pb-10 pt-12 sm:py-12"
    >
      {/* Main dashboard card */}
      <div className="relative rounded-3xl border border-white/60 bg-white p-6 pt-11 shadow-2xl shadow-brand-900/10 sm:p-7">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Cohort 7 · Week 6 of 8</p>
            <p className="mt-1 text-lg font-bold text-slate-950">Data &amp; Analytics</p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
            <span className="size-1.5 rounded-full bg-emerald-500" />
            Live
          </span>
        </div>

        <ul className="mt-6 space-y-4">
          {skills.map((skill) => (
            <li key={skill.label}>
              <div className="flex justify-between text-sm">
                <span className="font-medium text-slate-700">{skill.label}</span>
                <span className="font-semibold text-slate-950">{skill.value}%</span>
              </div>
              <div className="mt-1.5 h-2 rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-brand-500 to-brand-600"
                  style={{ width: `${skill.value}%` }}
                />
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-5">
          <div className="flex -space-x-1.5">
            {learners.map((initials, index) => (
              <span
                key={initials}
                className="flex size-9 items-center justify-center rounded-full border-2 border-white text-[11px] font-bold text-white"
                style={{ backgroundColor: ["#4f46e5", "#0369a1", "#b45309", "#047857"][index] }}
              >
                {initials}
              </span>
            ))}
            <span className="flex size-9 items-center justify-center rounded-full border-2 border-white bg-slate-100 text-[11px] font-bold text-slate-600">
              +20
            </span>
          </div>
          <span className="text-sm font-medium text-slate-600">24 learners</span>
        </div>
      </div>

      {/* Floating: assessment score */}
      <div className="absolute -left-3 top-0 rounded-2xl border border-slate-100 bg-white px-4 py-3 shadow-xl shadow-brand-900/10 sm:-left-10">
        <p className="text-xs font-medium text-slate-500">Avg. assessment score</p>
        <p className="mt-0.5 flex items-center gap-1.5 text-xl font-extrabold text-slate-950">
          +31%
          <TrendingUp size={18} className="text-emerald-600" />
        </p>
      </div>

      {/* Floating: certificate */}
      <div className="absolute -right-3 bottom-0 flex items-center gap-3 rounded-2xl border border-slate-100 bg-white px-4 py-3 shadow-xl shadow-brand-900/10 sm:-right-8">
        <span className="flex size-9 items-center justify-center rounded-xl bg-accent-300/40 text-amber-700">
          <BadgeCheck size={20} />
        </span>
        <div>
          <p className="text-sm font-bold text-slate-950">Certificate earned</p>
          <p className="text-xs text-slate-500">Neha S. · Applied AI</p>
        </div>
      </div>
    </div>
  );
}
