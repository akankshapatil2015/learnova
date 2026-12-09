/*
 * Page content for Learnova, a fictional company created for a portfolio project.
 * Client names, people, quotes and figures below are invented for the demo.
 */
import {
  BadgeCheck,
  BarChart3,
  Bot,
  BriefcaseBusiness,
  CalendarRange,
  ClipboardCheck,
  Cloud,
  Compass,
  Crown,
  Database,
  GraduationCap,
  Layers,
  LineChart,
  PenTool,
  Rocket,
  ShieldCheck,
  Sparkles,
  UserRoundCog,
  Users,
  Video,
} from "lucide-react";
import type { FAQ, Feature, Stat, Step, Testimonial } from "@/types";

export const heroHighlights = [
  "Programs mapped to your goals",
  "Live, practitioner-led cohorts",
  "Progress dashboards for L&D",
  "Certificates teams earn",
] as const;

export const stats: Stat[] = [
  { value: "18K+", label: "Employees upskilled across partner companies" },
  { value: "60+", label: "Programs across AI, data, product and leadership" },
  { value: "4.8/5", label: "Average rating from live cohort sessions" },
  { value: "87%", label: "Learners who complete their program" },
];

/** Fictional companies, shown as text wordmarks. */
export const clients: string[] = [
  "Brightwave Retail", "Kestrel Labs", "Orbitly", "Harborline",
  "Quillon Bank", "Meridia Health", "Fieldstone Logistics", "Arcwise",
  "Tidewell Energy", "Ironleaf Foods", "Veltra Motors", "Sundial Insurance",
];

export const reasons: Feature[] = [
  {
    icon: Compass,
    title: "Start from business goals",
    text: "Every engagement begins with the outcomes your leaders care about, then works back to the skills that move them.",
  },
  {
    icon: Users,
    title: "Taught by practitioners",
    text: "Sessions are led by people who do the work today — engineers, product leads and managers, not career lecturers.",
  },
  {
    icon: BarChart3,
    title: "Progress you can see",
    text: "L&D teams get a live view of attendance, assessments and skill growth for every cohort, not a report at the end.",
  },
  {
    icon: Sparkles,
    title: "Built to apply at work",
    text: "Learners finish projects on their own team's problems, so new skills show up in day-to-day work straight away.",
  },
];

export const programs: Feature[] = [
  { icon: Bot, title: "Applied AI for Teams", text: "Use generative AI safely and productively in everyday workflows, from prompting to evaluation." },
  { icon: Database, title: "Data & Analytics", text: "SQL, dashboards and data storytelling for teams that need to make decisions with numbers." },
  { icon: PenTool, title: "Product Management", text: "Discovery, prioritisation and roadmapping for new and growing product teams." },
  { icon: Crown, title: "Leadership & Management", text: "Coaching, feedback and decision-making for first-time and senior managers." },
  { icon: Cloud, title: "Cloud & DevOps", text: "Modern delivery practices — cloud foundations, CI/CD and observability." },
  { icon: ShieldCheck, title: "Security Essentials", text: "Practical security habits for engineering and non-engineering teams alike." },
];

export const formats: Feature[] = [
  { icon: Video, title: "Live cohorts", text: "Instructor-led online sessions with peers from your company, over 4–12 weeks." },
  { icon: CalendarRange, title: "Intensive workshops", text: "One to three-day deep dives for a team that needs a skill quickly." },
  { icon: GraduationCap, title: "Self-paced + mentor", text: "Flexible modules with weekly mentor check-ins for busy schedules." },
  { icon: Layers, title: "Custom academies", text: "A multi-program learning path built and branded for your organisation." },
];

export const audiences: Feature[] = [
  { icon: Rocket, title: "New joiners", text: "Get graduates and lateral hires productive faster with structured onboarding tracks." },
  { icon: BriefcaseBusiness, title: "Individual contributors", text: "Deepen technical and functional skills as roles and tools change." },
  { icon: UserRoundCog, title: "People managers", text: "Build the habits that help managers grow, retain and lead their teams." },
  { icon: LineChart, title: "Senior leaders", text: "Make sharper strategic calls on AI, data and organisational change." },
];

export const steps: Step[] = [
  {
    number: "01",
    icon: ClipboardCheck,
    title: "Assess",
    text: "We map current skills against the goals you share, using short assessments and conversations with team leads.",
  },
  {
    number: "02",
    icon: Layers,
    title: "Design",
    text: "You get a program plan — topics, format, schedule and success measures — that you approve before anything starts.",
  },
  {
    number: "03",
    icon: BadgeCheck,
    title: "Deliver & measure",
    text: "Cohorts run live, and your dashboard tracks progress and results so you can show the impact.",
  },
];

export const faqs: FAQ[] = [
  {
    question: "How is a Learnova program different from an online course library?",
    answer:
      "A library gives people content; a Learnova program gives a team a shared, scheduled learning experience with live instructors, projects on real work and progress you can track.",
  },
  {
    question: "Can you tailor a program to our tools and industry?",
    answer:
      "Yes. We adapt examples, projects and exercises to your stack and sector, and can build a fully custom curriculum for larger groups.",
  },
  {
    question: "What is the minimum group size?",
    answer: "Live cohorts start at 10 learners. For smaller teams we recommend the self-paced + mentor format.",
  },
  {
    question: "How do we measure whether it worked?",
    answer:
      "Success measures are agreed during the design step. You can track attendance, assessment scores and project outcomes in your dashboard throughout the program.",
  },
  {
    question: "Do learners receive a certificate?",
    answer: "Yes. Learners who complete the attendance and project requirements receive a verifiable digital certificate.",
  },
];

export const testimonials: Testimonial[] = [
  {
    name: "Priya Menon",
    role: "Head of L&D",
    company: "Brightwave Retail",
    quote:
      "We finally had one place to see how every cohort was doing. Our managers stopped asking whether training was worth it once they saw the project results.",
  },
  {
    name: "Rahul Deshpande",
    role: "Engineering Manager",
    company: "Kestrel Labs",
    quote:
      "The Applied AI cohort was taught by people who ship software. My team came back with workflows they still use every week.",
  },
  {
    name: "Ananya Rao",
    role: "VP People",
    company: "Quillon Bank",
    quote:
      "The design step made the difference — we agreed on what success looked like before the first session, and the program delivered against it.",
  },
];
