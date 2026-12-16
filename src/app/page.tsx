import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Credentials from "@/components/Credentials";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import MouseGlow from "@/components/ui/MouseGlow";
import SectionMorphDivider from "@/components/ui/SectionMorphDivider";

export default function Home() {
  return (
    <main className="relative overflow-hidden bg-[#F8FAFC]">
      <MouseGlow />

      {/* Soft daylight ambient gradient washes */}
      <div className="fixed top-1/4 -left-48 w-96 h-96 bg-sky-300/25 rounded-full blur-[120px] pointer-events-none morph-blob -z-20" />
      <div className="fixed top-2/3 -right-48 w-96 h-96 bg-indigo-300/25 rounded-full blur-[130px] pointer-events-none morph-blob -z-20" />
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] bg-emerald-200/25 rounded-full blur-[140px] pointer-events-none morph-blob -z-20" />

      <Hero />

      <SectionMorphDivider variant="a" />
      <About />

      <SectionMorphDivider variant="b" />
      <Projects />

      <SectionMorphDivider variant="c" />
      <Skills />

      <SectionMorphDivider variant="d" />
      <Experience />

      <SectionMorphDivider variant="e" />
      <Credentials />

      <SectionMorphDivider variant="a" />
      <Contact />

      <Footer />
    </main>
  );
}
