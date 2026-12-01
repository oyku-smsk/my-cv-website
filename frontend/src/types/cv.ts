export interface AboutInfo {
  fullName: string;
  headline: string;
  tagline: string;
  bio: string[];
  location: string;
  availability: string;
  resumeUrl: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  summary: string;
  highlights: string[];
  technologies: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  period: string;
  description: string;
  highlights: string[];
  techStack: string[];
  liveUrl: string;
  repoUrl: string;
}

export interface SkillCategory {
  category: string;
  items: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  details: string[];
}

export interface ContactInfo {
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  github: string;
  website: string;
}

export interface ChatbotConfig {
  assistantName: string;
  welcomeMessage: string;
  suggestedQuestions: string[];
}

export interface CvData {
  about: AboutInfo;
  experience: ExperienceItem[];
  projects: ProjectItem[];
  skills: SkillCategory[];
  education: EducationItem[];
  contact: ContactInfo;
  chatbot: ChatbotConfig;
}
