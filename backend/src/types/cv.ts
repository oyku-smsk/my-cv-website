import { z } from 'zod';

export const AboutInfoSchema = z.object({
  fullName: z.string(),
  headline: z.string(),
  tagline: z.string(),
  bio: z.array(z.string()),
  location: z.string(),
  availability: z.string(),
  resumeUrl: z.string(),
});

export const ExperienceItemSchema = z.object({
  id: z.string(),
  role: z.string(),
  company: z.string(),
  location: z.string(),
  period: z.string(),
  summary: z.string(),
  highlights: z.array(z.string()),
  technologies: z.array(z.string()),
});

export const ProjectItemSchema = z.object({
  id: z.string(),
  title: z.string(),
  period: z.string(),
  description: z.string(),
  highlights: z.array(z.string()),
  techStack: z.array(z.string()),
  liveUrl: z.string(),
  repoUrl: z.string(),
});

export const SkillCategorySchema = z.object({
  category: z.string(),
  items: z.array(z.string()),
});

export const EducationItemSchema = z.object({
  id: z.string(),
  degree: z.string(),
  institution: z.string(),
  location: z.string(),
  period: z.string(),
  details: z.array(z.string()),
});

export const ContactInfoSchema = z.object({
  email: z.string(),
  phone: z.string(),
  location: z.string(),
  linkedin: z.string(),
  github: z.string(),
  website: z.string(),
});

export const ChatbotConfigSchema = z.object({
  assistantName: z.string(),
  welcomeMessage: z.string(),
  suggestedQuestions: z.array(z.string()),
});

export const CvDataSchema = z.object({
  about: AboutInfoSchema,
  experience: z.array(ExperienceItemSchema),
  projects: z.array(ProjectItemSchema),
  skills: z.array(SkillCategorySchema),
  education: z.array(EducationItemSchema),
  contact: ContactInfoSchema,
  chatbot: ChatbotConfigSchema,
});

export type CvData = z.infer<typeof CvDataSchema>;
