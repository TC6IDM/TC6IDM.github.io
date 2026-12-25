# Multi-MP3 page: directions

2026-12-25. Issue TC6IDM.github.io#15. Two finished pages with the real captures; the owner picks one, and it becomes `/multi-mp3/`.

| | Idea | The live thing | For | Against |
|---|---|---|---|---|
| **A, level** (`a-level.html`), recommended | The volume levelling: twelve songs as stacks of 1.5 dB blocks that settle on one line | Level them, hear them, move the target, press a song for its numbers | Understood at a glance, and you can hear it. Nothing else on the site looks like it | The levelling is one feature of several |
| **B, the folder** (`b-folder.html`) | The page is one of the app's folders: seven numbered files, each in a cover's colours | Move a song's length and watch the match judge change its mind; a player bar moves through the page | Shows more of the app in order | Louder, and the judge takes a moment to read |

## What is real
- The captures are the current app on an invented library. The run is simulated events through the app's own handler: nothing was downloaded. The covers are decorative art drawn for the demo.
- `kit.js` holds the app's own rules. The levelling matches its Python in 1,260 cases; the match scores shown match it too (the tie-break for view counts, up to 0.03, is left out).
- The songs, their loudness and the uploads are invented.

## Set aside
- "Dark room" and "dense tiles", dealt by the design library: the first is every music app, the second hides what the app does.
- The word MP3 as a promise: new songs are saved as .m4a by default, so the copy says "songs".

## 2026-12-25, after a fresh review
- Blocks are counted from the chosen level, so only a song held back by its loudest moment stops short of the line.
- The text about a run says what the clip shows, and that Apple Music shares YouTube's pace, as the app does.
- The pages describe the app as it is in its open pull request (Multi-MP3#270): Apple Music and m4a files. Publish the picked page after that one is merged.

## 2026-12-25, the pick
- **The owner picked A, level.** It is `/multi-mp3/` now. Its pictures and `kit.js` moved there, and both mock-ups read them from there.

## 2026-12-25, evening: the app's redesign
- Multi-MP3#270 redesigned the app's screens after the first captures. Every picture and clip in `/multi-mp3/img/` was taken again from its commit 2e5979c, on the same invented library.
- The levelling and match scores in `kit.js` did not change. The page now says that near misses can be picked by hand, and gives the test count of that commit (1,115, written as "more than 1,100").
