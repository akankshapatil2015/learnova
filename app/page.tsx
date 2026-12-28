import type { Metadata } from "next";
import JsonLd from "@/components/common/JsonLd";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/section/Hero";
import Clients from "@/components/section/Clients";
import Stats from "@/components/section/Stats";
import WhyLearnova from "@/components/section/WhyLearnova";
import Programs from "@/components/section/Programs";
import Formats from "@/components/section/Formats";
import Audience from "@/components/section/Audience";
import HowItWorks from "@/components/section/HowItWorks";
import Testimonials from "@/components/section/Testimonials";
import FAQ from "@/components/section/FAQ";
import ContactCTA from "@/components/section/ContactCTA";
import { homeStructuredData } from "@/lib/structured-data";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <JsonLd data={homeStructuredData()} />
      <Navbar />
      <main id="main-content" tabIndex={-1} className="outline-none">
        <Hero />
        <Clients />
        <Stats />
        <WhyLearnova />
        <Programs />
        <Formats />
        <Audience />
        <HowItWorks />
        <Testimonials />
        <FAQ />
        <ContactCTA />
      </main>
      <Footer />
    </>
  );
}
