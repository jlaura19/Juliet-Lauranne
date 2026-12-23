import { createContext, useContext } from "react";

export const AppContext = createContext({
  openHire: () => {},
  openPalette: () => {},
  toggleHacker: () => {},
  hacker: false,
  notify: () => {},
});

export function useApp() {
  return useContext(AppContext);
}

export function scrollToSection(hash, reduced) {
  const target = document.querySelector(hash);
  if (!target) return;
  target.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  history.replaceState(null, "", hash);
}
