# Decision log: the site

One read-only pass on 2026-12-25 (issue #11) over the home page, `ride-the-bus/` and `ptrainr/`, at 1440, 1280, 768, 390 and 375 wide, in both colour schemes. Read by eye, with the `avoid-ai-design` scanner and `design-taste-frontend`'s linter and browser inspector. The tools are hints: a finding is listed only when it was also seen on the page.

## Settled: leave alone

- **Ride The Bus is direction C, the equation, with B's route bar** (`design/ride-the-bus/DECISIONS.md`). The blinds, the still solver, the demo-money captions and "Built by one person" are the owner's calls.
- **PTrainr is direction C, the wall of screens** (`design/ptrainr/DECISIONS.md`). "Set n of 6" is the owner's pick from A, so the scanner's "eyebrow" finding does not apply: it is the page's progress, not decoration. The accent blue is the product's own, so "default indigo" does not apply either.
- **The two-line PTrainr headline in two colours** is the page's one claim, coach and client, and stays.
- **The Ride The Bus title on three lines** is the logo's own stack.
- `ride-the-bus/play/` is a built copy of the game. `design/` keeps passed-over directions on purpose.
- Weight is healthy: first load is 162 KB (home), 1,016 KB (Ride The Bus), 601 KB (PTrainr), against the 3 MB rule. No console errors, nothing off screen at 375.

## Findings

| # | Page | Finding | Measured | Goes to |
|---|---|---|---|---|
| 1 | Home | Says "Two projects"; two public projects are missing | 2 of 4 | #17 |
| 2 | Home | Two equal cards under a name: any portfolio's silhouette. Nothing says who made it or what they do | 87 words, 1.4 screens | #17 |
| 3 | Home | The PTrainr picture is a whole desktop page at 570 px wide, so no word in it can be read | text about 4 px | #17 |
| 4 | Ride The Bus | Every still and clip is the November game: the mode picker, bar, How to Play and board have all changed | 12 stills, 6 clips | #12 |
| 5 | Ride The Bus | Craft section: a phone clip twice as tall as its neighbours leaves two holes in the grid | about 210 px each at 1280 | #12 |
| 6 | Ride The Bus | Type sizes have drifted | 18 sizes; about 8 are needed | #12 |
| 7 | Ride The Bus | Nothing shows a screen reader, keyboard, reduced-motion or language side of the game, which is much of the work since November | 1 line of copy | #12 |
| 8 | PTrainr | Four sections in a row share one layout: words on one side, two phones on the other | sets 3 to 6 | #13 |
| 9 | PTrainr | The calendar section shows two nearly identical months | 2 pictures, 1 idea | #13 |
| 10 | PTrainr | The coach's side, half the product, is one unreadable desktop picture | 1 of 6 sets | #13 |
| 11 | PTrainr | The same soft shadow under everything | 44 elements | #13 |
| 12 | PTrainr | Frosted bar, dashed "coming" buttons, monospace tags: borrowed habits, not the product's | 1, 2 and 5 | #13 |
| 13 | PTrainr | Nothing moves in an app whose point is ticking a set off | 0 clips | #13 |
| 14 | PTrainr | Programs, supersets, check-ins, warm-up sets and the recap are not mentioned | 0 of 5 | #13 |
| 15 | All | Bar and footer links are under the 24 px minimum target height | 18 to 21 px | #12, #13, #17 |

## Watch for

- The pages load the fonts of the home and Ride The Bus pages from Google. PTrainr serves its own. A page that serves its own fonts makes no request to a third party.
- The inspector counts a headline that is stacked on purpose as a failure. Read the picture before obeying it.

## What became of the findings (2026-12-25, #22)

Each one was looked at again on the finished pages.

| # | Result |
|---|---|
| 1, 2, 3 | Fixed in #17: four doors, the maker's name and trade, and product pictures large enough to read |
| 4, 5, 7 | Fixed in #12: every still and clip is the current game, the craft grid has no holes, and languages, less motion and reading aloud are shown |
| 6 | Mostly fixed in #12: 18 sizes are now 10 or 11 at any one width. The rest are the live figures and the chart's own labels; left alone |
| 8 to 14 | Fixed in #13: six sets with different layouts, one calendar, the coach's side in four pictures, 4 shadows where there were 44, no frosted bar, a clip of sets being ticked off, and copy for programs, supersets, check-ins, warm-ups and the recap |
| 15 | Fixed on every page: nothing outside a sentence is under 24 px |

## The accessibility, worst-case and phone pass (#22)

Checked on all five pages: axe (WCAG 2.2 AA and best practice) at 375 and 1280 in both schemes; 320 wide; landscape; 200% zoom; text at 200%; wide text spacing; no script; no pictures.

| Page | What broke | Fix |
|---|---|---|
| claude-workflow | Lamps ran off the side at 320 wide | The column may shrink |
| claude-workflow | A list with a role that hid it from screen readers, and lamps read out by nothing | One slider: arrow keys, Home and End, and each commit is read by time, title and issue |
| claude-workflow, Ride The Bus, PTrainr | Text at 200% ran off a phone's side | Labels and long words wrap |
| PTrainr | With no pictures, the first set ran off the side and the descriptions were dark on dark | Columns may shrink; light text on the phone frames |
| PTrainr | The headline sat on a busy part of the wall | A stronger fade under it |
| PTrainr | In landscape, content could sit under a phone's notch | Side margins respect the notch, on every page |
| All | With script off, empty charts and buttons that did nothing | Hidden, with the words left in place |
| All | Tap flash, hover colours that stick after a tap, a wait for a double tap | Removed; a press now answers at once |

Contrast was measured on the pixels where axe could not tell, and passes. Not checked: a real phone, and a real screen reader.
