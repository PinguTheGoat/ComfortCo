# Centralize Claude Configuration Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Fold every Claude-related config, skill, and doc scattered across this repo (`.agents/skills/`, root `skills-lock.json`, `.claude/settings.local.json`, and 9 root-level markdown docs) into a single `.claude/` directory, with a new root `CLAUDE.md` tying it together.

**Architecture:** `.claude/` becomes the physical home for everything, because Claude Code only auto-discovers settings/skills/CLAUDE.md at fixed conventional paths it cannot be redirected from. Three sibling moves happen under it (`skills/`, `skills-lock.json`, `context/`), then a root `CLAUDE.md` is written that `@`-imports the 6 docs that are durable agent-relevant instructions, leaving the 3 human/historical docs present but un-imported.

**Tech Stack:** git (mv, add, commit) for history-preserving relocation; Bun scripts (`bun run lint` / `bun run format --check` / `bun run build`) already defined in `package.json` for verification; Claude Code's own `.claude/skills/*/SKILL.md`, `.claude/settings*.json`, and root `CLAUDE.md` `@import` conventions as the target format.

Full design context: `docs/superpowers/specs/2026-08-24-centralize-claude-config-design.md`.

## Global Constraints

- `.claude/` must remain the physical repo-root directory — Claude Code's discovery path for settings/skills is fixed and not configurable, so nothing here relocates `.claude/` itself, only moves things *into* it.
- `.claude/skills/**` (third-party skill packages) must never be edited or reformatted — `.claude/skills-lock.json` records a `computedHash` per skill; any content change invalidates it.
- `.env.local` / `.env.example` stay at repo root, untouched — out of scope, confirmed with user.
- No `.mcp.json` is created — none exists today, none is needed for this change.
- `.github/workflows/ci.yml` is not modified and must keep passing (`bun run lint`, `bun run format --check`, `bun run build`).
- Root must keep a `README.md` (thin stub) — confirmed with user, so GitHub's repo landing page isn't blank.

---

### Task 1: Relocate skills and the skill lockfile into `.claude/`, protect them from Prettier

**Files:**
- Move (plain `mv`, NOT `git mv` — source is currently untracked): `.agents/skills/` → `.claude/skills/`
- Move (plain `mv` — source is currently untracked): `skills-lock.json` → `.claude/skills-lock.json`
- Modify: `.prettierignore`
- Delete: `.agents/` (empty after the move)

**Interfaces:**
- Consumes: nothing (first task).
- Produces: `.claude/skills/{frontend-design,vercel-react-best-practices,anti-ui-slop,ui-design,ui-radar}/` and `.claude/skills-lock.json`, both relied on by Task 4's integration check.

Note on `mv` vs `git mv`: `git status` currently shows `.agents/` and `skills-lock.json` as untracked (`??`). `git mv` requires the source to already be tracked, so it will fail here — use plain `mv`, then `git add` the new location.

- [ ] **Step 1: Move the skills directory and the lockfile**

```bash
mv .agents/skills .claude/skills
mv skills-lock.json .claude/skills-lock.json
rmdir .agents
```

- [ ] **Step 2: Confirm the move landed correctly**

```bash
ls .claude/skills
git status --short
```

Expected: `ls` lists `frontend-design`, `vercel-react-best-practices`, `anti-ui-slop`, `ui-design`, `ui-radar`. `git status --short` shows `.claude/skills/` and `.claude/skills-lock.json` as untracked (`??`), `.agents` no longer listed at all, and no other files touched.

- [ ] **Step 3: Confirm the problem — Prettier would currently reformat third-party skill files**

```bash
bunx prettier --check .claude/skills
```

Expected: exits non-zero and lists files under `.claude/skills` as needing formatting. This confirms the files are currently exposed to reformatting, which would silently invalidate the `computedHash` values recorded in `.claude/skills-lock.json`.

