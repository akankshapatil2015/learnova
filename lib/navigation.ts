import type { NavItem } from "@/types";

export const navigation: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "Stats", href: "#stats" },
  { label: "Clients", href: "#clients" },
  { label: "Accredian Edge", href: "#edge" },
  { label: "Programs", href: "#programs" },
  { label: "CAT", href: "#cat" },
  { label: "FAQs", href: "#faq" },
  { label: "Testimonials", href: "#testimonials" },
];

/** The desktop bar has room for fewer links than the mobile drawer. */
export const desktopNavigation = navigation.slice(0, 7);

export const footerLinks: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "Our Track Record", href: "#stats" },
  { label: "Our Solutions", href: "#edge" },
  { label: "Who Should Join?", href: "#audience" },
  { label: "FAQs", href: "#faq" },
  { label: "Contact", href: "#contact" },
];
