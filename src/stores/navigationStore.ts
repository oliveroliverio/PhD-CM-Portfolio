import { create } from 'zustand';

interface NavigationState {
  activeSection: string;
  setActiveSection: (section: string) => void;
  scrollProgress: number;
  setScrollProgress: (progress: number) => void;
}

export const useNavigationStore = create<NavigationState>((set) => ({
  activeSection: 'home',
  setActiveSection: (section) => set({ activeSection: section }),
  scrollProgress: 0,
  setScrollProgress: (progress) => set({ scrollProgress: progress }),
}));
