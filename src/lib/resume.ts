import resumeJson from "../../resume.json";
import type { ResumeData } from "@/types/resume";

const resumeData = resumeJson satisfies ResumeData;

export function getResumeData(): ResumeData {
  return resumeData;
}
