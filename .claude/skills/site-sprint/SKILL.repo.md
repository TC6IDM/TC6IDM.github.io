---
name: site-sprint
description: "Work The portfolio's GitHub issues one after another, unattended, for as long as the Claude usage budget allows: picks the next issue Claude can do alone, builds and commits it, and checkpoints (push, one PR, issue notes) before the 5-hour or weekly limit runs out. Use when asked to sprint, burn down the board, 'do as many issues as you can', or work until the limit."
---

# The portfolio sprint

<!-- shared -->

## In this repo

**What the sprint may not do, beyond the rules above:**
- Commit or push without the owner's yes for that sprint. CLAUDE.md, "Standing rules", 1, says who may commit and
  where; a sprint does not widen it.
- Merge. A merge to `main` publishes the site.
- Break CLAUDE.md's rules 2 to 4: nothing private, every product image from the real product, only published figures.
- Build a page whose direction the owner has not picked (the `site-design` skill, steps 4 and 5).
- Edit `ride-the-bus/play/` by hand. It is a built copy of the game's demo.

**Build and checks.** There is no build and no test suite. Serve the folder (`python -m http.server`) and look at
each changed page at 375, 768, 1280 and 1920 wide, in both colour schemes and with reduced motion: no console
errors, nothing off screen, a first load under 3 MB. What only a real phone or the live site can show:
`finish N --needs-live`.
