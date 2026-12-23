import { useEffect, useRef, useState } from "react";
import { useApp } from "../context/AppContext.jsx";

const links = [
  ["About", "#about"],
  ["Journey", "#journey"],
  ["Projects", "#projects"],
  ["Skills", "#skills"],
  ["Contact", "#contact"],
];

const isMac = typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform);

function useActiveSection() {
  const [active, setActive] = useState("");
  useEffect(() => {
    const sections = ["#home", ...links.map(([, href]) => href)]
      .map((href) => document.querySelector(href))
      .filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id === "home" ? "" : `#${entry.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);
  return active;
}

function useScrollProgressBar() {
  const ref = useRef(null);
  useEffect(() => {
    let frame = 0;
    function update() {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      ref.current?.style.setProperty("--scroll", max > 0 ? String(window.scrollY / max) : "0");
    }
    function onScroll() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);
  return ref;
}

export default function Navbar({ onHireClick }) {
  const { openPalette } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);
  const active = useActiveSection();
  const progressRef = useScrollProgressBar();

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-ink/75 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 sm:px-8">
        <a
          aria-label="Juliet portfolio home"
          className="logo flex items-center gap-2 font-mono text-sm font-semibold tracking-wide text-cyan"
          href="#home"
          onClick={closeMenu}
        >
          <span aria-hidden="true" className="material-symbols-outlined">terminal</span>
          juliet<span className="text-muted">::</span>dev
        </a>
        <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
          {links.map(([label, href]) => (
            <a
              aria-current={active === href ? "true" : undefined}
              className="nav-link"
              href={href}
              key={label}
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <button
            aria-label="Open command menu"
            className="kbd-button hidden sm:inline-flex"
            onClick={openPalette}
            type="button"
          >
            <span aria-hidden="true" className="material-symbols-outlined text-base">search</span>
            <kbd>{isMac ? "⌘" : "Ctrl"} K</kbd>
          </button>
          <span className="hidden lg:inline-flex">
            <button className="button button-small" onClick={onHireClick} type="button">
              Let&apos;s connect <span aria-hidden="true">↗</span>
            </button>
          </span>
          <button
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="rounded-lg border border-line p-2 text-slate-200 lg:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            type="button"
          >
            <span aria-hidden="true" className="material-symbols-outlined">
              {menuOpen ? "close" : "menu"}
            </span>
          </button>
        </div>
      </div>
      <div aria-hidden="true" className="scroll-progress" ref={progressRef} />
      {menuOpen && (
        <nav aria-label="Mobile navigation" className="mobile-menu border-t border-line/70 bg-ink px-5 py-4 lg:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {links.map(([label, href]) => (
              <a
                className="rounded-lg px-3 py-2.5 text-sm text-muted hover:bg-panel hover:text-cyan"
                href={href}
                key={label}
                onClick={closeMenu}
              >
                {label}
              </a>
            ))}
            <button
              className="button mt-2"
              onClick={() => {
                closeMenu();
                onHireClick();
              }}
              type="button"
            >
              Let&apos;s connect <span aria-hidden="true">↗</span>
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
