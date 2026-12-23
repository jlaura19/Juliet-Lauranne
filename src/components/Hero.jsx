import { credentials } from "../data/profile.js";
import { useGithubRepos } from "../hooks/useGithubRepos.js";
import { useNairobiTime } from "../hooks/useNairobiTime.js";
import DecryptText from "./fx/DecryptText.jsx";
import Reveal from "./fx/Reveal.jsx";
import Skyline from "./fx/Skyline.jsx";
import InteractiveTerminal from "./InteractiveTerminal.jsx";

export default function Hero({ onHireClick }) {
  const { status, repos } = useGithubRepos();
  const nairobi = useNairobiTime();

  const stats = [
    {
      value: status === "ready" ? String(repos.length).padStart(2, "0") : "··",
      label: "Public repos",
      live: true,
    },
    { value: String(credentials.length).padStart(2, "0"), label: "Certifications" },
    { value: nairobi.time.slice(0, 5), label: "Nairobi · UTC+3", clock: true },
  ];

  return (
    <div className="hero relative overflow-hidden" id="home">
      <section className="section-shell relative z-10 grid min-h-[calc(100svh-65px)] items-center gap-12 pb-40 pt-14 lg:grid-cols-[1.05fr_0.95fr] lg:pb-44">
        <div>
          <Reveal className="eyebrow mb-6 flex items-center gap-2">
            <span className="status-dot" />
            SOFTWARE ENGINEERING · AI · SECURITY · OPEN TO OPPORTUNITIES
          </Reveal>
          <h1 className="max-w-4xl text-[2.6rem] font-extrabold leading-[1.08] tracking-tight text-slate-50 sm:text-6xl xl:text-[4.25rem]">
            <DecryptText className="block" duration={900} text="Hi, I'm Juliet." />
            <DecryptText
              className="block gradient-text"
              delay={500}
              duration={1300}
              layerClassName="gradient-text"
              text="Go ahead, prompt me."
            />
          </h1>
          <Reveal as="p" className="mt-7 max-w-2xl text-base leading-8 text-muted sm:text-lg" delay={250}>
            I&apos;m a software engineering student in Nairobi, Kenya, curious about
            AI and prompt engineering, security, and building web and mobile
            products that are useful, safe, and easy to use. The terminal is
            live. Ask it something.
          </Reveal>
          <Reveal className="mt-9 flex flex-wrap gap-3" delay={400}>
            <a className="button" href="#projects">
              Explore my projects <span aria-hidden="true">↓</span>
            </a>
            <button className="button button-secondary" onClick={onHireClick} type="button">
              Start a conversation <span aria-hidden="true">↗</span>
            </button>
          </Reveal>
          <div className="mt-12 grid max-w-xl grid-cols-3 gap-3">
            {stats.map((stat, index) => (
              <Reveal delay={500 + index * 120} key={stat.label}>
                <div className="stat-tile glass-panel h-full rounded-xl p-4">
                <p className="flex items-center gap-2 font-mono text-lg font-semibold text-cyan sm:text-2xl">
                  {stat.value}
                  {stat.clock && <span aria-hidden="true" className="clock-pulse" />}
                </p>
                <p className="mt-1 text-xs text-muted sm:text-sm">{stat.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal as="p" className="mt-4 font-mono text-[11px] text-muted" delay={900}>
            <span className="text-cyan">›</span> right now in Nairobi: Juliet is {nairobi.mood}
          </Reveal>
        </div>
        <Reveal className="relative mx-auto w-full max-w-xl lg:mx-0 lg:justify-self-end" delay={300} variant="scale">
          <div aria-hidden="true" className="absolute -inset-6 rounded-[2rem] bg-cyan/10 blur-3xl" />
          <InteractiveTerminal />
        </Reveal>
      </section>
      <Skyline />
      <a aria-label="Scroll to about section" className="scroll-cue" href="#about">
        <span />
      </a>
    </div>
  );
}
