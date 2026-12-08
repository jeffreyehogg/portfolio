# Agent Guidelines (`AGENTS.md`)

**Jeff Hogg Portfolio** — Next.js 16 (App Router, Turbopack), React 19, TypeScript, Tailwind CSS v3, Framer Motion, Resend, reCAPTCHA v3 (`pnpm`). Content lives in `lib/data.ts`.

## Commands
- `pnpm dev` | `pnpm lint` (`eslint .`) | `pnpm typecheck` (`tsc --noEmit`) | `pnpm build`

## Guidelines
- **Verify**: Run `pnpm lint` and `pnpm typecheck` for code edits; run `pnpm build` before pushing or after routing/config changes. Stop dev servers/background processes when done.
- **RSC default**: Use Server Components by default; add `'use client'` only for state, browser APIs, or interactivity.
- **Positioning & aesthetic**: Software Engineering (full-stack web, DevOps/CI/CD, APIs/DBs, native iOS apps `Tend` & `Aura` in Swift 6/SwiftUI/SwiftData) and **Broadcasting / Sports Media**. Keep UI clean, simple, and intuitive—concise copy, no walls of text.

## Known Gotchas
- **HMR image imports**: Use string paths (`src='/images/...'`) instead of relative `public/` imports in client components.
- **Next.js 16 lint**: `next lint` was removed; keep `"lint": "eslint ."` in `package.json`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
