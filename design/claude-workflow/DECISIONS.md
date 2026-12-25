# claude-workflow page: decisions

Issue #16. No direction is picked yet: both are finished pages, and nothing is at `/claude-workflow/` until the owner chooses.

## The brief

A visitor should understand in five seconds that Claude Code works a GitHub board by itself, in thirty that it does so under rules that can stop it, and never think it is let loose.

## Directions

**A. Signals** (`a-signals.html`), recommended.
- *The idea:* the budget has four verdicts, GO, SMALL, WRAP and STOP. A British four-aspect railway signal has four: green, double yellow, yellow, red. Signals are what lets trains run with nobody watching, so the page is one. Lamp order and the double yellow are the real ones.
- *Live:* two sliders drive the signal with the sprint's real lines; the guard hook's own file judges any git command typed into it; 197 commits can be read one by one.
- *Motion:* a lamp test on load (0.7 s), lamps change colour in 220 ms. Reduced motion: no lamp test, no transitions.
- *Weight:* 145 KB. *Risk:* it says less about how an issue is built.

**B. The timetable** (`b-timetable.html`)
- *The idea:* one real sprint, minute by minute, in the colour of the sky over Toronto at each hour. Each rule is printed at the minute it acted.
- *Live:* the same guard and budget line, placed where they happened. *Motion:* none but the sticky hours.
- *Weight:* 123 KB. *Risk:* long (about 12,000 px on a desktop, 17,000 on a phone), and its rows are issue titles written for developers.

## Where the figures come from

- The commits: `git log` of the public branch `sprint/2026-12-24-0619` of TC6IDM/Multi-MP3, 24 December 01:27 to 25 December 03:54. 197 commits name an issue, 193 different ones.
- Costs, checkpoints (11:20 at 96%, 14:29 with the week at 97%) and the permission question at 01:34: pull request 270 there.
- 55 versions since 19 November: the version numbers in the library's own commit subjects, up to 0.40.0.
- `kit/guard-rules.js` is the hook's file, unchanged. `kit/verdict.js` holds the budget lines without the parts that read usage.

## 2026-12-25, after a fresh review
- The guard answers with one plain sentence, and the hook's own words under it.
- 97% of the week is said to be one point short of the line, which it was; the sliders show the same line.
- A lamp can be picked by tapping near it, and on a phone its text stays on screen.

## 2026-12-25, the pick
- **The owner picked A, signals.** It is `/claude-workflow/` now. `kit/` moved there, and the mock-ups read it from there.
