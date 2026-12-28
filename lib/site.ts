/**
 * Brand details in one place. Learnova is a fictional company created for a
 * portfolio project; the email uses the reserved `.example` domain so it can
 * never reach a real inbox.
 */
export const site = {
  name: "Learnova",
  product: "Learnova for Enterprise",
  tagline: "Upskill your teams for what’s next.",
  description:
    "Learnova helps companies upskill their teams with live, practitioner-led programs in AI, data, product and leadership — designed around business goals and measured against them.",
  /** Production address. Canonical URLs, share images, the sitemap and structured data are built from it. */
  url: "https://learnova-akanksha.vercel.app",
  locale: "en_IN",
  email: "enterprise@learnova.example",
  city: "Pune, India",
  author: {
    name: "Akanksha Patil",
    url: "https://github.com/akankshapatil2015",
  },
} as const;
