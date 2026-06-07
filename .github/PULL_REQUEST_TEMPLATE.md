## Adding a benchmark result

Thanks for contributing a data point! 🙏 The community leaderboard is only as good as the runs people share.

- [ ] I generated this entry with the **Share Your Result** form on https://localllm.guide (or matched its shape)
- [ ] I appended **one object** to `data/reports.json` and the file is still valid JSON
- [ ] The numbers are from a **real run on my own hardware**
- [ ] (Optional) I linked the original X/Twitter post in `source.x_url`

CI runs `node scripts/validate_reports.mjs` automatically — it should pass.
You can run it locally too: `node scripts/validate_reports.mjs`.

> Not a benchmark result? (model/harness/site change) — delete this template and describe your change.
