---
name: site-untangle
description: "Run one read-only untangle pass on an area of the portfolio site: read the area whole, write its decision log, and log each fix as an issue, changing no code. Use whenever someone works on an untangle issue, or asks to audit or untangle a file or area."
---

# Untangle pass

<!-- shared -->

## In this repo

**Decision logs:** `docs/decision-logs/<area>.md`. None is written yet; the first pass makes the folder.

**The parent issue:** none yet; the first pass makes it.

**When fixes happen:** when the area is next changed for another reason. Something broken for visitors is fixed on its own.

**Labels and milestones:** a tidy-up is `type:task`, `P3`, `Later`. A bug visitors hit is `type:bug`, `P1` or `P2`, `Now`. A question is `type:research`, `Later`.

**What to leave alone here:** `ride-the-bus/play/` (a built copy of the game's demo) and `design/` (the passed-over directions are kept on purpose).
