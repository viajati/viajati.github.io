# Personal website

Static GitHub Pages website for Najma Previa Jati. The homepage is independent of the portfolio, research and CV sections.

## Structure

- `portfolio/`: project index and individual case studies
- `research/`: academic work
- `cv/`: public CV; add a reviewed PDF as `cv/resume.pdf` and link it from the CV page
- `assets/`: shared CSS, JS and icon

## Local preview

Run `python -m http.server 8000` from the repository root and visit http://localhost:8000.

## Deployment

In Settings → Pages, select Deploy from a branch, `main`, `/ (root)`. No build dependencies required.

## Extend

Add a directory containing `index.html` for new sections. Reuse the shared header, footer and CSS. Project covers are original typographic placeholders; replace with approved project images when available. Never commit credentials or private data.
