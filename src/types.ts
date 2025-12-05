export type SectionType = 'hero' | 'gallery' | 'details' | 'cta' | 'custom-text';

export interface Section {
  id: string;
  type: SectionType;
  order: number;
  content: Record<string, any>;
}

export interface User {
  id: string;
  email: string;
  name: string;
}

export interface Invitation {
  id: string;
  title: string;
  slug: string;
  userId: string;
  sections: Section[];
  createdAt: string;
  updatedAt: string;
}
