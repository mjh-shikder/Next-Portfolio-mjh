import fs from "node:fs";
import path from "node:path";
import Hero from "@/components/Hero";
import ExperienceJourney from "@/components/ExperienceJourney";
import Skills from "@/components/Skills";
import FeaturedProjects from "@/components/FeaturedProjects";
import EducationSection from "@/components/EducationSection";
import ContactSection from "@/components/ContactSection";

export default function Home() {
  const hasResume = fs.existsSync(
    path.join(process.cwd(), "public", "resume.pdf")
  );

  return (
    <>
      <Hero hasResume={hasResume} />
      <Skills />
      <FeaturedProjects />
      <ExperienceJourney />
      <EducationSection />
      <ContactSection />
    </>
  );
}
