# TC6IDM.github.io: the portfolio

A public GitHub Pages site that shows four projects behind a home page:
**Ride The Bus** (a card game for Stake Engine) at `/ride-the-bus/`, **PTrainr**
(a training app for coaches and clients, web + Android + iOS) at `/ptrainr/`,
**Multi-MP3** (a playlist keeper) at `/multi-mp3/` and **claude-workflow** (the
rules Claude Code works under) at `/claude-workflow/`. Served at
https://tc6idm.github.io/.

The source of Ride The Bus and PTrainr is **private**; Multi-MP3 and
claude-workflow are public repos. This one is **public**: everything committed
here is readable by anyone, forever (git history keeps what a later commit
deletes).

## Standing rules

1. **Commits** (the owner's words, 2026-11-15): *"Fable may commit and push on
   `fable/*` branches in the site repo, never `main`."* Any other session asks
   before committing or pushing, every time. Nothing ever force-pushes, and
   nothing merges: the owner merges, and the merge publishes.
2. **Nothing private reaches this repo.** Never copy source, docs, issue text,
   or files out of `Ride-The-Bus-monorepo` or `PTrainer` wholesale. Never:
   - a secret, a `.env*`, a Firebase or Google client file (PTrainer's root has
     several), a token, a live Stake session ID or Studio link;
   - Ride The Bus's published books, `library/`, `RGS_TEST_PLAN.md`, anything
     in `licence-evidence/`;
   - **any real person or health data from PTrainr**: every PTrainr image comes
     from a seeded demo account with invented names, meals and measurements,
     captured against local dev, never production.
   Check every staged file before a commit; a doubt is a stop, not a guess.
3. **Every image of a product is captured from the real product**, never drawn
   or generated to look like it (the same rule as Ride The Bus's lobby tile).
   Decorative art made for the site is fine and is labelled as such in its
   commit.
4. **The figures are the published ones.** Ride The Bus's RTP, ceilings and
   rules come from its `FAMILY_RULES` / CLAUDE.md as of the capture date, and
   the page says they are a game in development. Nothing reads as an offer to
   bet: this is a portfolio about building a game, not a casino advert. No
   "pays", no "bonus", no calls to play for money.
5. **No build step unless one is earned.** Plain HTML, CSS and JS first. Any
   external script comes from cdnjs / jsDelivr / unpkg at an exact version.
6. **Phone first, both colour schemes, reduced motion respected**, at 375,
   768, 1280 and 1920 wide. First load of a project page under 3 MB; video is
   lazy, muted, has a poster frame and a text alternative.

## How work is tracked

The home page, what the pages share, and this repo's tooling have their issues
**here**, on the Portfolio board: https://github.com/users/TC6IDM/projects/8.
The two product pages' issues stay on the **source** repos' boards, not here:
- Ride The Bus: epic TC6IDM/Ride-The-Bus#39 (hosting #40 is decided: this
  repo), page #41, media #42, payout explainer #43, design gallery #44,
  deploy #45, demo decision #46. Board: https://github.com/users/TC6IDM/projects/3
- PTrainr: TC6IDM/PTrainer#477. Board: https://github.com/users/TC6IDM/projects/2

A commit here names the issue it serves (`… (TC6IDM/Ride-The-Bus#41)`). The
issues are private; their numbers in a public commit message are fine, their
contents are not.

## The GitHub profile page is looked after from here too

`TC6IDM/TC6IDM` (public; checked out beside this repo) is the owner's GitHub profile: `README.MD` and the pictures
it shows from `assets/` (wordmark, buttons, tech stack, project screenshots, each in a light and a dark version). It
has no workflow of its own, on purpose (the owner, 2026-12-25): a session here works on it, the README and the
assets both, so the profile and this site keep saying and looking the same.
- Its issues go in this repo, on the Portfolio board.
- The rules above hold there: nothing private, real captures, published figures, a branch and a PR, ask before each
  commit and push, the owner merges.
- **Never edit `Andrew_Tissi_Resume.pdf`**: the owner's job-search repo makes it and updates it there. When it
  changes, check that the README and this site still agree with it (jobs, dates, degree).

## How a page is designed: the `site-design` skill

The Ride The Bus overhaul's method (capture, audit, two or three directions as
playable pages, the owner picks, build in sections, record what was passed on),
adapted for web pages. Read `.claude/skills/site-design/SKILL.md` before any
design work. It names the design skills to use at each step; they are copied
into `.claude/skills/` locally and gitignored.

