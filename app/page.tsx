import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Projects } from "@/components/Projects";
import { Learning } from "@/components/Learning";
import { Timezone } from "@/components/Timezone";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { ScrollButton } from "@/components/ScrollButton";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Learning />
        <Timezone />
        <Contact />
      </main>
      <Footer />
      <ScrollButton />
    </>
  );
}
