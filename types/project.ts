export type ProjectType = "application" | "website" | "telegrambot" | "aimodel";

export interface Project {
  _id?: string;
  name: string;
  shortDiscription: string;
  longDiscription: string;
  projectType: ProjectType[]; 
  tags: string[];
  githubUrl?: string;
  experienceUrl?: string;
  photos: string[]; 
  createdAt?: string;
  updatedAt?: string;
}
