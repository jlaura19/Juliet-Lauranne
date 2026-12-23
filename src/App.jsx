import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import AboutSection from "./components/AboutSection.jsx";
import CommandPalette from "./components/CommandPalette.jsx";
import ContactSection from "./components/ContactSection.jsx";
import ParticleField from "./components/fx/ParticleField.jsx";
import Hero from "./components/Hero.jsx";
import HireModal from "./components/HireModal.jsx";
import JourneySection from "./components/JourneySection.jsx";
import Navbar from "./components/Navbar.jsx";
import ProjectsSection from "./components/ProjectsSection.jsx";
import SkillsSection from "./components/SkillsSection.jsx";
import { AppContext } from "./context/AppContext.jsx";
import { usePrefersReducedMotion } from "./hooks/usePrefersReducedMotion.js";

const KONAMI = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];

/* Buttons lean gently toward the pointer. */
function useMagneticButtons(disabled) {
  useEffect(() => {
    if (disabled || window.matchMedia("(hover: none)").matches) return undefined;
    let current = null;
    function release() {
      if (current) current.style.translate = "";
      current = null;
    }
    function onPointerMove(event) {
      const target = event.target.closest?.(".button, [data-magnetic]");
      if (current && current !== target) release();
      if (!target) return;
      current = target;
      const rect = target.getBoundingClientRect();
      const x = (event.clientX - rect.left - rect.width / 2) * 0.22;
      const y = (event.clientY - rect.top - rect.height / 2) * 0.32;
      target.style.translate = `${x.toFixed(1)}px ${y.toFixed(1)}px`;
    }
    window.addEventListener("pointermove", onPointerMove);
    document.addEventListener("pointerleave", release);
    return () => {
      release();
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", release);
    };
  }, [disabled]);
}

export default function App() {
  const reduced = usePrefersReducedMotion();
  const [hireModalOpen, setHireModalOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [hacker, setHacker] = useState(false);
  const [toast, setToast] = useState(null);

  useMagneticButtons(reduced);

  // Sections render after the browser's own hash jump, so honour #links here.
  useEffect(() => {
    if (window.location.hash.length > 1) {
      requestAnimationFrame(() => document.querySelector(window.location.hash)?.scrollIntoView());
    }
  }, []);

  const notify = useCallback((message) => setToast({ message, id: Date.now() }), []);
  const openHire = useCallback(() => setHireModalOpen(true), []);
  const openPalette = useCallback(() => setPaletteOpen(true), []);
  const toggleHacker = useCallback(() => setHacker((value) => !value), []);

  const firstRender = useRef(true);
  useEffect(() => {
    document.documentElement.classList.toggle("hacker", hacker);
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    notify(hacker ? "Hacker mode on · press the code again to switch back" : "Hacker mode off");
  }, [hacker, notify]);

  useEffect(() => {
    if (!toast) return undefined;
    const id = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(id);
  }, [toast]);

  useEffect(() => {
    let progress = 0;
    function onKeyDown(event) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPaletteOpen((open) => !open);
        return;
      }
      if (event.target.closest?.("input, textarea, select")) return;
      const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
      progress = key === KONAMI[progress] ? progress + 1 : key === KONAMI[0] ? 1 : 0;
      if (progress === KONAMI.length) {
        progress = 0;
        toggleHacker();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [toggleHacker]);

  const context = useMemo(
    () => ({ openHire, openPalette, toggleHacker, hacker, notify }),
    [openHire, openPalette, toggleHacker, hacker, notify],
  );

  return (
    <AppContext.Provider value={context}>
      <div aria-hidden="true" className="ambient-background">
        <div className="ambient-orb ambient-orb-cyan" />
        <div className="ambient-orb ambient-orb-violet" />
        <ParticleField />
      </div>
      <Navbar onHireClick={openHire} />
      <main>
        <Hero onHireClick={openHire} />
        <AboutSection />
        <JourneySection />
        <ProjectsSection />
        <SkillsSection />
        <ContactSection />
      </main>
      <footer className="border-t border-line/70 px-5 py-8 text-center text-sm text-muted">
        <p>
          <span className="font-mono text-cyan">juliet::dev</span>
          <span className="mx-2">·</span>
          Built with curiosity in Nairobi, Kenya
        </p>
        <p className="mt-3 font-mono text-[11px] text-slate-500">
          psst: press <kbd className="footer-kbd">Ctrl K</kbd> to jump anywhere, or try{" "}
          <span className="text-slate-400">↑ ↑ ↓ ↓ ← → ← → B A</span>
        </p>
      </footer>
      <HireModal open={hireModalOpen} onClose={() => setHireModalOpen(false)} />
      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
      {toast && (
        <div className="toast" key={toast.id} role="status">
          <span aria-hidden="true" className="material-symbols-outlined text-cyan">bolt</span>
          {toast.message}
        </div>
      )}
    </AppContext.Provider>
  );
}
