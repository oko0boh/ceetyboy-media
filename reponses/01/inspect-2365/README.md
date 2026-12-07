CLEAR — ready for Henry

# Inspector 2365: Réponses #01 format C (FR + EN), after the caption fix (2364)

Fresh inspector. I did not make these films. I inspected the 2 films on ceetyboy-media `cloud/2364-reponses-01-c-captions` (commit 4e66475):
`reponses/01/out/reponses-01-C-combine-fr-9x16.mp4` and `reponses-01-C-combine-en-9x16.mp4`, with the README section « Board 2364 » and `proof/2364/`.
I compared them against inspector 2363's notes and its head measurement (`cloud/2363-inspector-reponses-01-c-v2`, `reponses/01/inspect-2363/`). Nothing was posted or sent.

**Verdict: CLEAR.** F-2 (one word alone on a caption's last line) is fixed in both films. F-1 (the host's head) has not come back. Every other check passes. No new findings.

## F-2: fixed
I found every caption change myself with a pixel scan of the caption area (y 560–960, `capscan.py`). There are 13 captions in each film, the same count 2363 found. I looked at each one at full size (`proof/captions-{fr,en}-{1..4}.jpg`, cyan lines at x = 60 and x = 960):
| Film | The 4 captions that were wrong | Now |
|---|---|---|
| FR | « Ce sapin, tout Cotonou le / filme. » | « Ce sapin, tout / Cotonou le filme. » |
| FR | « Il a même organisé le siège de / Bembéréké. » | « Il a même organisé le / siège de Bembéréké. » |
| EN | « All of Cotonou is filming this / tree. » | « All of Cotonou is / filming this tree. » |
| EN | « He even led the siege of / Bembéréké. » | « He even led the / siege of Bembéréké. » |
- **No caption in either film ends with one word alone on its last line.** The shortest last lines are « aux flèches. », « sur acier, », « on steel, », « took up arms. » and « 110 years. », all two words or more.
- **No overflow:** every box sits inside x 60–960.
- **Dates and numbers are never split:** « 17 décembre 1916 / 17 December 1916 », « 7 mètres / metres », « 30 juillet 2022 / 30 July 2022 », « 110 ans / years », « 1975 ».
- **Cue edges:** I checked the frame before and after each changed span at full size (FR 10|11, 72|73, 548|549, 660|661; EN 10|11, 72|73, 531|532, 622|623): no leftover of the old box, and the next caption is untouched (`proof/cue-edges-{fr,en}.jpg`).

## F-1: no regression (measured in every frame)
I re-ran 2363's `head-measure.py` on the new films. It compares each frame of the game half with the same frame of the J film. Results are in `head-measure-{fr,en}.json`:
- The host is found in 977 FR and 987 EN frames, the same counts as 2363. Head numbers match 2363's frame for frame within ±1 px (compression noise), except a few fade or open-mouth frames where only the **neck** reading moves. In those frames the head's right edge and top are unchanged.
- **Head right edge ≤ 950 at every freeze.** The 5 automatic readings of x 984 per film (FR 0.37–0.43 s and 3.77–3.80 s; EN 0.37–0.43 s and 3.73–3.77 s) are the raised **pointing finger** next to his head, not the head. 2363 had the same readings. I checked them at 2× (`proof/fades-fr-2x.jpg`, cyan line x = 960, red line y = 1670): the ear ends at x ≈ 932 and the finger is the only part past 960.
- **Chin ≤ 1670:** the one reading of 1676 (FR 22.43 s) is the collar during the fade-out, as 2363 found at 1:1.
- **Statue at the 4 freezes** (`proof/after-{fr,en}-4-freezes-game-half.jpg`; FR 5.2 / 18.45 / 29.95 / 43.5 s, EN 5.2 / 18.0 / 28.5 / 43.5 s; red = bottom 250 px, blue = right 120 px): the horse, hooves, tail, spear, plinth face and plaque are all clear. Nothing differs from 2363.
- **Hands:** 2364 did not move them, and the board 2364 README says so. Same as 2363 note 1: at freeze 1 the pointing finger, and at freeze 4 the waving hand, reach into the right 120 px. This is not a finding (the task asks for the head only). Henry can decide whether it matters.

## Other checks
| Check | Result | How |
|---|---|---|
| Format | FR 51.77 s, EN 52.10 s; 1080×1920, 30/1, H.264 + AAC 48 kHz stereo (1553 / 1563 frames) | ffprobe |
| Loudness | FR −14.0 LUFS, true peak −1.5 dBFS; EN −13.9 LUFS, −1.4 dBFS | ffmpeg ebur128 |
| Audio unchanged | Audio md5: FR 2c2d9623…, EN 46e80132…, matching what the 2364 README says | ffmpeg `-f md5` |
| Every frame | Sheets at 3 fps (`proof/sheet-3fps-{fr,en}-{1..4}.jpg`, zones tinted). I looked at all 8: no black, blank or broken frames. Both halves freeze and play together, the host fades in and out at each freeze, the photo credit is on every frame before the outro, and the outro is clean (FR « Lien en bio / Chaque lieu. Chaque trajet. », EN « Link in bio / Every place. Every route. »). No text in the bottom 250 px or the right 120 px. | ffmpeg + my eyes |
| Speech-to-text | My own run on both final mixes (`stt-inspector.txt`, faster-whisper small): every line is there, in order, and the numbers are right (17 décembre 1916 / 17 December 1916, 1975, 7 mètres / meters, 30 juillet 2022 / 30 July 2022, 110). The brand is heard as « Cityboy, cityboy.com ». The model makes the same slips as in 2359 and 2363 (« Bioguerra », « Bambé Réquet », « assiet », and EN drops « He » before « even led »). The audio is identical to 2361, where these were checked. | faster-whisper |

## Still for the Mac / Henry (not findings)
1. Sound by ear (voice/music balance, clicks at the freezes, the outro hit).
2. The hands in the button column at freezes 1 and 4 (see above). The head is clear.
3. The post caption must carry the music credit (Kevin MacLeod, « Tafi Maradi », CC BY 4.0), as 2361 says.

## Files
- `proof/captions-{fr,en}-{1..4}.jpg`: every caption change at full size (crop y 560–960), with its time.
- `proof/cue-edges-{fr,en}.jpg`: the frames on each side of the 4 changed spans.
- `proof/after-{fr,en}-4-freezes-game-half.jpg`: the game half at the 4 freezes, zones tinted.
- `proof/fades-fr-2x.jpg`: fade-in, pointing and fade-out at 2×.
- `proof/sheet-3fps-{fr,en}-{1..4}.jpg`: every frame at 3 fps, zones tinted.
- `head-measure.py` + `head-measure-{fr,en}.json`, `capscan.py`, `stt.py` + `stt-inspector.txt`: the scripts and their output. Rerun: `python3 head-measure.py fr|en` and `python3 capscan.py fr|en` (both need the films in `out/`).
