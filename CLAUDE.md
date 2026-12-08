# manyu.now

Hugo site served by the Cloudflare Worker `manyu-now` (`wrangler.jsonc`, `worker.js`).

## Workflow

- Do each change on its own branch, never directly on `main`.
- Pushing a branch makes GitHub Actions (`.github/workflows/deploy.yml`) build it and publish a preview at
  `https://<branch>-manyu-now.iamabhimanyu08.workers.dev`. The branch name is lowercased, and each run of characters other than letters and digits becomes `-`.
  The exact URL is in the run's summary and on the PR as a deployment link.
- Previews include draft and future-dated posts, carry `noindex`, and don't load the analytics tracker.
- Merging to `main` deploys manyu.now. Nothing else touches production.

## Local

- `hugo server` for local dev (also non-production: noindex, no tracker).
- Gate anything that should only run on the real site with `{{ if hugo.IsProduction }}`.
