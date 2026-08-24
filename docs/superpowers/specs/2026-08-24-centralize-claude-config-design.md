# Centralize Claude Configuration — Design

## Context

The repo currently has Claude/AI-agent-related state spread across three places:

- `.claude/settings.local.json` — Claude Code's own settings, already at its required
  location, committed since the initial `comfortco` commit.
- `.agents/skills/` + root `skills-lock.json` — five skills (`frontend-design`,
  `vercel-react-best-practices`, `anti-ui-slop`, `ui-design`, `ui-radar`) installed today
  by an external, unidentified skill-installer tool. These are explicitly cross-agent
  (e.g. `anti-ui-slop`'s own SKILL.md metadata: "Designed for Claude Code, Codex, Cursor,
  and GitHub Copilot"), not Claude-exclusive. Both paths are untracked as of this design.
- Nine root-level markdown docs (`README.md`, `CONTRIBUTING.md`, `ARCHITECTURE.md`,
  `DEPLOYMENT.md`, `API_INTEGRATION.md`, `IMPLEMENTATION_SUMMARY.md`,
  `PROJECT_STRUCTURE.md`, `QUICKSTART.md`, `TESTING.md`) — general project
  documentation, cross-linking each other, with no CLAUDE.md tying them together.

There is no CLAUDE.md anywhere in the repo, no `.mcp.json`, and no Claude/Anthropic
values in `.env.example` / `.env.local` (those hold only generic Vite app config).

Goal: fold all of this into a single unified directory, per explicit user decisions
below, so Claude Code has one coherent, consolidated context.

## Decisions made during brainstorming

1. **Cross-agent skills fold in anyway.** `.agents/skills/` and `skills-lock.json` move
   into the unified directory despite being cross-agent content, accepting that whatever
   external installer wrote them today will no longer find them at their expected path.
2. **CLAUDE.md gets scaffolded** with real project content pulled from the existing docs
   (none exists today — nothing to "relocate", so this is new).
3. **`.env.local` / `.env.example` stay at root, untouched.** They hold no Claude-specific
   values today; Vite requires them at root (or a configured `envDir`) to auto-load.
4. **All 9 root docs move into `.claude/`, including README.md and CONTRIBUTING.md** —
   maximum centralization, accepting that GitHub's root-only conventions for those two
   files (homepage rendering, PR/issue "Contributing" prompts) no longer apply, except:
5. **Root keeps a thin README.md stub** (title + one-line description + pointer to the
   real file) so GitHub's landing page and a fresh clone aren't blank. No stub for the
   other 8 docs, including CONTRIBUTING.md.

## Design

### Final directory layout

```
CLAUDE.md                          NEW — root (required location), overview + @imports
README.md                          NEW thin stub — title + pointer
.claude/
├── settings.local.json            unchanged, already here
├── skills-lock.json                moved from repo root
├── skills/                         moved from .agents/skills/ (git mv, contents untouched)
│   ├── frontend-design/
│   ├── vercel-react-best-practices/
│   ├── anti-ui-slop/
│   ├── ui-design/
│   └── ui-radar/
└── context/                        moved from repo root (git mv)
    ├── README.md
    ├── CONTRIBUTING.md
    ├── ARCHITECTURE.md
    ├── DEPLOYMENT.md
    ├── API_INTEGRATION.md
    ├── IMPLEMENTATION_SUMMARY.md
    ├── PROJECT_STRUCTURE.md
    ├── QUICKSTART.md
    └── TESTING.md
```

`.agents/` is removed once `skills/` is relocated out of it (it contains nothing else).

**Why `.claude/` is the physical root, not a new custom folder name:** Claude Code only
auto-discovers settings, project skills, and CLAUDE.md at fixed conventional paths
(`.claude/settings*.json`, `.claude/skills/*/SKILL.md`, root `CLAUDE.md`) — these are not
configurable. So the only way to get genuine centralization Claude Code actually respects
is to make `.claude/` the unified home and nest everything else into it.

**Side effect worth noting:** moving skills to `.claude/skills/` makes them natively
discoverable by Claude Code for the first time — today, sitting under `.agents/`, Claude
Code doesn't read them at all; only whatever cross-agent tool looks for `.agents/` does.

### File moves

| From | To |
|---|---|
| `.agents/skills/frontend-design/` | `.claude/skills/frontend-design/` |
| `.agents/skills/vercel-react-best-practices/` | `.claude/skills/vercel-react-best-practices/` |
| `.agents/skills/anti-ui-slop/` | `.claude/skills/anti-ui-slop/` |
| `.agents/skills/ui-design/` | `.claude/skills/ui-design/` |
| `.agents/skills/ui-radar/` | `.claude/skills/ui-radar/` |
| `skills-lock.json` | `.claude/skills-lock.json` |
| `README.md` | `.claude/context/README.md` (+ new thin stub left at root) |
| `CONTRIBUTING.md` | `.claude/context/CONTRIBUTING.md` |
| `ARCHITECTURE.md` | `.claude/context/ARCHITECTURE.md` |
| `DEPLOYMENT.md` | `.claude/context/DEPLOYMENT.md` |
| `API_INTEGRATION.md` | `.claude/context/API_INTEGRATION.md` |
| `IMPLEMENTATION_SUMMARY.md` | `.claude/context/IMPLEMENTATION_SUMMARY.md` |
| `PROJECT_STRUCTURE.md` | `.claude/context/PROJECT_STRUCTURE.md` |
| `QUICKSTART.md` | `.claude/context/QUICKSTART.md` |
| `TESTING.md` | `.claude/context/TESTING.md` |

Skill directory contents (`SKILL.md`, `reference/`, `rules/`, `agents/openai.yaml`, etc.)
move as-is — no internal edits — to avoid invalidating the `computedHash` values recorded
per-skill in `skills-lock.json`.

### New files

- **Root `CLAUDE.md`**: project overview (name, stack, structure) synthesized from the
  moved docs, using `@.claude/context/<file>.md`-style imports for the 6 docs that are
  durable, agent-relevant instructions: ARCHITECTURE.md, PROJECT_STRUCTURE.md,
  CONTRIBUTING.md, TESTING.md, DEPLOYMENT.md, and API_INTEGRATION.md. The remaining 3
  moved docs are intentionally left un-imported (still present and readable under
  `.claude/context/`, just not always loaded into Claude's context): README.md (human
  landing page, superseded by CLAUDE.md's own overview), QUICKSTART.md (human
  onboarding steps, not agent instructions), and IMPLEMENTATION_SUMMARY.md (a historical
  snapshot of past work, not durable guidance). This split is a judgment call the
  implementer can revisit.
- **Root `README.md` stub**: ~4 lines — project title, one-line description, link to
  `.claude/context/README.md` for the full document.

### Reference updates required

- Rewrite cross-links between the 9 moved docs. They move together as siblings under
  `.claude/context/`, so links between each other keep the same relative form; any link
  that currently points at root-level things outside the doc set (e.g. back to
  `package.json`, `src/`, badge images, or the repo root itself) needs a `../../` prefix
  added to stay correct from the new depth.
- `.prettierignore`: add `.claude/skills` — `bun run format` runs `prettier --write .`
  with no existing exclusion for that path, and would silently reformat third-party skill
  files, invalidating the `computedHash` values in `skills-lock.json`. (`.claude/context`
  and root `CLAUDE.md` are left formattable; they're actively maintained content, not
  hashed third-party packages.)
- Confirmed via grep — **no changes needed** in: `package.json`, `eslint.config.js`
  (file-scoped to `**/*.{ts,tsx}` only, never touches markdown/JSON), `vercel.json`,
  `wrangler.jsonc`, `.github/workflows/ci.yml`, `tsconfig.json`, `.gitignore`. None
  reference the moved paths or filenames.

## Accepted trade-offs / risks

- **External skill installer will lose track of its install.** Whatever tool wrote
  `.agents/skills/` + root `skills-lock.json` minutes before this design was written
  assumes those exact paths. It is not identified anywhere in this repo (not in
  `package.json`, no config file found), so it cannot be reconfigured as part of this
  change. Running that tool again later will likely either fail to find its previous
  install or recreate a fresh `.agents/skills/` from scratch, alongside the relocated
  copy. This was surfaced and explicitly accepted.
- **GitHub root conventions partially broken.** `CONTRIBUTING.md` and the other 7 docs
  (besides README) have no root stub, so GitHub's automatic "Contributing guidelines"
  linking from issues/PRs will no longer trigger. Explicitly accepted.
- **`skills-lock.json` has no explicit path field** — it only records `source`,
  `sourceUrl`/`skillPath`, `sourceType`, and content hashes per skill name; install
  location is convention-based, not stored. So the move itself requires no edits to this
  file's contents, only its location.

## Out of scope (confirmed)

- `.env.local` / `.env.example` — stay at root, untouched. No Claude-specific content
  exists today.
- No `.mcp.json` exists; none is being introduced by this change.
- `.github/workflows/ci.yml` — untouched; contains no Claude references and doesn't
  reference any of the moved paths.
