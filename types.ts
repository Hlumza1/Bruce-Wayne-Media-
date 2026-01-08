
export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  content: string;
  avatar: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface AIStrategyResult {
  niche: string;
  pillars: string[];
  growthProjection: string;
  actionSteps: string[];
}
