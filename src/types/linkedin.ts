export interface Experience {
  title: string;
  company: string;
  duration: string;
}

export interface Education {
  school: string;
  degree: string;
  years: string;
}

export interface LinkedInProfile {
  name: string;
  headline: string;
  about: string;
  experience: Experience[];
  education: Education[];
  skills: string[];
  certifications: string[];
  repositories: number;
  githubYears: number;
}

export interface RoastHighlight {
  title: string;
  description: string;
}

export interface ProfileRoast {
  name: string;
  profilePicture: string;
  introduction: string;
  highlights: RoastHighlight[];
  conclusion: string;
}