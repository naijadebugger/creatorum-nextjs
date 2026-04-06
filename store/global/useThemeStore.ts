import { create } from "zustand";

interface ThemeState {
    theme: 'light' | 'dark';
}

interface ThemeAction {
    // toggleTheme: (currTheme: ThemeState) =>  void;
    toggleTheme: () =>  void;
}

export const useThemeStore = create<ThemeState & ThemeAction>((set) => ({
    theme: 'light',

    // toggleTheme: ((state) => set({ theme: state.theme === 'light' ? 'dark' : 'light' })),
    // toggleTheme: ((currTheme) => set({ theme: theme === 'light' ? 'dark' : 'light' })),
    toggleTheme: (() => set((state) => ({ theme: state.theme === 'light' ? 'dark' : 'light' }))),
    
}))