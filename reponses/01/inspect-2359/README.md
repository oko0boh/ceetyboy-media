NOT CLEAR

# Inspector 2359: Réponses #01, format C (FR + EN)

Fresh inspector. I did not make these films. I inspected only the 2 combined format C films on ceetyboy-media `cloud/2361-reponses-01-combined`:
`reponses/01/out/reponses-01-C-combine-fr-9x16.mp4` and `reponses-01-C-combine-en-9x16.mp4`, plus their README, contact sheets and `stt-final-C-*.txt`.
I did not inspect R, E or J from 2307. Nothing was posted or sent.

**Verdict: NOT CLEAR, because of 1 finding.** Everything else passes. The fix is a layout move only: the voice, captions, facts and timings stay as they are.

## The finding (fix task on the board, priority 1)
**F-1. The host's face sits under the platform buttons.** In every freeze of both films, the 2D host's right eye is at about x 1038 and his face runs off the right edge of the frame. That puts it inside the right 120 px, where TikTok, Reels and Shorts draw the like, comment, save and share buttons. His mouth is at about y 1685, inside the bottom 250 px, where the platform draws the account name and post caption. So on the phone, viewers will see the talking host with one eye and his mouth behind the app's buttons and text, for about 40 of the 52 s.
The playbook keeps *text* out of those zones, and the captions and chips do stay out (see below). But those zones are kept clear for a reason: the app draws over them. The host is the one thing in C that has to be seen talking.
Proof: `proof/finding-host-face-in-platform-zones.png`. It shows EN at 5.2 s, 29.95 s and 43.5 s with the zones tinted: red = bottom 250 px, blue = right 120 px. The white squares are where the app's buttons usually sit; they are generic markers, not a screenshot of an app.
Fix: move the host up and/or left, or make him smaller, so his head (hat to chin) sits within x ≤ 960 and y ≤ 1670. Then check again that he stays clear of the horse and plinth. There is little room at the 12.0 s freeze (the hoof is near x 765, y 1560–1660). A different corner per freeze is allowed by the playbook (« pick it per freeze »). If Henry would rather keep the corner as it is, he can say so and this finding closes.

