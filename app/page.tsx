import About from "@/components/About";
import Contacts from "@/components/Contacts";
import Education from "@/components/Education";
import Experience from "@/components/Experience";
import FeaturedWork from "@/components/FeaturedWork";
import Intro from "@/components/intro";
import Projects from "@/components/Projects";
import Publications from "@/components/Publications";
import ResearchDirections from "@/components/ResearchDirections";
import Skills from "@/components/Skills";
import { homeJsonLd } from "@/lib/jsonLd";

export default function Home() {
  return (
    <main className="flex flex-col items-center px-4">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd) }} />
      <Intro />
      <FeaturedWork />
      <ResearchDirections />
      <Publications />
      <Projects />
      <Experience />
      <Education />
      <Skills />
      <About />
      <Contacts />
    </main>
  );
}
