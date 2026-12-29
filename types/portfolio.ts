export type SocialIconName = "linkedin" | "artstation" | "instagram" | "youtube" | "x";

export type SocialLink = {
  label: string;
  platform: string;
  href: string;
  icon: SocialIconName;
};

export type ExperienceItem = {
  role: string;
  company: string;
  period: string;
  description: string;
};

export type ProjectCategory = "JOGOS PUBLICADOS" | "VFX" | "PROJETOS PESSOAIS";

export type ProjectMedia = {
  id: string;
  label: string;
  src?: string;
  alt?: string;
  asset?: {
    description: string;
    storeUrl: string;
  };
};

export type ProjectCardImage = {
  src: string;
  alt: string;
  fit?: "cover" | "contain";
};

export type ProjectLink = {
  label: string;
  href: string;
  platform: string;
};

export type Project = {
  slug: string;
  title: string;
  category: ProjectCategory;
  shortDescription: string;
  description: string;
  externalLinks?: ProjectLink[];
  tools: string[];
  palette: [string, string];
  cardImage?: ProjectCardImage;
  media: ProjectMedia[];
  features: string[];
  responsibilities: string[];
};

export type FocusArea = {
  title: string;
  description: string;
};
