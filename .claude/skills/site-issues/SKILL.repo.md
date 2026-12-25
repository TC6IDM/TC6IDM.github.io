---
name: site-issues
description: "Log work on the portfolio site as GitHub issues in the house format: one parent per piece of work with a sub-issue per part, the label set, milestones and the Project board. Use whenever the owner mentions a feature, change, bug, idea, task or decision about The portfolio, when asked to go through the Inbox issue, and whenever anyone asks to work on, pick up, finish or close an issue."
---

# The portfolio's GitHub issues

Every repo-specific value (repo, Project number, milestones, labels, board fields) lives in `config.mjs` in this
folder; the scripts read it from there. The scripts themselves come from claude-workflow
(`.claude/workflow.lock.json` says which version).

## The repo is public

CLAUDE.md, "Standing rules", 2 to 4, holds for every issue, comment and PR too: nothing from the private source
repos, no secret or client file, no real person's data, and no screenshot that is not from a demo account.

<!-- shared -->

## In this repo

## Which board an issue goes on

CLAUDE.md, "How work is tracked", decides it. The home page, what the pages share and this repo's tooling: here. The
Ride The Bus and PTrainr pages: the source repo's own board. An idea for one of those pages left in this repo's Inbox
is logged there, and the Inbox gets no private detail back.

## Labels (every issue gets one of each group that applies)

| Group | Labels |
|---|---|
| Type | `type:epic` (parent), `type:feature`, `type:bug`, `type:task`, `type:research`, `type:decision` |
| Part | `platform:home` (`index.html`, what every page shares), `platform:ride-the-bus`, `platform:ptrainr`, `platform:tooling` (`.claude/`, `.github/`) |
| Area | `area:copy` `area:look` `area:media` `area:weight` `area:a11y` `area:devx` `area:docs` |
| Priority | `P0` broken for visitors now · `P1` next up · `P2` soon · `P3` nice to have |
| Size | `size:S` about one session · `size:M` two or three · `size:L` a week or more |
| Who | `who:claude` · `who:you` (a decision, an account, the owner's own words or files) · `who:together` (a real phone, the owner's accounts) |
| Status | `status:blocked` · `status:needs-decision` |

`inbox` is only for the pinned Inbox issue. Colours and descriptions are `LABELS` in `config.mjs`.

## Milestones

`Now`, then `Later` (`MILESTONES` in `config.mjs`).

## Titles and bodies

Titles: plain words, the outcome, part first on a sub-issue. A body says what a visitor sees today, what should
change (naming the real files), and **Done when** as `- [ ]` boxes. Say **Blocked by …** at the top when it is.
A decision issue lists the options and a recommendation.
