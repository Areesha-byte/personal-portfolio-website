export interface NavItem {
  label: string;
  href: string;
}

export interface Skill {
  name: string;
  category: 'Frontend' | 'Backend' | 'Tools';
  percentage: number;
  iconName: string; // we'll use a helper to render the lucide icon
}

export interface Service {
  title: string;
  description: string;
  iconName: string; // helper to render lucide icon
  tags: string[];
}
