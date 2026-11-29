import Hero from "@/components/home/Hero";
import Practice from "@/components/home/Practice";
import ResearchIndex from "@/components/home/ResearchIndex";
import Engineering from "@/components/home/Engineering";
import About from "@/components/home/About";
import { Education, Publications } from "@/components/home/Credentials";
import Contact from "@/components/home/Contact";

export default function Home() {
  return (
    <div className="page-enter">
      <Hero />
      <Practice />
      <ResearchIndex />
      <Engineering />
      <About />
      <Education />
      <Publications />
      <Contact />
    </div>
  );
}
