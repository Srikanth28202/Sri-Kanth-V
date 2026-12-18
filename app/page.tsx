import { About } from "@/components/About";
import { Certifications } from "@/components/Certifications";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Journey } from "@/components/Journey";
import { Navbar } from "@/components/Navbar";
import { Projects } from "@/components/Projects";
import { TechMarquee } from "@/components/TechMarquee";

export default function Home() {
  return (
    <div className="min-h-screen overflow-x-clip bg-[#FAF9F6] text-[#111827] transition-colors duration-300 dark:bg-[#0B1120] dark:text-[#F8FAFC]">
      <Navbar />
      <main>
        <Hero />
        <TechMarquee />
        <About />
        <Projects />
        <Journey />
        <Certifications />
      </main>
      <Footer />
    </div>
  );
}
