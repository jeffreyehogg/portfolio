---
enabled: true
autonomy:
  triage_labels: tier0
  draft_fix_on_label: tier0
  pr_review_followup: tier0
  dependabot_patch: tier1
  ready_pr_merge: tier1
sandbox:
  provider: github_actions
  workflow: factory-sandbox.yml
  max_iterations: 3
commands:
  install: "pnpm install --frozen-lockfile"
  typecheck: "pnpm typecheck"
  test: "pnpm test"
  build: "pnpm build"
limits:
  max_files: 6
  max_ci_heals: 2
  max_steps: 20
  max_review_followups: 5
  max_daily_runs: 15
smoke:
  mode: browser
  - "/"
  - "/contact"
protected_paths:
  - ".github/workflows/**"
  - "wrangler.*"
---
This is an Astro 5 + Tailwind CSS v4 personal portfolio site deployed on Cloudflare Workers.

- Most profile, experience, broadcast, and project content lives in `src/lib/data.ts`.
- Keep TypeScript types strict (`pnpm typecheck` runs `astro check && tsc --noEmit`).
- Match existing formatting (tabs for indentation, single quotes in `src/lib/data.ts`).
- Do not modify binary assets in `src/assets/` unless explicitly requested.
