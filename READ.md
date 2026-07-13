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