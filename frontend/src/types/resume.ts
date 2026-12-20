
export interface PersonalInfo {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  github: string;
  portfolio: string;
  summary: string;
  profileImage: string;
}

export interface Education {
  college: string;
  degree: string;
  field: string;
  startYear: string;
  endYear: string;
  cgpa: string;
}

export interface Experience {
  company: string;
  role: string;
  startDate: string;
  endDate: string;
  description: string;
}

export interface Project {
  title: string;
  technologies: string;
  description: string;
  github: string;
}

export interface Skill {
  name: string;
}

export interface Certification {
  title: string;
  issuer: string;
  year: string;
}

export interface Language {
  name: string;
}

export interface Achievement {
  title: string;
}

export interface ResumeData {
  personalInfo: PersonalInfo;
  education: Education[];
  experience: Experience[];
  projects: Project[];
  skills: Skill[];
  certifications: Certification[];
  achievements: Achievement[];
  languages: Language[];
  selectedTemplate: string;
}
