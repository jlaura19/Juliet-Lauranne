# Juliet's Portfolio

A responsive personal portfolio for showcasing software engineering interests, projects, skills, and learning milestones. It is built with React and Vite and uses a dark, terminal-inspired visual style.


## Interactive features

- **Live terminal** in the hero: type `help`, `whoami`, `skills`, `projects`, `sudo hire juliet`, or just ask a question. Up/Down recalls history and Tab completes.
- **Decrypting headings** and scroll reveals on every section.
- **Journey** shown as a filterable `git log` whose branch line draws as you scroll.
- **Skills constellation**: hover or focus a star to see which public repos use it.
- **Nairobi clock**, particle background and a line-drawn Nairobi skyline.
- **Ctrl/⌘ + K** opens a command menu; the Konami code (↑ ↑ ↓ ↓ ← → ← → B A) toggles hacker mode.
- All motion respects the visitor's *reduce motion* setting.

Profile content (journey, certifications, skills) lives in `src/data/profile.js`.

## External services and privacy

- The projects section requests public repository data from GitHub in the visitor's browser. It needs an internet connection; GitHub may apply anonymous API rate limits. No GitHub token is required by this app.
- Submitting either contact form opens a prefilled email draft in the visitor's default email app. The visitor reviews and sends it themselves.
- No API keys or other secrets are needed for local development or building. Keep credentials and private configuration out of source control; `.env` files are ignored by Git.
