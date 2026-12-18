import Navbar from "@/components/Navbar";
import Hero, { ContactBar } from "@/components/Hero";
import Stats from "@/components/Stats";
import Marquee from "@/components/Marquee";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Work from "@/components/Work";
import Strengths from "@/components/Strengths";
import Team from "@/components/Team";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Stats />
        <ContactBar />
        <About />
        <Marquee />
        <Skills />
        <Work />
        <Strengths />
        <Team />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
