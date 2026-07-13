# CI/CD Pipeline Project — PipelineView + Real GitHub Actions Workflow

This repository contains **two connected pieces** built as part of a DevOps internship deliverable:

1. **PipelineView** — a simulated CI/CD dashboard (frontend-only) that visually demonstrates how a pipeline runs.
2. **A real, working CI/CD pipeline** — built using **GitHub Actions**, which actually validates and deploys this repository on every push to `main`.

The simulated dashboard was built first to understand and visualize pipeline concepts (stages, pass/fail states, logs). The real GitHub Actions workflow was then added on top, so this repo now demonstrates **both the theory (visual) and the practice (real automation)** of CI/CD.

---

## Part 1: PipelineView (Simulated Dashboard)

A frontend-only simulation that mimics the visual language of tools like GitHub Actions and Jenkins.

**What it does:**
- "Run Pipeline" button animates through 5 stages: `Checkout → Install Deps → Run Tests → Build → Deploy`
- Each stage moves through **pending → running → success/failed** states with matching visuals
- A live build-log terminal prints stage-specific log lines as the run progresses
- Any stage can randomly fail (configurable probability), which halts the pipeline immediately — mirroring how a real CI stops on failure
- Last 5 runs are stored in a history table (status, fake commit hash, duration, timestamp)
- Fully responsive; respects `prefers-reduced-motion` for accessibility

**Tech stack:**

| Layer     | Technology                                                      |
|-----------|------------------------------------------------------------------|
| Structure | HTML5                                                            |
| Styling   | CSS3 (custom properties, Grid/Flexbox, keyframe animations)     |
| Behavior  | Vanilla JavaScript (ES6+, async/await, DOM manipulation)        |
| Fonts     | Inter (UI), JetBrains Mono (logs/code)                          |
| Hosting   | Vercel                                                           |

**Why this part exists:** No backend, no real code is tested/deployed by this tool — it's purely to *see* how a pipeline behaves stage by stage.

---

## Part 2: Real CI/CD Pipeline (GitHub Actions)

Located at `.github/workflows/deploy.yml` — this is an actual, functioning automation workflow, not a simulation. It mirrors the exact same 4 stages shown in the PipelineView dashboard, but each stage here does something real.

**Trigger:**
- Runs automatically on every `push` to the `main` branch
- Also supports `workflow_dispatch`, so it can be triggered manually from the Actions tab (handy for testing without needing a new commit)

**Pipeline stages:**

| Stage | What actually happens |
|---|---|
| **1. Checkout** | `actions/checkout@v4` pulls the repo's code onto a fresh Ubuntu runner GitHub spins up |
| **2. Validate / Test** | `html5validator-action` real-scans the HTML (and CSS) for errors. If the markup is broken, the pipeline genuinely fails and stops here — not a simulated failure |
| **3. Build** | A placeholder/no-op step (`echo "No build step required..."`). Since this is plain HTML/CSS/JS with no compiler, there's nothing to compile — but the stage is kept so the pipeline structure matches a real production pipeline shape |
| **4. Deploy** | `peaceiris/actions-gh-pages@v3` publishes the site to **GitHub Pages** using `secrets.GITHUB_TOKEN`, giving a real live URL — not a fake deploy |

**Key issue faced & fixed:**
While setting this up, a **403 Forbidden** error occurred when the workflow tried to write to the repo during the deploy step.
- **Cause:** GitHub Actions didn't have write permissions by default.
- **Fix:** Went to repo **Settings → Actions → General → Workflow permissions**, and enabled **"Read and write permissions"**. This let `actions/checkout` and `peaceiris/actions-gh-pages` push the deployed files without being blocked.

This is a common gotcha for beginners setting up GitHub Actions for the first time — worth remembering for interviews.

---

## Project Structure

```
ci-cd-pipeline/
├── .github/
│   └── workflows/
│       └── deploy.yml      # Real GitHub Actions CI/CD workflow
├── index.html               # PipelineView dashboard UI
├── style.css                # PipelineView styling
├── script.js                 # PipelineView simulation logic
└── README.md
```

---

## Key Concepts Demonstrated

| Concept | Where it's shown |
|---|---|
| Pipeline stages (Checkout → Validate → Build → Deploy) | Visually in PipelineView, actually executed in `deploy.yml` |
| Real automation trigger (`on: push` + `workflow_dispatch`) | `.github/workflows/deploy.yml` |
| Fail-fast behavior | Simulated in dashboard (random fail chance); real in Actions (HTML validation genuinely fails the run if markup is broken) |
| Permissions & access control in CI | Real 403 error fix (Read/Write permissions) |
| CI vs CD | CI = validate HTML on every push; CD = auto-publish to GitHub Pages after validation passes |
| Using pre-built Actions | `actions/checkout@v4`, `html5validator-action`, `peaceiris/actions-gh-pages@v3` — reusing community actions instead of writing everything from scratch |

---

## What I Learned

- How GitHub Actions workflows are structured (`on`, `jobs`, `steps`)
- Why permission settings matter for CI tools to act on a repo
- The difference between a **simulated understanding** of CI/CD and an **actual working pipeline**
- How to debug real CI errors (reading workflow logs, fixing permission scopes) instead of just reading about them

---

## Live Demo
The `deploy.yml` workflow publishes this site to **GitHub Pages** automatically on every push to `main`.
*(Add your GitHub Pages URL here, e.g. `https://nachammaisundaram.github.io/ci-cd-pipeline/`)*
