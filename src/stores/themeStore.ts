import { defineStore } from "pinia";

interface ThemeState {
  isDarkMode: boolean;
}

export const useThemeStore = defineStore("theme", {
  state: (): ThemeState => ({
    isDarkMode:
      localStorage.getItem("theme") === "dark" ||
      (!localStorage.getItem("theme") &&
        window.matchMedia("(prefers-color-scheme: dark)").matches),
  }),
  actions: {
    toggleTheme() {
      this.isDarkMode = !this.isDarkMode;
      localStorage.setItem("theme", this.isDarkMode ? "dark" : "light");
      document.documentElement.classList.toggle("dark", this.isDarkMode);
    },
    initTheme() {
      document.documentElement.classList.toggle("dark", this.isDarkMode);
    },
  },
});
