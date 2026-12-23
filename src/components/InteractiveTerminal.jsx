import { useEffect, useRef, useState } from "react";
import { GITHUB_USERNAME, credentials, skillGroups } from "../data/profile.js";
import { scrollToSection, useApp } from "../context/AppContext.jsx";
import { nairobiNow } from "../hooks/useNairobiTime.js";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion.js";

const COMMANDS = [
  ["help", "list what I understand"],
  ["whoami", "the short version"],
  ["about", "jump to my story"],
  ["skills", "what's in my toolkit"],
  ["projects", "see what I've built"],
  ["journey", "my git log: work, school, certs"],
  ["certs", "list my certifications"],
  ["time", "what time it is in Nairobi"],
  ["hire", "start a conversation"],
  ["github", "open my GitHub"],
  ["hack", "toggle hacker mode"],
  ["clear", "clear the screen"],
];

const CHIPS = ["help", "whoami", "skills", "projects", "sudo hire juliet"];
const COMPLETIONS = [...COMMANDS.map(([name]) => name), "cat profile.json", "ls", "sudo hire juliet", "history", "echo"];

const PROFILE_JSON = [
  ["{", "text-slate-400"],
  ['  "name": "Juliet",', "text-slate-300"],
  ['  "role": "software engineering student",', "text-slate-300"],
  ['  "focus": ["AI & prompts", "web", "security"],', "text-slate-300"],
  ['  "based_in": "Nairobi, Kenya",', "text-slate-300"],
  ['  "status": "ready to build"', "text-emerald-300"],
  ["}", "text-slate-400"],
];

let lineId = 0;
const out = (text, tone = "text-slate-300") => ({ id: (lineId += 1), kind: "out", text, tone });
const echo = (text) => ({ id: (lineId += 1), kind: "in", text });

function TypedLine({ text, tone, instant }) {
  const [count, setCount] = useState(instant ? text.length : 0);

  useEffect(() => {
    if (instant || count >= text.length) {
      return undefined;
    }
    const step = Math.max(1, Math.ceil(text.length / 40));
    const id = setTimeout(() => setCount((value) => Math.min(text.length, value + step)), 14);
    return () => clearTimeout(id);
  }, [count, instant, text]);

  return <p className={`whitespace-pre-wrap break-words ${tone}`}>{text.slice(0, count) || "\u00a0"}</p>;
}

