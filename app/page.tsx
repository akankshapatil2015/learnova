import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/section/Hero";
import Stats from "@/components/section/Stats";
import Clients from "@/components/section/Clients";
import AccredianEdge from "@/components/section/AccredianEdge";
import Solutions from "@/components/section/Solutions";
import CourseSegmentation from "@/components/section/CourseSegmentation";
import Audience from "@/components/section/Audience";
import CATFramework from "@/components/section/CATFramework";
import ContactCTA from "@/components/section/ContactCTA";
import FAQ from "@/components/section/FAQ";
import Testimonials from "@/components/section/Testimonials";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main-content" tabIndex={-1} className="outline-none">
        <Hero />
        <Stats />
        <Clients />
        <AccredianEdge />
        <Solutions />
        <CourseSegmentation />
        <Audience />
        <CATFramework />
        <FAQ />
        <Testimonials />
        <ContactCTA />
      </main>
      <Footer />
    </>
  );
}
