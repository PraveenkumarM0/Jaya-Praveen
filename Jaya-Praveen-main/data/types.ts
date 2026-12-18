export interface Project {
  id: string;
  index: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
  youtubeId: string;
  vertical?: boolean;
  featured?: boolean;
}

export interface SkillItem {
  name: string;
  icon: string;
}

export interface StrengthItem {
  title: string;
  icon: string;
}
