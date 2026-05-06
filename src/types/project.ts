export interface ProjectLink {
  label: string;
  url: string;
  type: "repo" | "live" | "docs" | "dashboard" | "subrepo";
}

export interface ProjectThumbnail {
  src: string;
  alt: string;
}

export interface Project {
  id: string;
  number: string;
  title: string;
  category: string;
  status: string;
  claim: string;
  description: string;
  howItWorks: string[];
  forWhom: string[];
  capabilities: string[];
  aiLayer?: string[];
  links: ProjectLink[];
  tags: string[];
  thumbnail: ProjectThumbnail;
}
