import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Experience } from "@/components/sections/Experience";
import { Work } from "@/components/sections/Work";
import { Education } from "@/components/sections/Education";
import { Skills } from "@/components/sections/Skills";
import { Highlights } from "@/components/sections/Highlights";
import { Awards } from "@/components/sections/Awards";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function Home() {
  return (
    <div className="relative min-h-screen w-full bg-background overflow-x-hidden selection:bg-primary/30">
      <div className="fixed inset-0 z-0 bg-noise pointer-events-none"></div>
      
      {/* Ambient glowing blobs */}
      <div className="fixed top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-primary/10 blur-[120px] pointer-events-none z-0"></div>
      <div className="fixed bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-accent/10 blur-[120px] pointer-events-none z-0"></div>

      <div className="relative z-10 flex flex-col">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Experience />
          <Work />
          <Education />
          <Highlights />
          <Skills />
          <Awards />
        </main>
        <Footer />
      </div>
    </div>
  );
}
