# Contributing

Two ways to help: **share a result** (most valuable) or **improve the site/data**.

## Share a benchmark result

This field is empirical — what actually runs well on a given machine is the whole question.
If you've run a model + agent locally, add a data point:

1. Go to **[localllm.guide](https://localllm.guide)** → **Share Your Result**, fill the form, click
   **Generate result**, and **Copy JSON**.
2. Click **Open a pull request** (opens `data/reports.json` in the GitHub editor), paste your object
   into the array, and submit the PR. (Or edit `data/reports.json` directly.)
3. CI validates it. A maintainer merges, and it appears on the leaderboard after the next deploy.

You don't have to use the form — any object matching the shape below works.

### Report shape

```jsonc
{
  "machine": { "label": "Apple M4 / 16GB", "chip": "Apple M4", "ram_gb": 16, "gpu": "Apple M4", "os": "macos" },
  "runtime": { "name": "Ollama" },                      // Ollama | llama.cpp | LM Studio | MLX | Jan
  "model":   { "id": "qwen3:8b", "quant": "Q4_K_M" },
  "task":    "coding",                                   // coding | data | research | general | computer-use
  "harness": { "name": "Aider" },
  "metrics": { "decode_tok_s": 12, "success": 4, "notes": "what worked / what broke" },
  "source":  { "by": "yourhandle", "x_url": "https://x.com/...", "date": "2026-06-07" }
}
```

Full spec: [`data/reports.schema.json`](data/reports.schema.json). Rules of thumb:

- **`task`** must be one of: `coding`, `data`, `research`, `general`, `computer-use`.
- **`metrics.success`** is 1–5 (1 = failed, 5 = nailed it). **`decode_tok_s`** is generation speed.
- Real runs only. Link the original X post in `source.x_url` if you have one — credit is good.
- Leave `chip` non-null only for Apple unified-memory machines; use `gpu` for discrete cards.

Validate locally before opening the PR:

```bash
node scripts/validate_reports.mjs
```

## Improve the site, models, or agents

- The site is a single static `index.html` (no build step). Open it over a local server:
  `python3 -m http.server` → http://localhost:8000
- **Models** live in the `MODELS` array, **GPUs** in `GPU_DB`, **agents** in the `HARNESSES` array —
  all inline in `index.html`. Add entries there.
- Keep it dependency-free and self-contained. All hardware detection must stay client-side.
