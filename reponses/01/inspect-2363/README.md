NOT CLEAR

# Inspector 2363: Réponses #01 format C (FR + EN), after the host-corner fix (2362)

Fresh inspector. I did not make these films. I inspected the 2 films on ceetyboy-media `cloud/2362-reponses-01-c-host-corner` (commit 2ad8e09):
`reponses/01/out/reponses-01-C-combine-fr-9x16.mp4` and `reponses-01-C-combine-en-9x16.mp4`, plus the README section « Board 2362 », `proof/2362/` and `stt-final-C-*.txt`. I compared against inspector 2359's notes (`cloud/2359-inspector-reponses-01-assembled`). Nothing was posted or sent.

**Verdict: NOT CLEAR, because of 1 finding (F-2, captions).** F-1 from 2359 (the host's face under the platform buttons) is **fixed**: measured in every frame. Everything else passes. The fix for F-2 is a caption-only re-render (same voice, timings, layout).

## The finding (fix task on the board, priority 1)
**F-2. Four captions still leave one word alone on the last line.** The task's check 3 asks for « no word alone on line 2 ». 2362 fixed the three 2359 listed (dates and numbers), but these four are still there, in both films:
| Film | Time | Caption as shown |
|---|---|---|
| FR | 0.4–2.4 s | « Ce sapin, tout Cotonou le / **filme.** » |
| FR | 18.3–22.0 s | « Il a même organisé le siège de / **Bembéréké.** » |
| EN | 0.4–2.4 s | « All of Cotonou is filming this / **tree.** » |
| EN | 17.7–20.8 s | « He even led the siege of / **Bembéréké.** » |

Proof: `proof/finding-F2-single-word-lines.jpg` (full-size caption areas: FR first caption, FR siege caption, EN first caption, EN siege caption). The first caption is the very first thing a viewer reads.
Fix: balance the caption lines in `src/compose-c.html` (CSS `text-wrap: balance` on the caption box works in the Playwright Chromium; or a non-breaking space before the last word of every caption), re-render the frames, re-mux with the same audio. Then check every caption change again at full size.

## F-1 (from 2359): fixed, measured in every frame
Method (mine, not the maker's): every frame of the game half of C was compared with the **same frame of the J film** (2307), which has the same top/bottom backgrounds and no host. The pixels that differ are the host (and the chip). From that mask I took the head (cap top to chin) per frame. Script `head-measure.py`, numbers per frame in `head-measure.json`. I then checked the edge cases by eye at 1:1.
| Freeze (source) | Frames with host (FR / EN) | Head top | Head right edge (max) | Chin (max) | Result |
|---|---|---|---|---|---|
| 2.0 s (bottom right, 0.65×) | 165 / 168 | y 1446 | x ≈ 933 (1:1 crop) | y ≈ 1655 | inside x ≤ 960, y ≤ 1670 |
| 7.5 s (bottom right, 0.65×) | 229 / 189 | y 1445 | x 934 | y ≈ 1655 | inside |
| 12.0 s (bottom left, 0.65×) | 156 / 150 | y 1445 | x 215 | y ≈ 1655 | inside |
| 14.0 s (bottom right, 0.5×) | 427 / 480 | y 1500 | x 950 | y 1655 (mask), ≈ 1660 by eye | inside |
- The fade in/out frames (0.35 s, small grow) stay in the same box: checked at 1:1 at FR 0.367, 9.133 and 22.433 s (`proof/fades-and-pointing-fr-1to1.jpg`). One automatic reading of 1676 at FR 22.433 s is the collar during the fade-out; the 1:1 crop shows the chin at ≈ 1655.
- The 2362 README's own numbers (x ≤ 951, y ≤ 1665) agree with mine.
- Every non-outro frame matched a J frame (mean error ≤ 2.5 / 255), so no frame was skipped.

**Statue, plinth and plaque at the 4 freezes, full size** (`proof/after-{fr,en}-4-freezes-fullsize.jpg`, zones tinted: red = bottom 250 px, blue = right 120 px):
- 2.0 s and 7.5 s: horse, rider, spear, plinth face and plaque all clear; the host is well right of the plinth.
- 12.0 s: host bottom left; his ear ends at x ≈ 210, the horse's tail starts at x ≈ 255 (gap ≈ 45 px). Hooves, spear, plinth face and plaque clear (`proof/statue-clearance-fr-12s-14s-2x-grid10.jpg`, 2× zoom, 10 px grid).
- 14.0 s: the front hoof ends at x ≈ 775, his ear starts at x ≈ 797 (gap ≈ 20 px, tight but not touching). Plaque clear. His shirt meets the plinth's right edge only below y ≈ 1705 (inside the bottom 250 px), as 2362 says.

## What passes
| Check | Result | How |
|---|---|---|
| Format | FR 51.77 s, EN 52.10 s; 1080×1920, 30/1, H.264 + AAC 48 kHz stereo | ffprobe |
| Loudness | FR −14.0 LUFS, true peak −1.5 dBFS; EN −13.9 LUFS, −1.4 dBFS (same as 2361) | ebur128 |
| Every frame | 0 black, blank or broken frames. Sheets at 3 fps, 4 per film (`proof/sheet-3fps-{fr,en}-{1..4}.jpg`), all 8 looked at by me. Both halves freeze and play together; host fades in on each freeze and out on each play; credit on every pre-outro frame; clean outro. | ffmpeg + my eyes |
| Captions | 13 caption changes per film (found by a pixel scan of the caption box), each at full size: `proof/captions-{fr,en}-{1..3}.jpg`. Text = lines.tsv; no overflow (all boxes inside x 60–960); the 2362 non-breaking spaces work (« 17 décembre 1916 », « 110 ans / years », « 7 mètres / metres », « 30 juillet 2022 / 30 July 2022 », « took up arms » never split). Only F-2 above fails. | frames |
| Text out of zones | Captions, chips, band labels, credit: none in the bottom 250 px or right 120 px | tinted sheets |
| Speech-to-text | All lines heard in order, numbers right (17 décembre 1916 / 17 December 1916, 1975, 7 mètres / seven meters, 30 juillet 2022 / 30 July 2022, 110). Brand heard as « cityboy, cityboy.com » (EN 46.0–48.8 s; FR « CitiBoy, CitiBoy.com » 45.5–49.2 s). Same model slips as before (« Bioguerra », « Bambé Réquet », EN drops « He », EN full run hallucinates a line over the outro). The audio is unchanged from 2361, where 2359 checked these. | faster-whisper small, my own run: `stt-inspector.txt` |

## Notes (not findings)
1. **Hands in the right 120 px.** The host's pointing finger at freeze 1 (x ≈ 980–1000, y ≈ 1450–1560, during « Mais le vrai sujet, c'est lui » / « Bio Guéra ») and his waving hand at freeze 4 (x ≈ 990–1045, y ≈ 1560–1650, for the whole last freeze) sit in the button column. F-1 only asked for the head, and the head is clear. But on the phone the point and the wave will be partly behind the like/comment buttons. Suggestion: in the same re-render as F-2, mirror the gesture to his other hand or keep the hand at x ≤ 960 if it is cheap; otherwise Henry can accept it. See `proof/fades-and-pointing-fr-1to1.jpg` and `proof/head-zoom-fr-14s-2x-grid10.jpg`.
2. Sound by ear (voice/music balance, clicks at the freezes, outro hit) still needs the Mac or Henry.
3. The post caption must carry the music credit (Kevin MacLeod, « Tafi Maradi », CC BY 4.0), as 2361 says.

## Proof (`proof/`)
- `finding-F2-single-word-lines.jpg`: F-2, the four captions at full size (ffmpeg crop of y 560–960).
- `after-{fr,en}-4-freezes-fullsize.jpg`: game half at FR 5.2 / 18.45 / 29.95 / 43.5 s and EN 5.2 / 18.0 / 28.5 / 43.5 s, zones tinted, cyan line x = 960, red line y = 1670.
- `statue-clearance-fr-12s-14s-2x-grid10.jpg`, `head-zoom-fr-14s-2x-grid10.jpg`: 2× zooms with a 10 px grid.
- `fades-and-pointing-fr-1to1.jpg`: 1:1 crops at fade-in, pointing, fade-out and a host-free frame.
- `sheet-3fps-{fr,en}-{1..4}.jpg`: every frame at 3 fps with its time, zones tinted.
- `captions-{fr,en}-{1..3}.jpg`: each caption change at full size.

## Re-check after the fix (for the next inspector)
`python3 head-measure.py fr|en` (needs both films and the J films in `out/`) re-measures the head; the caption scan is a 40-line script (pixel scan of y 560–940 for yellow box rows + dark text, change > 0.4 %), easy to redo.
