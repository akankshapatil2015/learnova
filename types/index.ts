import type { LucideIcon } from "lucide-react";

export interface NavItem {
  label: string;
  href: `#${string}`;
}

export interface Stat {
  value: string;
  label: string;
}

/** A titled card with supporting text, used by most content sections. */
export interface Feature {
  title: string;
  text: string;
  icon: LucideIcon;
}

export interface Step extends Feature {
  number: string;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface Testimonial {
  name: string;
  role: string;
  company: string;
  quote: string;
}