## Layout

```
index.html             the home page: who, and a door to each of the four projects
ride-the-bus/          the Ride The Bus page and its assets
ptrainr/               the PTrainr page and its assets
multi-mp3/             the Multi-MP3 page, its captures, and the app's own rules in kit.js
claude-workflow/       the claude-workflow page; kit/ holds the guard's and the budget's own rules
assets/                shared: fonts, the site's own CSS and JS
design/                direction mock-ups and DECISIONS.md (published too: it is part of the story)
captures-raw/          unedited captures (gitignored)
```

## Shared workflow library (claude-workflow)

The issue, Inbox and sprint scripts, the commit guard hook, their tests are **not written in this repo**: they come from the owner's `claude-workflow` repo (https://github.com/TC6IDM/claude-workflow, public) and are copied in by its `sync.mjs`. `.claude/workflow.lock.json` says which version this repo has.

- **Synced files (never edit them here):** `.claude/skills/site-issues/*.mjs` except `config.mjs`, `.claude/skills/site-sprint/*.mjs`, the `SKILL.md` files (generated, `site-workflow-sync` and `site-new-skill` included), `.claude/hooks/guard*.mjs`, `.claude/hooks/permission*.mjs`, `.claude/hooks/repo.mjs`, `.claude/hooks/stay-awake.mjs`, `.claude/tests/*.test.mjs`. A hand edit is overwritten by the next sync, and `node <claude-workflow>/sync.mjs . --check` fails on it.
- **This repo's own files (edit freely, a sync never touches them):** `.claude/skills/site-issues/config.mjs` (repo, board, milestones, labels, names), `.claude/skills/site-issues/SKILL.repo.md` and `.claude/skills/site-sprint/SKILL.repo.md` (the repo-specific half of each SKILL.md: change these, then sync to regenerate `SKILL.md`).
- **To change how the shared system behaves** (a script bug, a new sprint flag, a guard rule, shared SKILL text): change it in `claude-workflow`, not here. There: edit and `npm test`; then the `site-workflow-sync` skill (`sync-all.mjs`) releases it: a sync PR in every repo, merged, and every local checkout pulled, on the owner's standing yes, without asking (2026-12-24) (a merge to `main` may deploy). Fixing it only in this repo would be lost on the next sync, and the other repos would never get it.
- **To change only what is specific to this repo** (a label, a milestone, the Project number, the checks a sprint runs, the repo's rules in the SKILL text): edit `config.mjs` or the `SKILL.repo.md` file here. No library change.
- **Something in a shared skill or script wrong, missing or slow?** Fix it in `claude-workflow` yourself, without being asked, and release it when it is ready. How, and what still needs a yes (anything that loosens a guard, a permission or a "never"): the `site-workflow-sync` skill, "The library improves itself". Never patch the synced copy here except as a throwaway test, and revert it.
- **Behind?** `node <path to claude-workflow>/sync.mjs . --check` says whether this repo's synced files match the library. Run it before starting a sprint on a long-idle repo, and after pulling the library.
- **Claude's memory is in this repo**, one folder per person: `docs/claude-memory/<login>/`. If this session's memory folder is anywhere else, say so and offer the set-up in `docs/claude-memory/README.md`. Everyone who can see the repo can read it: nothing private goes in.
- **claude-workflow is public: nothing about this repo's users, secrets, data or private details goes into it (files, issues, PRs or commit messages). This repo's own values stay in its config.mjs and SKILL.repo.md files. Describe a problem by its shape.**
- The first-time setup of another repo is in `claude-workflow`'s README ("Adding a repo").
