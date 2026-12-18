import { About } from "@/components/About";
import { Certifications } from "@/components/Certifications";
import { FAQ } from "@/components/FAQ";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Journey } from "@/components/Journey";
import { Navbar } from "@/components/Navbar";
import { Projects } from "@/components/Projects";
import { Services } from "@/components/Services";
import { TechMarquee } from "@/components/TechMarquee";
import { Testimonials } from "@/components/Testimonials";

export default function Home() {
  return (
    <div className="min-h-screen overflow-x-clip bg-[#FAF9F6] text-[#111827] transition-colors duration-300 dark:bg-[#0B1120] dark:text-[#F8FAFC]">
      <Navbar />
      <main>
        <Hero />
        <TechMarquee />
        <About />
        <Services />
        <Projects />
        <Journey />
        <Certifications />
        <Testimonials />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}