export default function InteractiveTerminal() {
  const { openHire, toggleHacker, hacker } = useApp();
  const reduced = usePrefersReducedMotion();
  // Lines wait in a queue and are typed out one after another.
  const [log, setLog] = useState(() => ({
    lines: [],
    queue: [
      echo("cat profile.json"),
      ...PROFILE_JSON.map(([text, tone]) => out(text, tone)),
      out("Type a command, or tap one below. Try 'help'.", "text-cyan"),
    ],
  }));
  const { lines, queue } = log;
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const bodyRef = useRef(null);
  const inputRef = useRef(null);

  const typing = queue.length > 0;
  useEffect(() => {
    if (!typing) return undefined;
    const flush = (state) => ({ lines: [...state.lines, ...state.queue], queue: [] });
    const step = (state) => ({ lines: [...state.lines, state.queue[0]], queue: state.queue.slice(1) });
    if (reduced) {
      setLog(flush);
      return undefined;
    }
    const id = setTimeout(() => setLog(step), queue[0].kind === "in" ? 260 : 70);
    return () => clearTimeout(id);
  }, [queue, typing, reduced]);

  useEffect(() => {
    const body = bodyRef.current;
    if (body) body.scrollTop = body.scrollHeight;
  }, [lines]);

  function goTo(hash, label) {
    setTimeout(() => scrollToSection(hash, reduced), 500);
    return [out(`→ opening ${label}…`, "text-cyan")];
  }

  function respond(raw) {
    const command = raw.trim();
    const lower = command.toLowerCase();
    if (!lower) return [];

    if (lower === "clear" || lower === "cls") return "clear";
    if (lower === "help" || lower === "?" || lower === "man") {
      return [
        out("Commands I understand:", "text-slate-400"),
        ...COMMANDS.map(([name, description]) => out(`  ${name.padEnd(9)} ${description}`)),
        out("You can also just ask, e.g. 'what are your skills?'", "text-slate-400"),
      ];
    }
    if (lower === "whoami" || /who (are|r) (you|u)|your name/.test(lower)) {
      return [
        out("juliet", "text-violet"),
        out("Software engineering student at USIU-Africa, Nairobi."),
        out("Into AI & prompt engineering, security, and products that feel easy."),
      ];
    }
    if (lower === "ls" || lower === "ls -la") {
      return [out("about.md  journey.log  projects/  skills.json  profile.json  contact.sh", "text-cyan")];
    }
    if (lower === "cat profile.json") return PROFILE_JSON.map(([text, tone]) => out(text, tone));
    if (lower === "cat about.md" || lower === "about" || /about you|tell me/.test(lower)) {
      return [out("Curious by nature. Practical by design."), ...goTo("#about", "about.md")];
    }
    if (lower === "cat skills.json" || lower.startsWith("skill") || /skills?|stack|tech/.test(lower)) {
      return [
        ...skillGroups.slice(0, 4).map((group) => out(`${group.title.padEnd(16)} ${group.skills.join(", ")}`)),
        ...goTo("#skills", "the skills constellation"),
      ];
    }
    if (lower === "projects" || lower === "ls projects/" || /project|built|repo|portfolio/.test(lower)) {
      return goTo("#projects", "projects/ (live from GitHub)");
    }
    if (/^(journey|git log|experience|education|cat journey\.log)$/.test(lower) || /experience|school|study|work history/.test(lower)) {
      return [
        out("* (HEAD -> main) wip: BSc Software Engineering", "text-amber-300"),
        out("* feat: organise the student leadership retreat"),
        out("* feat: join university operations as work-study assistant"),
        ...goTo("#journey", "journey.log"),
      ];
    }
    if (lower === "certs" || /cert/.test(lower)) {
      return credentials.map((item) => out(`✓ ${item.title} (${item.completed})`, "text-emerald-300"));
    }
    if (lower === "time" || lower === "date" || /what time|timezone/.test(lower)) {
      const now = nairobiNow();
      return [out(`${now.date}, ${now.time} in Nairobi (UTC+3)`), out(`Juliet is ${now.mood}.`, "text-slate-400")];
    }
    if (lower === "sudo hire juliet") {
      setTimeout(openHire, 1100);
      return [
        out("[sudo] password for recruiter: ********", "text-slate-400"),
        out("Access granted. Opening the hire form…", "text-emerald-300"),
      ];
    }
    if (lower === "sudo make coffee" || lower === "coffee") {
      return [out("Error 418: I'm a teapot. Kenyan tea it is.", "text-amber-300")];
    }
    if (lower.startsWith("rm -rf")) return [out("Whoa. Not on my watch.", "text-rose-300")];
    if (lower.startsWith("sudo")) return [out("Permission denied. Nice try though.", "text-rose-300")];
    if (["hire", "contact", "./contact.sh", "contact.sh"].includes(lower) || /hire|available|internship|email|reach/.test(lower)) {
      setTimeout(openHire, 600);
      return [out("Opening a direct line…", "text-emerald-300")];
    }
    if (lower === "github" || /github/.test(lower)) {
      window.open(`https://github.com/${GITHUB_USERNAME}`, "_blank", "noopener,noreferrer");
      return [out(`→ github.com/${GITHUB_USERNAME}`, "text-cyan")];
    }
    if (["hack", "hacker", "matrix", "theme"].includes(lower)) {
      toggleHacker();
      return [out(hacker ? "Hacker mode off. Back to normal." : "Hacker mode on. Welcome to the mainframe.", "text-emerald-300")];
    }
    if (lower === "history") return history.length ? history.map((item, index) => out(`  ${index + 1}  ${item}`)) : [out("No history yet.")];
    if (lower.startsWith("echo ")) return [out(command.slice(5))];
    if (/^(hi|hello|hey|habari|sasa)\b/.test(lower)) {
      return [out("Hey! Sasa? Type 'help' to see what I can do.", "text-violet")];
    }
    return [
      out(`command not found: ${command}`, "text-rose-300"),
      out("Type 'help' to see what I understand.", "text-slate-400"),
    ];
  }

  function run(command) {
    if (typing) return;
    const result = respond(command);
    if (command.trim()) setHistory((current) => [...current, command.trim()]);
    setHistoryIndex(-1);
    setInput("");
    if (result === "clear") {
      setLog({ lines: [], queue: [] });
      return;
    }
    setLog((state) => ({ lines: [...state.lines, echo(command)], queue: result }));
  }

  function onKeyDown(event) {
    if (event.key === "Enter") {
      event.preventDefault();
      run(input);
    } else if (event.key === "ArrowUp" && history.length) {
      event.preventDefault();
      const index = historyIndex < 0 ? history.length - 1 : Math.max(0, historyIndex - 1);
      setHistoryIndex(index);
      setInput(history[index]);
    } else if (event.key === "ArrowDown" && historyIndex >= 0) {
      event.preventDefault();
      const index = historyIndex + 1;
      setHistoryIndex(index >= history.length ? -1 : index);
      setInput(index >= history.length ? "" : history[index]);
    } else if (event.key === "Tab" && input) {
      const match = COMPLETIONS.find((name) => name.startsWith(input.toLowerCase()));
      if (match) {
        event.preventDefault();
        setInput(match);
      }
    } else if (event.key === "l" && event.ctrlKey) {
      event.preventDefault();
      setLog({ lines: [], queue: [] });
    }
  }

  return (
    <div className="terminal glass-panel relative overflow-hidden rounded-2xl shadow-glow">
      <div className="flex items-center justify-between border-b border-line/80 px-5 py-3.5">
        <div aria-hidden="true" className="flex gap-1.5">
          <span className="window-dot bg-rose-400" />
          <span className="window-dot bg-amber-300" />
          <span className="window-dot bg-emerald-400" />
        </div>
        <span className="font-mono text-xs text-muted">juliet@nairobi:~</span>
      </div>
      <div
        aria-label="Terminal output"
        aria-live="polite"
        className="terminal-body h-[19rem] space-y-1 overflow-y-auto p-5 font-mono text-[12.5px] leading-6 sm:h-[21rem] sm:p-6"
        onClick={() => window.getSelection()?.isCollapsed && inputRef.current?.focus({ preventScroll: true })}
        ref={bodyRef}
        role="log"
      >
        {lines.map((line) =>
          line.kind === "in" ? (
            <p className="break-words text-slate-200" key={line.id}>
              <span className="text-cyan">❯</span> {line.text}
            </p>
          ) : (
            <TypedLine instant={reduced} key={line.id} text={line.text} tone={line.tone} />
          ),
        )}
        <label className="flex items-center gap-2 text-slate-100">
          <span aria-hidden="true" className="text-cyan">❯</span>
          <span className="sr-only">Type a terminal command</span>
          <input
            autoCapitalize="off"
            autoComplete="off"
            className="terminal-input min-w-0 flex-1 bg-transparent outline-none placeholder:text-slate-600"
            id="terminal-input"
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={onKeyDown}
            placeholder={typing ? "" : "type a command…"}
            ref={inputRef}
            spellCheck="false"
            value={input}
          />
        </label>
      </div>
      <div className="flex flex-wrap gap-2 border-t border-line/80 px-4 py-3">
        {CHIPS.map((chip) => (
          <button
            className="terminal-chip"
            disabled={typing}
            key={chip}
            onClick={() => run(chip)}
            type="button"
          >
            {chip}
          </button>
        ))}
      </div>
    </div>
  );
}
