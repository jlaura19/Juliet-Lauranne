import { useEffect, useMemo, useRef, useState } from "react";
import { GITHUB_USERNAME } from "../data/profile.js";
import { scrollToSection, useApp } from "../context/AppContext.jsx";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion.js";

export default function CommandPalette({ open, onClose }) {
  const { openHire, toggleHacker, hacker } = useApp();
  const reduced = usePrefersReducedMotion();
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const inputRef = useRef(null);
  const listRef = useRef(null);

  const items = useMemo(
    () => [
      { group: "Go to", label: "Home", icon: "home", run: () => scrollToSection("#home", reduced) },
      { group: "Go to", label: "About", icon: "person", run: () => scrollToSection("#about", reduced) },
      { group: "Go to", label: "Journey (git log)", icon: "commit", run: () => scrollToSection("#journey", reduced) },
      { group: "Go to", label: "Projects", icon: "deployed_code", run: () => scrollToSection("#projects", reduced) },
      { group: "Go to", label: "Skills constellation", icon: "hub", run: () => scrollToSection("#skills", reduced) },
      { group: "Go to", label: "Contact", icon: "mail", run: () => scrollToSection("#contact", reduced) },
      { group: "Actions", label: "Start a conversation", icon: "handshake", run: openHire },
      {
        group: "Actions",
        label: "Use the terminal",
        icon: "terminal",
        run: () => {
          scrollToSection("#home", reduced);
          setTimeout(() => document.getElementById("terminal-input")?.focus({ preventScroll: true }), 400);
        },
      },
      {
        group: "Actions",
        label: "Open GitHub profile",
        icon: "open_in_new",
        run: () => window.open(`https://github.com/${GITHUB_USERNAME}`, "_blank", "noopener,noreferrer"),
      },
      { group: "Actions", label: hacker ? "Turn off hacker mode" : "Turn on hacker mode", icon: "bug_report", run: toggleHacker },
    ],
    [hacker, openHire, reduced, toggleHacker],
  );

  const filtered = items.filter((item) => item.label.toLowerCase().includes(query.trim().toLowerCase()));

  useEffect(() => {
    if (!open) return undefined;
    setQuery("");
    setIndex(0);
    const previous = document.activeElement;
    inputRef.current?.focus();
    document.body.classList.add("dialog-open");
    return () => {
      document.body.classList.remove("dialog-open");
      previous?.focus?.({ preventScroll: true });
    };
  }, [open]);

  useEffect(() => {
    listRef.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: "nearest" });
  }, [index]);

  if (!open) return null;

  function choose(item) {
    onClose();
    setTimeout(item.run, 60);
  }

  function onKeyDown(event) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setIndex((value) => (value + 1) % Math.max(filtered.length, 1));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setIndex((value) => (value - 1 + filtered.length) % Math.max(filtered.length, 1));
    } else if (event.key === "Enter" && filtered[index]) {
      event.preventDefault();
      choose(filtered[index]);
    } else if (event.key === "Escape") {
      onClose();
    }
  }

  let lastGroup = "";

  return (
    <div
      className="dialog-backdrop palette-backdrop"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div aria-label="Command menu" aria-modal="true" className="palette glass-panel" role="dialog">
        <div className="flex items-center gap-3 border-b border-line/70 px-4">
          <span aria-hidden="true" className="material-symbols-outlined text-cyan">search</span>
          <input
            aria-activedescendant={filtered[index] ? `palette-item-${index}` : undefined}
            aria-controls="palette-list"
            aria-label="Search commands"
            className="h-14 min-w-0 flex-1 bg-transparent text-sm text-slate-100 outline-none placeholder:text-slate-500"
            onChange={(event) => {
              setQuery(event.target.value);
              setIndex(0);
            }}
            onKeyDown={onKeyDown}
            placeholder="Where to? Type a section or action…"
            ref={inputRef}
            role="combobox"
            aria-expanded="true"
            value={query}
          />
          <kbd className="palette-kbd">esc</kbd>
        </div>
        <ul className="max-h-80 overflow-y-auto p-2" id="palette-list" ref={listRef} role="listbox">
          {filtered.length === 0 && <li className="px-3 py-6 text-center text-sm text-muted">No matches.</li>}
          {filtered.map((item, itemIndex) => {
            const header = item.group !== lastGroup ? item.group : null;
            lastGroup = item.group;
            return (
              <li key={item.label} role="presentation">
                {header && <p className="px-3 pb-1 pt-3 font-mono text-[10px] uppercase tracking-widest text-muted">{header}</p>}
                <button
                  aria-selected={itemIndex === index}
                  className="palette-item"
                  id={`palette-item-${itemIndex}`}
                  onClick={() => choose(item)}
                  onMouseMove={() => setIndex(itemIndex)}
                  role="option"
                  tabIndex={-1}
                  type="button"
                >
                  <span aria-hidden="true" className="material-symbols-outlined">{item.icon}</span>
                  {item.label}
                  <span aria-hidden="true" className="ml-auto text-xs text-muted">↵</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
