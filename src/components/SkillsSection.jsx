import { useMemo, useState } from "react";
import { skillGroups } from "../data/profile.js";
import { useGithubRepos } from "../hooks/useGithubRepos.js";
import { useInView } from "../hooks/useInView.js";
import { reposForSkill } from "../lib/github.js";
import Reveal from "./fx/Reveal.jsx";
import SectionHeading from "./fx/SectionHeading.jsx";

const WIDTH = 1200;
const HEIGHT = 720;
const CENTER = { x: 600, y: 360 };

// Where each group's hub sits, and how far its skills orbit from it.
const HUBS = [
  { x: 250, y: 170, radius: 100, start: -54 },
  { x: 950, y: 170, radius: 100, start: -45 },
  { x: 950, y: 555, radius: 100, start: -45 },
  { x: 250, y: 555, radius: 100, start: -45 },
  { x: CENTER.x, y: CENTER.y, radius: 125, start: -90 },
];

function buildLayout() {
  const hubs = skillGroups.map((group, groupIndex) => {
    const hub = HUBS[groupIndex];
    const nodes = group.skills.map((skill, index) => {
      const angle = ((hub.start + (index * 360) / group.skills.length) * Math.PI) / 180;
      const x = hub.x + Math.cos(angle) * hub.radius;
      const y = hub.y + Math.sin(angle) * hub.radius;
      const cos = Math.cos(angle);
      const anchor = cos > 0.25 ? "start" : cos < -0.25 ? "end" : "middle";
      const labelX = anchor === "start" ? x + 12 : anchor === "end" ? x - 12 : x;
      const labelY = anchor === "middle" ? y + (Math.sin(angle) < 0 ? -14 : 22) : y + 4;
      return { skill, x, y, anchor, labelX, labelY };
    });
    return { ...group, ...hub, index: groupIndex, nodes };
  });
  const ring = [
    [0, 1], [1, 2], [2, 3], [3, 0],
    [0, 4], [1, 4], [2, 4], [3, 4],
  ];
  return { hubs, ring };
}

const layout = buildLayout();

