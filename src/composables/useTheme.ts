import { computed, ref } from "vue";

const STORAGE_KEY = "brs-theme";
const theme = ref<"light" | "dark">("light");

const applyTheme = (nextTheme: "light" | "dark") => {
  if (typeof document === "undefined") {
    return;
  }

  const root = document.documentElement;
  root.classList.toggle("dark", nextTheme === "dark");
};

const getSystemPreference = (): "light" | "dark" => {
  if (typeof window === "undefined") {
    return "light";
  }

  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
};

export const useTheme = () => {
  const initTheme = () => {
    if (typeof window === "undefined") {
      return;
    }

    const savedTheme = window.localStorage.getItem(STORAGE_KEY) as
      | "light"
      | "dark"
      | null;
    const nextTheme = savedTheme ?? getSystemPreference();

    theme.value = nextTheme;
    applyTheme(nextTheme);
  };

  const setTheme = (nextTheme: "light" | "dark") => {
    theme.value = nextTheme;
    applyTheme(nextTheme);

    if (typeof window !== "undefined") {
      window.localStorage.setItem(STORAGE_KEY, nextTheme);
    }
  };

  const toggleTheme = () => {
    setTheme(theme.value === "dark" ? "light" : "dark");
  };

  return {
    initTheme,
    isDark: computed(() => theme.value === "dark"),
    theme,
    toggleTheme,
  };
};
