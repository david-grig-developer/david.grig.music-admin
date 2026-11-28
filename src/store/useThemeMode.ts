import { create } from "zustand";
export type Theme = "dark" | "light";
export interface IThemeStore {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}
const useThemeStore = create<IThemeStore>((set) => ({
  theme: "dark",
  setTheme: (theme) => set({ theme }),
}));
export default useThemeStore;
