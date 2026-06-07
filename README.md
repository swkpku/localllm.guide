# localllm.guide

**Private AI is easier than you think.** Detect your hardware in the browser, get the right local
model **and the right agent for your task**, and see what actually runs well — from real, community-
submitted results.

→ Live: **[localllm.guide](https://localllm.guide)**

Most "what can I run?" tools stop at picking a *model*. This one goes a step further:

1. **Auto-detect** your machine (GPU via WebGL, chip → unified memory, RAM, cores, OS) with **Manual
   Override** — all client-side, nothing leaves your browser.
2. **Recommend models** ranked by fit + estimated speed, with quantization guidance.
3. **Recommend an agent stack by task** — pick *Coding / Data / Research / General / Computer-use* and
   get **model + runtime + agent harness** with copy-paste commands tuned to your hardware.
4. **Crowdsourced leaderboard** — real `model + machine + tok/s + task success`, with a "best for my
   machine" view. Grounded in data, not just VRAM math.

## Structure

```
index.html                 # the whole site — self-contained, no build step
                           #   MODELS[] · GPU_DB[] · QUANTS · HARNESSES[]  (inline data)
                           #   detection · model recommender · agent recommender · leaderboard · submit
data/
  reports.json             # community benchmark results (the leaderboard) — PR target
  reports.schema.json      # formal schema for a report
scripts/
  validate_reports.mjs     # dependency-free validator (CI + local)
.github/
  workflows/validate.yml   # validates data/reports.json on every PR
  PULL_REQUEST_TEMPLATE.md
CONTRIBUTING.md
CNAME                      # localllm.guide
```

## Develop

No toolchain — it's one HTML file plus JSON data. Serve over HTTP so `fetch('data/reports.json')` works:

```bash
python3 -m http.server      # → http://localhost:8000
```

Validate the leaderboard data:

```bash
node scripts/validate_reports.mjs
```

## Deploy

Static site → **Cloudflare Pages** connected to this repo (build command: none; output dir: `/`).
`CNAME` points the project at `localllm.guide`. Every push to `main` deploys; PRs get preview URLs.

## Contribute

The leaderboard grows from real runs — **[share yours](CONTRIBUTING.md)**. Adding models or agents is
just an edit to the inline `MODELS` / `HARNESSES` arrays. All detection stays client-side; keep it
dependency-free and self-contained.
