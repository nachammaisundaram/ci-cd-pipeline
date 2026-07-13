# PipelineView — CI/CD Pipeline Status Dashboard

A simulated CI/CD pipeline dashboard, built to mirror the visual language and behavior of real tools like **GitHub Actions** and **Jenkins**. Triggering a run animates through five pipeline stages, prints live build logs to an in-browser terminal, and records run history — all with **vanilla HTML, CSS, and JavaScript** (no frameworks, no backend).

![Tech](https://img.shields.io/badge/HTML-E34F26?style=flat&logo=html5&logoColor=white)
![Tech](https://img.shields.io/badge/CSS-1572B6?style=flat&logo=css3&logoColor=white)
![Tech](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)
![Deployed](https://img.shields.io/badge/Deployed-Vercel-black?style=flat&logo=vercel)

## Live Demo

🔗 _Add your Vercel URL here after deploying_

## What it does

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
