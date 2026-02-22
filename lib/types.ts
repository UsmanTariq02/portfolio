export type SocialLink = {
  label: string;
  href: string;
};

export type Service = {
  title: string;
  description: string;
  icon: string;
};

export type Project = {
  title: string;
  description: string;
  tech: string[];
  category: string;
  role: string;
  metrics: string;
  highlights: string[];
  links?: {
    github?: string;
    live?: string;
  };
  image: string;
};

export type ExperienceItem = {
  company: string;
  role: string;
  start: string;
  end: string;
  bullets: string[];
};

export type SkillItem = {
  name: string;
  level?: number;
};

export type SkillCategory = {
  title: string;
  items: SkillItem[];
};

export type Testimonial = {
  name: string;
  role: string;
  quote: string;
};

export type PortfolioData = {
  profile: {
    name: string;
    title: string;
    summary: string;
    location: string;
    email: string;
    socials: SocialLink[];
  };
  stats: Array<{ label: string; value: string }>;
  services: Service[];
  projects: Project[];
  experience: ExperienceItem[];
  skills: SkillCategory[];
  testimonials: Testimonial[];
};
