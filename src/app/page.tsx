import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Education from "@/components/Education";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import TechStack from "@/components/TechStack";
import Certifications from "@/components/Certifications";
import Achievements from "@/components/Achievements";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-white dark:bg-[#0B192C] overflow-x-hidden transition-colors duration-300 antialiased selection:bg-cyan-500/30">
      <Navbar />
      <Hero />
      <About />
      <Education />
      <Experience />
      <Projects />
      <TechStack />
      <Certifications />
      <Achievements />
      <Contact />
      <Footer />
    </main>
  );
}
