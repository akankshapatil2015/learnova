import {
  BarChart3,
  BookOpenCheck,
  Brain,
  BriefcaseBusiness,
  Building2,
  Code2,
  Crown,
  Database,
  Gauge,
  Landmark,
  LaptopMinimalCheck,
  Layers3,
  Lightbulb,
  MonitorSmartphone,
  Rocket,
  Route,
  SearchCheck,
  Settings,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
} from "lucide-react";
import type { FAQ, Feature, Stat, Step, Testimonial } from "@/types";

export const heroHighlights = [
  "Tailored Solutions",
  "Industry Insights",
  "Expert Guidance",
  "Measurable Impact",
] as const;

export const stats: Stat[] = [
  { value: "10K+", label: "Professionals trained for exceptional career success" },
  { value: "200+", label: "Sessions delivered with unmatched learning excellence" },
  { value: "5K+", label: "Active learners engaged in dynamic courses" },
  { value: "95%", label: "Learner satisfaction across our programs" },
];

export const clients: string[] = [
  "ADP", "BAYER", "RELIANCE", "TATA", "WIPRO", "ICICI",
  "HDFC", "DELOITTE", "CAPGEMINI", "KPMG", "ACCENTURE", "IBM",
];

export const edge: Feature[] = [
  { icon: Target, title: "Business-Aligned Learning", text: "Programs start from business goals and translate them into practical capability building." },
  { icon: Users, title: "Expert-Led Training", text: "Learn from experienced practitioners who bring real-world context into every session." },
  { icon: BarChart3, title: "Measurable Outcomes", text: "Use structured measurement and feedback to understand learner and program impact." },
  { icon: Sparkles, title: "Future-Ready Skills", text: "Prepare teams for emerging technology, leadership and digital transformation." },
];

export const solutions: Feature[] = [
  { icon: Lightbulb, title: "Product & Innovation Hub", text: "Build product thinking, innovation and customer-centric problem solving." },
  { icon: Brain, title: "Gen-AI Mastery", text: "Help teams understand and apply generative AI responsibly at work." },
  { icon: Crown, title: "Leadership Elevation", text: "Strengthen leadership capability, communication and strategic decision-making." },
  { icon: Database, title: "Tech & Data Insights", text: "Develop modern technology, analytics and data-driven business skills." },
  { icon: Settings, title: "Operations Excellence", text: "Improve execution, process thinking and operational effectiveness." },
  { icon: MonitorSmartphone, title: "Digital Enterprise", text: "Equip teams to thrive in fast-changing digital business environments." },
  { icon: Landmark, title: "Fintech Innovation Lab", text: "Explore financial technology, digital finance and innovation-led growth." },
];

export const segmentation: Feature[] = [
  { icon: Layers3, title: "Program Specific", text: "Learning journeys mapped to your organization's programs and priorities." },
  { icon: Building2, title: "Industry Specific", text: "Context-rich training aligned with your business and industry." },
  { icon: BookOpenCheck, title: "Topic Specific", text: "Focused modules for the exact skills your teams need today." },
  { icon: Gauge, title: "Level Specific", text: "Right-sized learning for emerging, mid-level and senior professionals." },
];

export const audiences: Feature[] = [
  { icon: Code2, title: "Tech Professionals", text: "Enhance expertise, embrace tech and drive innovation." },
  { icon: BriefcaseBusiness, title: "Non-Tech Professionals", text: "Adapt digitally and collaborate confidently in tech environments." },
  { icon: Rocket, title: "Emerging Professionals", text: "Develop powerful skills for rapid career growth." },
  { icon: ShieldCheck, title: "Senior Professionals", text: "Strengthen leadership and make stronger strategic decisions." },
];

export const catSteps: Step[] = [
  { number: "01", icon: SearchCheck, title: "Skill Gap Analysis", text: "Identify capability gaps and connect them to organizational priorities." },
  { number: "02", icon: Route, title: "Customized Training Plan", text: "Create a tailored roadmap addressing organizational goals." },
  { number: "03", icon: LaptopMinimalCheck, title: "Flexible Program Delivery", text: "Deliver adaptable programs aligned with industry and organizational needs." },
];

export const faqs: FAQ[] = [
  {
    question: "What types of corporate training programs does Accredian offer?",
    answer: "Accredian provides industry-specific, customizable training programs tailored to your organization's unique needs, covering domains such as leadership, technology, data and fintech.",
  },
  {
    question: "What domain specializations are available?",
    answer: "Our expertise includes Leadership Development, Tech & Data, Fintech, Digital Business, Product Innovation, Operations Management and Generative AI.",
  },
  {
    question: "Can programs be customized for our organization?",
    answer: "Yes. Programs can be tailored around business goals, learner profiles, skill gaps, delivery format, duration and the outcomes your organization wants to achieve.",
  },
  {
    question: "What delivery formats are supported?",
    answer: "Programs can be delivered through flexible online, instructor-led and blended learning formats depending on the organization's needs.",
  },
  {
    question: "How do you measure learning outcomes?",
    answer: "We use structured assessments, learner feedback, participation data and program-level outcomes to help organizations understand training effectiveness.",
  },
];

export const testimonials: Testimonial[] = [
  {
    company: "ADP",
    quote: "We would like to thank Accredian for the wonderful support and the beautiful journey. The team turned our vision into reality with unparalleled dedication, service, and expertise.",
  },
  {
    company: "Bayer",
    quote: "Accredian's commitment to excellence is unmatched. They consistently go the extra mile to ensure our needs are met and exceeded.",
  },
  {
    company: "Reliance",
    quote: "Choosing Accredian for the learning and development of our employees was a beneficial decision. The value derived from the course is immense.",
  },
];
