export interface PublicContactSettings {
  showEmail: boolean;
  showPhone: boolean;
  showLocation: boolean;
  showLinkedIn: boolean;
}

export interface PersonalInfo {
  name: string;
  professionalTitle: string;
  location: string;
  email: string;
  phone: string;
  linkedin: string;
  publicContact: PublicContactSettings;
  residentialAddress?: { value: string; showPublicly: boolean };
}

export interface ResumeSummary {
  description: string;
  coreCompetencies: string[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  location: string;
  startDate: string;
  endDate: string;
  highlights: string[];
}

export interface Project {
  id: string;
  name: string;
  description: string;
  highlights: string[];
  technologies: string[];
}

export interface SkillGroup { category: string; items: string[]; }

export interface EducationItem {
  id: string;
  institution: string;
  qualification: string;
  location: string;
  startYear: string;
  endYear: string;
}

export interface ResumeData {
  personal: PersonalInfo;
  summary: ResumeSummary;
  experience: ExperienceItem[];
  projects: Project[];
  skills: SkillGroup[];
  education: EducationItem[];
}
