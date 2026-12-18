import { About } from "@/components/About";
import { Certifications } from "@/components/Certifications";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Journey } from "@/components/Journey";
import { Navbar } from "@/components/Navbar";
import { Projects } from "@/components/Projects";

export default function Home() {
  return (
    <div className="min-h-screen overflow-x-clip bg-[#FAF9F6] text-[#111827]">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Journey />
        <Certifications />
      </main>
      <Footer />
    </div>
  );
}
