import { useEffect, useRef, useState } from "react";
import { journey } from "../data/profile.js";
import Reveal from "./fx/Reveal.jsx";
import SectionHeading from "./fx/SectionHeading.jsx";

const TYPES = {
  all: { label: "all", flag: "" },
  work: { label: "work", flag: "--grep=work", tone: "type-work", name: "Work" },
  lead: { label: "leadership", flag: "--grep=lead", tone: "type-lead", name: "Leadership" },
  edu: { label: "education", flag: "--grep=edu", tone: "type-edu", name: "Education" },
  cert: { label: "certs", flag: "--grep=cert", tone: "type-cert", name: "Certification" },
};

function shortHash(text) {
  let hash = 2166136261;
  for (const char of text) {
    hash ^= char.charCodeAt(0);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(16).padStart(8, "0").slice(0, 7);
}

/* Draws the branch line as the visitor scrolls through the timeline. */
function useScrollProgress() {
  const ref = useRef(null);
  useEffect(() => {
    let frame = 0;
    function update() {
      frame = 0;
      const element = ref.current;
      if (!element) return;
      const rect = element.getBoundingClientRect();
      const progress = (window.innerHeight * 0.65 - rect.top) / rect.height;
      element.style.setProperty("--progress", Math.min(1, Math.max(0, progress)).toFixed(4));
    }
    function onScroll() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);
  return ref;
}

export default function JourneySection() {
  const [filter, setFilter] = useState("all");
  const graphRef = useScrollProgress();
  const commits = journey.filter((item) => filter === "all" || item.type === filter);

  return (
    <section className="section-shell section-spacing" id="journey">
      <SectionHeading eyebrow="02 / JOURNEY" title="My story, as a git log.">
        Work, leadership, education, and certifications, newest commit first.
        Filter the log to follow a single branch.
      </SectionHeading>

      <Reveal className="glass-panel mb-8 flex flex-col gap-4 rounded-2xl p-4 font-mono text-xs sm:flex-row sm:items-center sm:justify-between">
        <p className="text-muted">
          <span className="text-cyan">❯</span> git log --graph {TYPES[filter].flag}
          <span className="terminal-caret" />
        </p>
        <div aria-label="Filter the timeline" className="flex flex-wrap gap-2" role="group">
          {Object.entries(TYPES).map(([key, type]) => (
            <button
              aria-pressed={filter === key}
              className={`filter-chip ${type.tone ?? ""}`}
              key={key}
              onClick={() => setFilter(key)}
              type="button"
            >
              {type.tone && <span aria-hidden="true" className="commit-swatch" />}
              {type.label}
            </button>
          ))}
        </div>
      </Reveal>

      <ol className="git-graph" ref={graphRef}>
        {commits.map((item, index) => {
          const type = TYPES[item.type];
          return (
            <Reveal
              as="li"
              className={`commit ${type.tone}`}
              delay={Math.min(index, 3) * 80}
              key={item.message}
              variant="left"
            >
              <span aria-hidden="true" className="commit-dot">
                <span className="material-symbols-outlined">{item.icon}</span>
              </span>
              <article className="commit-card glass-panel">
                <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px]">
                  <span className="text-amber-300">{shortHash(item.message)}</span>
                  {item.head && <span className="head-badge">HEAD → main</span>}
                  <span className="commit-type">{type.name}</span>
                  <span className="ml-auto text-muted">{item.period}</span>
                </p>
                <p className="commit-message mt-2 font-mono text-sm">{item.message}</p>
                <h3 className="mt-3 font-semibold leading-6 text-slate-100">{item.title}</h3>
                <p className="mt-1 text-[13px] text-muted">{item.org}</p>
                {item.body && (
                  <ul className="mt-3 space-y-1.5 text-[13px] leading-6 text-muted">
                    {item.body.map((line) => (
                      <li className="flex gap-2" key={line}>
                        <span aria-hidden="true" className="text-emerald-300">+</span>
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {item.id && (
                  <p className="mt-3 break-all border-t border-line/70 pt-3 font-mono text-[11px] text-cyan/90">
                    ID: {item.id}
                  </p>
                )}
              </article>
            </Reveal>
          );
        })}
      </ol>
    </section>
  );
}
