# Najma Previa Jati — personal website

[Live website](https://viajati.github.io/) · [Portfolio](https://viajati.github.io/portfolio/) · [CV](https://viajati.github.io/cv/)

An independent personal site for research, data analytics, software work and future projects. Built with semantic HTML, custom CSS and a small amount of progressive-enhancement JavaScript. No build tool, framework, external font service or analytics dependency.

## Structure

- `index.html` — personal homepage and highlights
- `portfolio/index.html` — all project case studies, with filters and expandable technical details
- `cv/index.html` — online CV and PDF download
- `assets/` — shared stylesheet, script, local typefaces, licenses, and project media
- `404.html` — not-found page and legacy portfolio redirects

## Local development

Clone this repository, then run:

```sh
python3 -m http.server 8000
```

Open http://localhost:8000. The site is deployed through GitHub Pages from the main branch; `.nojekyll` keeps the static files intact.

## Updating the website

- Edit the portfolio page to add a project. Give each article a unique ID for its direct URL and use the existing category attributes for filtering.
- Update the homepage when featured work changes.
- Replace `assets/najma-previa-jati-cv.pdf` and update the online CV when needed.
- For an independent future project, add a top-level directory with an `index.html`; it can use the shared stylesheet or its own design. The portfolio remains only one section of the domain.

## Design and accessibility

Self-hosted Space Grotesk and Fraunces (SIL Open Font License; see license files). The layout uses modern CSS Grid, fluid typography, container queries, responsive breakpoints, keyboard-visible focus, and reduced-motion support. Project details and navigation work without JavaScript; filters enhance the page when enabled. Project visuals use author-provided materials or public project repository outputs.