## What passes
| Check | Result | How I checked |
|---|---|---|
| Format | FR 51.77 s, EN 52.10 s; 1080×1920, 30/1 fps, H.264 + AAC 48 kHz stereo | ffprobe |
| Loudness | FR −14.0 LUFS, EN −13.9 LUFS; true peak −1.5 / −1.4 dBFS | ebur128 |
| Every frame | 0 black, blank or broken frames. Sheets at **3 fps** (157 frames per film, `proof/sheet-3fps-{fr,en}-1..4.png`), all looked at by me | ffmpeg + my eyes |
| Freezes on BOTH halves | Intended and correct: 4 freezes (source 2.0 / 7.5 / 12.0 / 14.0 s, as the C plan says). The top and bottom halves hold together in each one and play together in between. The host slides in on each freeze and out on each play. The outro has a clean fade in. | sheets: FR freezes at about 2.0–9.0, 14.7–22.5, 27.0–33.0, 35.0–48.6 s |
| Captions = `lines.tsv` word for word | Yes, all 12 E lines in both languages, split at the cue words. FR captions on the FR film, EN on the EN film. Full-size frame at **every** caption change: FR 18 and EN 18 (`proof/captions-{fr,en}-1..3.png`; change times found by a pixel scan of the caption box) | frames + `mac/reponses-01-voice` `lines.tsv` |
| Text out of bottom 250 px / right 120 px | Yes. Captions end at y 915, x 60–960. The band label ends at about x 918. The chips are at the top left of the game half (y ~1004). The credit is at y ~270. | zone overlay on every caption frame |
| Brand on screen | « **Ceety Boy**, ceetyboy.com. » spelled right in both films, and on the outro (« Ceety Boy / ceetyboy.com ») | full-size FR 46.3 s, EN 46.7 s |
| Brand heard (STT) | FR mix, word timings: « CityBoy, cityboy.com » at 46.08–48.04 s. EN mix: « Cityboy, cityboy.com » at 46.76–48.48 s. Heard as « City Boy », as intended. | faster-whisper small on the final mixes (`stt-inspector.txt`) |
| Every line heard | All lines in order, numbers right (17 décembre 1916 / 17 December 1916, 1975, 7 mètres / metres, 30 juillet 2022 / 30 July 2022, 110). EN « **He** even led »: Whisper drops « He » from the mix, but the mix matches the voice file sample for sample there (cross-correlation offset 15.32 s, 50 ms RMS equal to ±0.2 dB), so the word is in the mix and the drop comes from the model. Names are misheard by the model (« Bioguerra », « Bambereke »), as 2307/2361 also found. | STT + RMS compare with `E-en-3.mp3` |
| Source music absent | No sign of the source audio (Mariah Carey). Cross-correlating the source's soundtrack with each mix gives no consistent lag (the peaks fall at random offsets, mostly on the outro edge). A control with the source mixed in at −20 dB is detected clearly. | numpy xcorr against `mac/reponses-01-source` `source.mp4` |
| Credit « 🎥 @patronattourismebenin » | On screen in every frame before the outro | sheets |
| Host clear of statue + plinth | Yes, in all 4 freezes of both films. The closest points: the hoof is about 85 px from his ear at 12.0 s. At 12.0 s and 14.0 s his shoulder meets the plinth's lower right corner only in the bottom ~30 px of the frame, and never covers the plinth's face or plaque. | `proof/host-vs-statue-freezes-1-4.png`, `proof/host-vs-plinth-zoom-12s-14s.png` (full-res crops) |
| Host renders cleanly | No broken limbs. The mouth moves with the voice, the eyes blink, he points on E-1 and waves on E-6. The 2307 name tag is gone (by design). | sheets + full-size crops |
| Facts on screen (F1–F7) | 1856–1916 (F1), Résistance 1897–1916 (F2), 17.12.1916 (F1), national hero 1975 (F3), 7 m copper on steel (F4), 30 July 2022, same day as the Amazon (F5), 110 years (arithmetic). All match. | pack README table |

## Notes (not findings, no fix task)
1. « Un prince baatonu du Borgou, éduqué au cheval, à l'arc et aux flèches » is **not in the F1–F7 table**, but gouv.bj's Guera page supports it. That page has « Nom de prince : wasangari… », « Eduqué à monter à cheval, à manier l'arc et les flèches », and the Baatonnu peoples of Borgou. Add it as an F8 row in the pack README next time it is edited.
2. Line breaks: FR « Il est tombé le 17 décembre / 1916. », EN « This Christmas marks 110 / years. » and EN « …he took up / arms. » leave one word alone on the second line, and the first two split a date or number. These are cosmetic. They can be fixed in the same re-render as F-1 (non-breaking spaces in the numbers).
3. In the close circle (freezes at 12.0 s and 14.0 s) the twin's plinth is cut at the bottom of the frame and sits in the bottom 250 px. That comes from the twin camera, which 2322 cleared. The statue itself is whole.
4. Sound by ear (voice/music balance, clicks at freezes) still needs the Mac or Henry. The cloud cannot listen.
5. The post caption still needs the music credit (Kevin MacLeod, « Tafi Maradi », CC BY 4.0), as 2361 says.

## Proof
- `proof/finding-host-face-in-platform-zones.png`: F-1, EN at 3 freezes with the zones tinted (made with ffmpeg drawbox from the MP4).
- `proof/sheet-3fps-{fr,en}-{1..4}.png`: every frame at 3 fps with its timestamp (ffmpeg fps=3 + tile).
- `proof/captions-{fr,en}-{1..3}.png`: full-size frames at each caption change (shown at half size, 6 per strip), zones tinted.
- `proof/host-vs-statue-freezes-1-4.png`: full-res crops of the host corner at each freeze (FR 5.2, 18.45, 29.95, 43.5 s), 100 px grid.
- `proof/host-vs-plinth-zoom-12s-14s.png`: 1:1 crops (FR, EN) of the shoulder against the plinth, 50 px grid.
- `stt-inspector.txt`: my faster-whisper run on both final mixes and on their last 4 s.
