name: Real CI/CD Pipeline

# ---------------------------------------------------------------------
# TRIGGER: This pipeline runs automatically every time code is pushed
# to the main branch. No manual button click needed — this is the
# "real" version of the fake button in index.html.
# ---------------------------------------------------------------------
on:
  push:
    branches: [main]
  # This lets you also trigger it manually from the GitHub Actions tab,
  # useful for testing without needing a new commit.
  workflow_dispatch:

jobs:
  build-test-deploy:
    runs-on: ubuntu-latest   # a free Linux machine GitHub spins up for you

    steps:
      # -----------------------------------------------------------
      # STAGE 1: CHECKOUT
      # Pulls your repo's code onto the runner machine.
      # -----------------------------------------------------------
      - name: Checkout code
        uses: actions/checkout@v4

      # -----------------------------------------------------------
      # STAGE 2: VALIDATE / TEST
      # Real check — this actually scans your HTML for errors.
      # If your HTML is broken, the pipeline stops here (real fail).
      # -----------------------------------------------------------
      - name: Validate HTML
        uses: Cyb3r-Jak3/html5validator-action@v7.2.0
        with:
          root: .
          css: true

      # -----------------------------------------------------------
      # STAGE 3: BUILD (optional placeholder)
      # Since this is plain HTML/CSS/JS, there's no compile step.
      # This stage is here so the pipeline structure matches real
      # production pipelines (build step exists even if it's a no-op
      # for static sites).
      # -----------------------------------------------------------
      - name: Build step (static site, no compilation needed)
        run: echo "No build step required for static HTML/CSS/JS."

<<<<<<< HEAD:READ.md
      # -----------------------------------------------------------
      # STAGE 4: DEPLOY
      # Real deployment — pushes your site to GitHub Pages.
      # This actually publishes a live URL.
      # -----------------------------------------------------------
      - name: Deploy to GitHub Pages
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: .
=======
- **Run Pipeline** button triggers a simulated 5-stage pipeline: `Checkout → Install Deps → Run Tests → Build → Deploy`
- Each stage transitions through **pending → running → success/failed** states with matching visual feedback
- A live **build log terminal** prints stage-specific log lines as the run progresses
- Any stage can randomly fail (configurable per-stage failure probability), which **halts the pipeline immediately** — mirroring real CI behavior where a failed step stops the run
- The last 5 runs are recorded in a **history table** with status, fake commit hash, duration, and relative timestamp
- Fully responsive layout; stage strip stacks vertically on mobile
- Respects `prefers-reduced-motion` for accessibility

## Why this project

This dashboard was built to visually demonstrate the CI/CD concepts learned while setting up a real FastAPI + GitHub Actions pipeline (see stage names and test output, which mirror that actual project). It's a frontend-only simulation — no real code is tested or deployed by this tool itself.

## Tech stack

| Layer | Technology |
|---|---|
| Structure | HTML5 |
| Styling | CSS3 (custom properties, CSS Grid/Flexbox, keyframe animations) |
| Behavior | Vanilla JavaScript (ES6+, async/await, DOM manipulation) |
| Fonts | Inter (UI), JetBrains Mono (logs/code) |
| Hosting | Vercel |

## Project structure

## CI/CD Pipeline

This repo contains:
- A **simulated CI/CD dashboard** (index.html, style.css, script.js) — a frontend demo showing how a pipeline visually works.
- A **real CI/CD pipeline** (.github/workflows/deploy.yml) using GitHub Actions — automatically validates and deploys this site on every push to `main`.

Live site: https://yourusername.github.io/repo-name/
>>>>>>> 6d9c636eee385c100f94e1eb33bb45514b60bafb:README.md
