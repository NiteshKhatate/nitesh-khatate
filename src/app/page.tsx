import { PageShell } from "@/components/layout/PageShell";
import { ContactSection } from "@/components/sections/ContactSection";
import { EducationSection } from "@/components/sections/EducationSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { HomeSection } from "@/components/sections/HomeSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { SummarySection } from "@/components/sections/SummarySection";
import { getResumeData } from "@/lib/resume";

export default function Home() {
  const resume = getResumeData();

  return (
    <PageShell name={resume.personal.name}>
      <HomeSection personal={resume.personal} summary={resume.summary} />
      <SummarySection data={resume.summary} />
      <ExperienceSection data={resume.experience} />
      <ProjectsSection data={resume.projects} />
      <SkillsSection data={resume.skills} />
      <EducationSection data={resume.education} />
      <ContactSection data={resume.personal} />
    </PageShell>
  );
}
