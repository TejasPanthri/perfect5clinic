export interface Treatment {
  id: string;
  name: string;
  category: 'skin' | 'hair' | 'aesthetic';
  description: string;
  benefits: string[];
  duration: string;
  iconName: string;
}

export interface Feature {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface InteractiveFilter {
  id: string;
  label: string;
  description: string;
}
