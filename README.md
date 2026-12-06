# Subrat Bhattarai · Portfolio

Terminal-style portfolio with light and dark mode, an interactive neural-network hero, a live GitHub feed and a Ctrl+K command palette.

Live: https://subratbhattarai.github.io/portfolio

## Run locally

```bash
npm install
npm start
```

## Deploy to GitHub Pages

```bash
npm run deploy
```

This builds the site and pushes `build/` to the `gh-pages` branch.

## Where to edit content

All text, projects, experience and links live in `src/data/portfolio.js`.

- Add a project: append to `PROJECTS`. Set `private: true` and leave out `github` for private repos; the site shows them as **(private)**.
- Contact email: `EMAIL`.
- Skill ticker and proficiency bars: `TICKER` and `PROFICIENCY`.

The activity section pulls public repos and events from the GitHub API at page load and caches them for 15 minutes per visitor.