export default function SkillsSection() {
  const { repos, status } = useGithubRepos();
  const [ref, inView] = useInView({ threshold: 0.25 });
  const [active, setActive] = useState(null); // { group, skill? }

  const matches = useMemo(
    () => (active?.skill && status === "ready" ? reposForSkill(repos, active.skill) : []),
    [active, repos, status],
  );

  const isLit = (groupIndex, skill) =>
    !active || (active.group === groupIndex && (!active.skill || !skill || active.skill === skill));

  const activeGroup = active ? skillGroups[active.group] : null;

  return (
    <section className="section-shell section-spacing" id="skills">
      <SectionHeading eyebrow="04 / SKILLS" title="A constellation, still expanding.">
        The tools I use today and the areas I&apos;m growing into. Hover or focus
        any star to see where it shows up in my public GitHub work.
      </SectionHeading>

      <div className={`constellation glass-panel hidden rounded-3xl md:block ${inView ? "is-visible" : ""}`} ref={ref}>
        <svg
          aria-label="Skills constellation"
          className="block h-auto w-full"
          onMouseLeave={() => setActive(null)}
          role="group"
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        >
          <defs>
            <radialGradient id="hub-glow">
              <stop offset="0%" stopColor="rgb(var(--cyan))" stopOpacity="0.45" />
              <stop offset="100%" stopColor="rgb(var(--cyan))" stopOpacity="0" />
            </radialGradient>
          </defs>

          {layout.ring.map(([from, to], index) => {
            const a = layout.hubs[from];
            const b = layout.hubs[to];
            return (
              <line
                className={`c-link c-link-hub ${active && active.group !== from && active.group !== to ? "is-dim" : ""}`}
                key={`${from}-${to}`}
                pathLength="1"
                style={{ transitionDelay: `${index * 60}ms` }}
                x1={a.x}
                x2={b.x}
                y1={a.y}
                y2={b.y}
              />
            );
          })}

          {layout.hubs.map((hub) => (
            <g className="c-cluster" key={hub.title} style={{ "--float-delay": `${hub.index * -1.3}s` }}>
              {hub.nodes.map((node, index) => (
                <line
                  className={`c-link ${isLit(hub.index, node.skill) ? "" : "is-dim"} ${active?.skill === node.skill ? "is-hot" : ""}`}
                  key={`link-${node.skill}`}
                  pathLength="1"
                  style={{ transitionDelay: `${400 + index * 70}ms` }}
                  x1={hub.x}
                  x2={node.x}
                  y1={hub.y}
                  y2={node.y}
                />
              ))}
              <g
                aria-label={`${hub.title}: ${hub.skills.join(", ")}`}
                className={`c-hub ${isLit(hub.index) ? "" : "is-dim"}`}
                onBlur={() => setActive(null)}
                onFocus={() => setActive({ group: hub.index })}
                onMouseEnter={() => setActive({ group: hub.index })}
                role="button"
                tabIndex={0}
              >
                <circle cx={hub.x} cy={hub.y} fill="url(#hub-glow)" r="46" />
                <circle className="c-hub-core" cx={hub.x} cy={hub.y} r="22" />
                <text className="c-hub-icon material-symbols-outlined" textAnchor="middle" x={hub.x} y={hub.y + 8}>
                  {hub.icon}
                </text>
                <text className="c-hub-label" textAnchor="middle" x={hub.x} y={hub.y + 42}>
                  {hub.index === 4 ? "Coursework" : hub.title}
                </text>
              </g>
              {hub.nodes.map((node, index) => (
                <g
                  aria-label={`${node.skill}, ${hub.title}`}
                  className={`c-node ${isLit(hub.index, node.skill) ? "" : "is-dim"} ${active?.skill === node.skill ? "is-hot" : ""}`}
                  key={node.skill}
                  onBlur={() => setActive(null)}
                  onFocus={() => setActive({ group: hub.index, skill: node.skill })}
                  onMouseEnter={() => setActive({ group: hub.index, skill: node.skill })}
                  role="button"
                  style={{ transitionDelay: `${600 + index * 80}ms` }}
                  tabIndex={0}
                >
                  <circle className="c-node-halo" cx={node.x} cy={node.y} r="14" />
                  <circle className="c-node-star" cx={node.x} cy={node.y} r="5" />
                  <text className="c-node-label" textAnchor={node.anchor} x={node.labelX} y={node.labelY}>
                    {node.skill}
                  </text>
                </g>
              ))}
            </g>
          ))}
        </svg>

        <div aria-live="polite" className="constellation-panel">
          {!active && (
            <p className="text-muted">
              <span className="text-cyan">❯</span> hover a star to inspect it
            </p>
          )}
          {active && !active.skill && (
            <p>
              <span className="font-semibold text-slate-100">{activeGroup.title}</span>
              <span className="text-muted"> · {activeGroup.skills.length} skills</span>
            </p>
          )}
          {active?.skill && (
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
              <span className="font-semibold text-slate-100">{active.skill}</span>
              <span className="text-muted">· {activeGroup.title}</span>
              <span className="text-muted">·</span>
              {status === "loading" && <span className="text-muted">checking GitHub…</span>}
              {status === "error" && <span className="text-muted">GitHub unavailable right now</span>}
              {status === "ready" && matches.length === 0 && (
                <span className="text-muted">not tagged in a public repo yet</span>
              )}
              {status === "ready" && matches.length > 0 && (
                <>
                  <span className="text-cyan">
                    in {matches.length} public repo{matches.length > 1 ? "s" : ""}:
                  </span>
                  {matches.slice(0, 4).map((repo) => (
                    <a className="tag hover:border-cyan/50 hover:text-cyan" href={repo.html_url} key={repo.id} rel="noreferrer" target="_blank">
                      {repo.name}
                    </a>
                  ))}
                </>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Small screens get a readable list instead of the star map. */}
      <div className="grid gap-4 sm:grid-cols-2 md:hidden">
        {skillGroups.map((group, index) => (
          <Reveal as="article" className="glass-panel rounded-2xl p-5" delay={index * 80} key={group.title}>
            <div className="mb-4 flex items-center gap-3">
              <span aria-hidden="true" className="material-symbols-outlined text-xl text-cyan">
                {group.icon}
              </span>
              <h3 className="font-semibold text-slate-100">{group.title}</h3>
            </div>
            <ul className="flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <li className="tag" key={skill}>{skill}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
