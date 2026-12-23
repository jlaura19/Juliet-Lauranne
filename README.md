# Juliet's Portfolio

A responsive personal portfolio for a software engineering student in Nairobi. The whole site is one HTML file (`index.html`) with inline CSS and JavaScript, so there is no build step and nothing to install.

The previous React + Vite version is kept on the `old-react-site` branch.

## Structure

```
index.html              the site: pages, styles and scripts
images/portrait.webp    illustrated portrait
images/frames/          40 transparent frames for the turning portrait (f12 is the front pose)
```

## Pages

The site uses hash routing: `#home`, `#about`, `#services`, `#contact` and `#project-<slug>`. Any other address shows the 404 page.

## Interactive features

- **Turning portrait** in the hero: the head follows the cursor, eases back to the front when the cursor leaves, and the portrait, background name and project card move by different amounts. On phones, drag sideways to turn it; if it isn't touched, it turns once slowly on load.
- **Motion**: intro sequence, vertical-strip page wipes, word-by-word reveals and sticky stacking service cards.
- Everything respects the visitor's *reduce motion* setting, which shows the still front pose only.

## Run locally

Open `index.html` in a browser. For the portrait frames to load reliably, serve the folder instead, for example:

```
python -m http.server 8000
```

then visit http://localhost:8000.

## Deploy

Any static host works (GitHub Pages, Netlify, Vercel): publish the repository root as-is, with no build command.

## Privacy

- The contact forms open a prefilled email draft, addressed to the email shown on the Contact page, in the visitor's own email app; nothing is sent by the site itself.
- The **Currently building** section asks the public GitHub API for the most recently pushed repositories, from the visitor's browser. It needs no token; if GitHub is unreachable or rate-limits the visitor (60 requests an hour), the section shows a link to the GitHub profile instead.
- **Dark mode** follows the visitor's system setting until they use the toggle; their choice is stored in their browser's localStorage.
- No API keys or secrets are needed.