**Always use `bunx prettier --check` directly, never `bun run format --check`, anywhere in this plan.** The `format` script in `package.json` is `prettier --write .`; appending `--check` produces `prettier --write . --check`, and `--write` wins — it silently rewrites files instead of just reporting. On a checkout with CRLF line endings (this repo's actual state on Windows: `core.autocrlf=true`, no `.gitattributes`) that mutates the entire tree — confirmed by hitting this during setup, where it rewrote 104 files repo-wide. `bunx prettier --check` calls Prettier directly with no `--write`, so it only ever reports.

- [ ] **Step 4: Exclude `.claude/skills` from Prettier**

Edit `.prettierignore` (currently 7 lines: `node_modules`, `dist`, `.output`, `.vinxi`, `pnpm-lock.yaml`, `package-lock.json`, `routeTree.gen.ts`) to add:

```
node_modules
dist
.output
.vinxi
pnpm-lock.yaml
package-lock.json
routeTree.gen.ts

# Third-party skill packages are content-hashed in .claude/skills-lock.json; formatting would invalidate the hashes
.claude/skills
```

- [ ] **Step 5: Confirm the fix**

```bash
bunx prettier --check .claude/skills
```

Expected: exits 0 ("All matched files use Prettier code style!" or equivalent) — nothing under `.claude/skills` listed. Same rule as Step 3 — `bunx prettier --check`, never `bun run format --check`.

- [ ] **Step 6: Commit**

```bash
git add .claude/skills .claude/skills-lock.json .prettierignore
git commit -m "Move .agents/skills and skills-lock.json into .claude/"
```

---

### Task 2: Relocate the 9 root docs into `.claude/context/`, fix the one broken cross-link, add a root README stub

**Files:**
- Move (`git mv` — these ARE tracked): `README.md`, `CONTRIBUTING.md`, `ARCHITECTURE.md`, `DEPLOYMENT.md`, `API_INTEGRATION.md`, `IMPLEMENTATION_SUMMARY.md`, `PROJECT_STRUCTURE.md`, `QUICKSTART.md`, `TESTING.md` → `.claude/context/`
- Modify: `.claude/context/ARCHITECTURE.md` (lines 338-340, post-move)
- Create: `README.md` (new thin stub at root)

**Interfaces:**
- Consumes: nothing new from Task 1 (independent file set).
- Produces: `.claude/context/{README,CONTRIBUTING,ARCHITECTURE,DEPLOYMENT,API_INTEGRATION,IMPLEMENTATION_SUMMARY,PROJECT_STRUCTURE,QUICKSTART,TESTING}.md`, all consumed by Task 3's `@import` lines and Task 4's integration check. Also produces root `README.md` (stub), consumed by Task 4.

Only one cross-link needs fixing. Grepping the 9 docs for markdown links found exactly one file using `../` (a parent-relative path that was already wrong even at the old root location — `../README.md` from a root-level file points outside the repo entirely): `ARCHITECTURE.md` lines 338-340. Every other internal link already uses `./Filename.md`, which stays correct once all 9 files move together as siblings.

- [ ] **Step 1: Move the docs**

```bash
mkdir -p .claude/context
git mv README.md CONTRIBUTING.md ARCHITECTURE.md DEPLOYMENT.md API_INTEGRATION.md IMPLEMENTATION_SUMMARY.md PROJECT_STRUCTURE.md QUICKSTART.md TESTING.md .claude/context/
```

- [ ] **Step 2: Confirm the problem — the stale `../` links in ARCHITECTURE.md**

```bash
grep -n '](\.\./' .claude/context/ARCHITECTURE.md
```

Expected: 3 matches — lines 338-340, e.g. `[README.md](../README.md)`, `[CONTRIBUTING.md](../CONTRIBUTING.md)`, `[QUICKSTART.md](../QUICKSTART.md)`.

- [ ] **Step 3: Fix the links**

In `.claude/context/ARCHITECTURE.md`, replace:

```markdown
For implementation details, see:

- [README.md](../README.md) - Feature overview
- [CONTRIBUTING.md](../CONTRIBUTING.md) - Development guide
- [QUICKSTART.md](../QUICKSTART.md) - Getting started
```

with:

```markdown
For implementation details, see:

- [README.md](./README.md) - Feature overview
- [CONTRIBUTING.md](./CONTRIBUTING.md) - Development guide
- [QUICKSTART.md](./QUICKSTART.md) - Getting started
```

- [ ] **Step 4: Confirm the fix, and that no other doc regressed**

```bash
grep -rn '](\.\./[A-Za-z_]*\.md)' .claude/context/
```

Expected: no output (no remaining `../`-style links to a sibling doc anywhere in `.claude/context/`).

- [ ] **Step 5: Create the root README stub**

Create `README.md` at repo root (this path is now free — the original moved in Step 1):

```markdown
# ComfortCo

A modern e-commerce platform for premium comfort wear and lifestyle products, built with TanStack Router, React Query, and Tailwind CSS.

Full documentation: [`.claude/context/README.md`](.claude/context/README.md)
```

- [ ] **Step 6: Verify final state**

```bash
ls .claude/context
test -f README.md && echo "root README present"
test -f CONTRIBUTING.md && echo "BUG: CONTRIBUTING.md still at root" || echo "OK: CONTRIBUTING.md moved"
```

Expected: `ls .claude/context` lists all 9 filenames; root README present; `OK: CONTRIBUTING.md moved` (confirming no stub was accidentally left for files other than README).

- [ ] **Step 7: Commit**

```bash
git add README.md CONTRIBUTING.md ARCHITECTURE.md DEPLOYMENT.md API_INTEGRATION.md IMPLEMENTATION_SUMMARY.md PROJECT_STRUCTURE.md QUICKSTART.md TESTING.md .claude/context/
git commit -m "Move project docs into .claude/context/, fix stale links, add root README stub"
```

---

### Task 3: Write the root CLAUDE.md

**Files:**
- Create: `CLAUDE.md` (repo root — required location for Claude Code auto-discovery)

**Interfaces:**
- Consumes: the exact paths Task 2 produced (`.claude/context/ARCHITECTURE.md`, `PROJECT_STRUCTURE.md`, `CONTRIBUTING.md`, `TESTING.md`, `DEPLOYMENT.md`, `API_INTEGRATION.md`) — each is referenced by an `@`-import line and must exist at exactly that path.
- Produces: root `CLAUDE.md`, checked by Task 4.

Content grounded in the actual repo (package.json scripts/deps, README/ARCHITECTURE/CONTRIBUTING as read during design): React 19 + TypeScript, TanStack Start/Router/Query, Tailwind v4 + shadcn/ui, Vite 7, Bun, Cloudflare Pages deploy.

- [ ] **Step 1: Write CLAUDE.md**

```markdown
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
```

- [ ] **Step 2: Verify every `@import` target exists**

```bash
for f in PROJECT_STRUCTURE.md CONTRIBUTING.md ARCHITECTURE.md API_INTEGRATION.md DEPLOYMENT.md TESTING.md; do
  test -f ".claude/context/$f" && echo "OK: $f" || echo "MISSING: $f"
done
```

Expected: six `OK:` lines, no `MISSING:` lines.

- [ ] **Step 3: Commit**

```bash
git add CLAUDE.md
git commit -m "Add root CLAUDE.md importing centralized context docs"
```

---

### Task 4: Final integration verification

**Files:** none (verification only, no changes expected).

**Interfaces:**
- Consumes: the complete result of Tasks 1-3.
- Produces: nothing — this task either confirms the refactor is complete and correct, or surfaces a gap to fix before considering the plan done.

- [ ] **Step 1: Confirm no Claude-related state remains outside `.claude/` (other than the two required root files)**

```bash
ls -la
```

Expected: no `.agents` directory; no `skills-lock.json` at root; none of `CONTRIBUTING.md`, `ARCHITECTURE.md`, `DEPLOYMENT.md`, `API_INTEGRATION.md`, `IMPLEMENTATION_SUMMARY.md`, `PROJECT_STRUCTURE.md`, `QUICKSTART.md`, `TESTING.md` at root. Root shows exactly `CLAUDE.md` and `README.md` (stub) as the two Claude/doc-related files, plus the untouched app files (`src/`, `package.json`, `.env*`, etc.).

- [ ] **Step 2: Confirm `.claude/` holds everything**

```bash
ls .claude
ls .claude/skills
ls .claude/context
```

Expected: `.claude` contains `settings.local.json`, `skills-lock.json`, `skills/`, `context/`. `.claude/skills` contains the 5 skill directories. `.claude/context` contains the 9 moved docs.

- [ ] **Step 3: Run the verification pipeline, scoped to what this plan can control**

```bash
bun run lint
bunx prettier --check CLAUDE.md README.md
bun run build
```

Expected: `bun run lint` and `bun run build` exit 0. `bunx prettier --check CLAUDE.md README.md` exits 0 (both are freshly written by this plan, so they should already be clean).

Do **not** run `bun run format --check` (mutates via `--write`, see Task 1 Step 3) and do not gate this task on formatting `.claude/context/**` or `.claude/skills/**`: the moved docs keep whatever line endings they already had on disk (a plain move never touches file content), and `.claude/skills/**` is deliberately excluded from Prettier entirely (Task 1). Neither is a regression this plan introduces.

This repo has a pre-existing, unrelated baseline issue confirmed during setup: `bun run lint` fails on CRLF line endings repo-wide (`core.autocrlf=true`, no `.gitattributes`), affecting `.ts`/`.tsx`/`.js`/`.cjs` files. This plan touches none of those, so `bun run lint`'s result here should be identical to the pre-refactor baseline — not better, not worse. If it reports *new* failures in files this plan actually touched or created, that's a real regression; if it reports the same pre-existing failures as before Task 1 started, that's expected and not a blocker (confirmed with the user).

- [ ] **Step 4: Confirm git is clean**

```bash
git status
```

Expected: `nothing to commit, working tree clean` (Tasks 1-3 already committed everything; this task made no changes).

- [ ] **Step 5: No commit needed**

This task is verification-only. If Step 3 or Step 4 surfaces a problem, fix it as a normal amendment (new commit, not `--amend`) and re-run this task's checks before considering the plan complete.
