import { create } from 'zustand';
import type { Section } from '../types';

interface BuilderState {
  sections: Section[];
  setSections: (sections: Section[]) => void;
  addSection: (section: Section) => void;
  updateSection: (id: string, content: Record<string, any>) => void;
  removeSection: (id: string) => void;
  reorderSections: (sections: Section[]) => void;
}

export const useBuilderStore = create<BuilderState>((set) => ({
  sections: [],
  setSections: (sections) => set({ sections }),
  addSection: (section) => set((state) => ({ sections: [...state.sections, section] })),
  updateSection: (id, content) =>
    set((state) => ({
      sections: state.sections.map((s) => (s.id === id ? { ...s, content } : s)),
    })),
  removeSection: (id) => set((state) => ({ sections: state.sections.filter((s) => s.id !== id) })),
  reorderSections: (sections) => set({ sections }),
}));
