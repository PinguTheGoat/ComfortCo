# CLAUDE.md

This file gives Claude Code the essentials for working in this repository. It
imports the deeper reference docs directly — read those for full detail
rather than duplicating them here.

## Project

ComfortCo — a modern e-commerce platform for premium comfort wear and
lifestyle products, built with TanStack Router, TanStack Query, and Tailwind
CSS.

## Tech stack

- React 19 + TypeScript (strict mode)
- TanStack Start / TanStack Router for routing, TanStack Query for server state
- Tailwind CSS v4 + shadcn/ui on Radix UI primitives
- React Hook Form + Zod for forms and validation
- Vite 7 as the build tool, Bun as the package manager (`bun.lockb`)
- Deployed to Cloudflare Pages (`@cloudflare/vite-plugin`, `wrangler.jsonc`); a Vercel config (`vercel.json`) is also present

## Common commands

- `bun run dev` — start the dev server
- `bun run build` — production build
- `bun run preview` — preview the production build
- `bun run lint` — ESLint
- `bun run format` — Prettier, writes in place

## Directory layout

- `src/api/` — API service functions, one file per feature
- `src/components/{ui,features,layout}/` — shadcn primitives, feature components, layout shells
- `src/constants/`, `src/types/`, `src/utils/`, `src/hooks/`, `src/contexts/` — shared app code
- `src/routes/` — TanStack Router routes

Full breakdown: @.claude/context/PROJECT_STRUCTURE.md

## Claude Code configuration

This repo's own Claude Code config lives under `.claude/`: `settings.local.json`, `skills-lock.json`, and `skills/` (third-party skill packages, sourced and hash-pinned via `skills-lock.json`). **Never edit or reformat anything under `.claude/skills/`** — the packages are content-hashed, and any change invalidates the tracked hash. `.prettierignore` already excludes them from formatting; keep it that way.

## Conventions

Components in `PascalCase`, hooks/utils in `camelCase`, constants in
`SCREAMING_SNAKE_CASE`. Commit messages use `feat:`/`fix:`/`docs:`/`style:`/
`refactor:`/`test:` prefixes. Full guidelines: @.claude/context/CONTRIBUTING.md

## Architecture, API, deployment, testing

- @.claude/context/ARCHITECTURE.md — layered architecture, data flow, technology decisions
- @.claude/context/API_INTEGRATION.md — API service patterns and endpoints
- @.claude/context/DEPLOYMENT.md — Cloudflare Pages / Vercel / Netlify deploy steps
- @.claude/context/TESTING.md — Vitest and React Testing Library setup

## Also available, not auto-loaded

`.claude/context/README.md` (project landing page), `QUICKSTART.md` (human
onboarding walkthrough), and `IMPLEMENTATION_SUMMARY.md` (historical snapshot
of past implementation work) live in the same directory but aren't imported
above — they're human-oriented or historical rather than durable working
instructions.
