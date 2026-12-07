# Réponses #01 (Bio Guéra + the Christmas tree): format C, the combined video (board 2361; host corner fixed in board 2362; captions balanced in board 2364)

## Board 2364 (7 Dec 2026): no caption leaves a word alone on its last line
Inspector 2363 cleared the host's head (measured in every frame) but found 4 captions that left one word alone on the last line (F-2). Fixed in both films. **Only those 4 captions changed.** Every other pixel, the timing and the audio are unchanged.
| Film | Frames (30 fps) | Before | After |
|---|---|---|---|
| FR | 11–72 (0.37–2.43 s) | « Ce sapin, tout Cotonou le / filme. » | « Ce sapin, tout / Cotonou le filme. » |
| FR | 549–660 (18.3–22.0 s) | « Il a même organisé le siège de / Bembéréké. » | « Il a même organisé le / siège de Bembéréké. » |
| EN | 11–72 (0.37–2.43 s) | « All of Cotonou is filming this / tree. » | « All of Cotonou is / filming this tree. » |
| EN | 532–622 (17.7–20.8 s) | « He even led the siege of / Bembéréké. » | « He even led the / siege of Bembéréké. » |
- **How:** the 4 captions were drawn again by the same page (`src/compose-c.html`, same fonts: @fontsource 5.1.0 Fredoka/Nunito 700) with `text-wrap: balance`, on a transparent background (`src/caponly-2364.html`, `src/render-captions-2364.cjs`). The box comes out the same size and in the same place as before (x 60–960, y 756–915, measured in the DOM), so it covers the old one exactly. The old caption drawn the same way matches the film to 1.6/255 on average, which is compression noise. It was laid over the 2362 films on exactly those frames with ffmpeg (`overlay … enable='between(n,a,b)'`, H.264 CRF 17, `-fps_mode passthrough`, **audio stream copied**).
- **Checks:** a frame-by-frame diff against the 2362 films changes the caption box in exactly FR 11–72 + 549–660 and EN 11–72 + 532–622, and nothing else. Outside the box the mean difference is 0.24/255 (max 24, re-encode noise). The audio PCM md5 is identical to 2362 (FR 2c2d9623…, EN 46e80132…), so the speech-to-text files `stt-final-C-*.txt` still apply. ffprobe: 1080×1920, 30/1, H.264 + AAC 48 kHz; 51.77 / 52.10 s; ebur128 FR −14.0 LUFS / −1.5 dBFS, EN −13.9 LUFS / −1.4 dBFS. The cue edges (the frames just before, at and after each changed span) were checked at full size: no leftover old box, and the next caption is untouched. The other 9 captions in each film were already fine (2363 checked them all at full size).
- **Rebuild:** `plan-c.ts` now marks these 4 texts (`BALANCE`) with `bal: true` and `compose-c.html` gives them `text-wrap: balance`, so a full re-render makes the same films.
- **Not done (optional note 1 of 2363):** the pointing finger at freeze 1 and the waving hand at freeze 4 still reach into the right 120 px. Moving them means re-posing the host and doing a full re-render (host kit, twin and source frames), so that was left out of this caption-only fix. The head stays clear. Henry can decide whether it matters.
- **Proof** (`proof/2364/`, made with ffmpeg from the MP4s): `before-4-captions.jpg` (2362 films: FR frames 40 and 600, EN 40 and 580), `after-4-captions.jpg` (the same frames in the new films), `after-cue-edges.jpg` (the frames on each side of every changed span). Contact sheets remade (1 frame a second).
- Still for the Mac / Henry: sound by ear (unchanged since 2361).

## Board 2362 (7 Dec 2026): the host's head is out of the platform zones
Inspector 2359 found the host's face under the TikTok / Reels / Shorts buttons (right 120 px) and the account-name strip (bottom 250 px). Fixed, both films re-rendered. **Only the layout changed:** same voice files, same offsets, same music and mix (the audio track is bit-identical to 2361: same PCM md5 for FR and EN), same lengths 51.8 / 52.1 s, same loudness (FR −14.0 LUFS / −1.5 dBFS, EN −13.9 LUFS / −1.4 dBFS). No ElevenLabs call.
- **Host corner per freeze** (picked on the twin's freeze frames at full size):
  | Freeze (source) | Corner | Size | Why |
  |---|---|---|---|
  | 2.0 s, 7.5 s | bottom right | 0.65× (head 212 px wide) | right of the plinth, plenty of room |
  | 12.0 s | bottom left | 0.65× | the hoof fills the bottom right; on the left his head stays left of the tail (gap ~35 px) |
  | 14.0 s | bottom right | 0.5× (head 163 px wide) | on the left his wave hand would cover the tail; at 0.55× his shoulder covered the plinth edge next to the plaque |
- His head (cap to chin, with the bob and tilt) stays inside **x ≤ 951, y ≤ 1665 in every one of the 1 094 FR and 1 104 EN host frames**, measured two ways: from the plan numbers and from the rendered SVG in the browser (DOM boxes).
- He **fades in and out in place** (0.35 s, with a small grow around his face) instead of sliding in from the right, so his head never crosses the right 120 px.
- His shirt is drawn on down past the kit's 700 px box, so the raised bust still reaches the bottom of the frame.
- Statue and plinth: the horse, hooves, tail and spear and the plinth face and plaque are clear at all 4 freezes in both films. At 12.0 s and 14.0 s his shoulder only touches the plinth's base step in the bottom ~30 px (inside the bottom 250 px), the same as the corner the inspector accepted. See `proof/2362/after-fr-12s-14s-plinth-zoom.png` (1:1, 50 px grid).
- **Non-breaking spaces** (the optional fix): « 17 décembre 1916 », « 17 December 1916 », « 110 ans / years », « 7 mètres / metres », « 30 juillet 2022 / 30 July 2022 » and « took up arms » now never split, so no word sits alone on line 2.
- **Speech-to-text on the final mixes** (`stt-final-C-{fr,en}.txt`, faster-whisper small): every line, in order, numbers right (17 décembre 1916 / 17 December 1916, 1975, 7 mètres / metres, 30 juillet 2022 / 30 July 2022, 110). The brand is heard as « Cityboy, cityboy.com » in both films. Same model slips as 2307/2361 (« Bioguerra », « Bambé Réquet », EN drops « He » before « even led »; the audio is identical to 2361, where that was checked).
- **Proof** (`proof/2362/`, all made with ffmpeg from the MP4s; red = bottom 250 px, blue = right 120 px):
  - `before-{fr,en}-4-freezes.jpg`: the 2361 films at the 4 freezes (FR 5.2 / 18.45 / 29.95 / 43.5 s, EN 5.2 / 18.0 / 28.5 / 43.5 s). His face is in the blue and red zones.
  - `after-{fr,en}-4-freezes.jpg`: the same moments in the new films. His head is out of both zones.
  - `after-fr-12s-14s-plinth-zoom.png`: 1:1 crops of the tight freezes (12.0 s left, 14.0 s right).
  - `sheet-3fps-{fr,en}-{1..4}.jpg`: every frame at 3 fps with its time and the zones tinted. I looked at all 8 sheets.
- Still for the Mac / Henry: sound by ear (unchanged from 2361), and whether he likes the smaller host at the last freeze.

## What 2361 made (still true, except the host position above)

**Henry 7 Dec 2026 (Q200, « yes go with that »): C is THE format.** One video per source and language: the source and our game twin side by side, with the 2D Ceety Boy host explaining. The J, R and E videos further down (board 2307) are parts only now. They are not posted.
Nothing has been posted or sent.

## The 2 videos (1080×1920, 30 fps, H.264 + AAC 48 kHz stereo)
| File | Length | Loudness |
|---|---|---|
| `reponses-01-C-combine-fr-9x16.mp4` | 51.8 s (48.8 s + 3 s outro) | −14.0 LUFS, peak −1.5 dBFS |
| `reponses-01-C-combine-en-9x16.mp4` | 52.1 s (49.1 s + 3 s outro) | −13.9 LUFS, peak −1.4 dBFS |

Contact sheets (one frame a second, remade in 2362): `contact-sheets/reponses-01-C-combine-{fr,en}-9x16.jpg`. Speech-to-text: `stt-final-C-{fr,en}.txt`.
Proof: `proof/before-C-J-and-E-separate.png` (the old J frame has no host, the old E frame has no twin; made by ffmpeg from the 2307 MP4s) and `proof/after-C-combined.png` (C FR and EN at the first freeze, and FR at the last freeze; made by ffmpeg from the new MP4s).

## Layout
- **Base = J layout** (from 2307): top 1080×940 = the TikTok (muted, upscaled, cut from y 540, so the creator's own text line is out), a 40 px yellow band « ▲ EN VRAI · DANS CEETY BOY ▼ » (EN « REAL LIFE · IN CEETY BOY »), bottom 1080×940 = the game twin (2320 v3, `crop=1080:940:0:700`). Both halves use the same frame number, so they move in step.
- **Freezes (the E idea), on BOTH halves:** the same plan as E: the video plays 0–2.0 s, freezes on source 2.0 s (lines E-1, E-2), plays to 7.5 s, freezes (E-3), plays to 12.0 s, freezes (E-4), plays to 14.0 s, freezes (E-5, E-6) to the end. During a freeze the top and the bottom both hold the same frame.
- **Host:** (2361 version, replaced by 2362 above) the 2D host (2310, the same render and whisper-timed mouth as 2307) at 0.9 scale, **about 490 px tall**, in the **bottom-right corner of the game half**. He slides in from the right at 0.3 s and stays for freeze 1, then slides in on each freeze and out when the video plays. He points on E-1 and waves on E-6. I checked all 4 freeze frames of the twin at full size: the statue and its plinth stay clear on the right side in each one. On the left side, the horse's tail would be hidden at 14.0 s. The right edge of his shoulder comes close to the plinth's corner at 12.0 s and 14.0 s, but it does not cover the plinth or its plaque. The 2307 « Ceety Boy » name tag under the host is dropped: on the right side it would fall into the right 120 px or over the horse.
- **Captions:** the `text` column of `lines.tsv` (so « Ceety Boy, ceetyboy.com » is spelled right), in the video's language, on the bottom edge of the top half (bottom at y 915, x 60–960). The fact chip (« Bio Guéra · 1856–1916 », « 17.12.1916 », « 7 m · cuivre sur acier · 2022 », « 110 ans »…) sits at the top-left of the game half (y 1004). No text in the bottom 250 px or the right 120 px.
- Credit « 🎥 @patronattourismebenin » on the top half (y 270) in every frame before the outro. Brand outro 3 s (`campaign/brand/outro-{fr,en}-9x16.mp4`).
- Voice: the 12 **E** lines from 2311 (`mac/reponses-01-voice`, ElevenLabs « Eric »). They are used as they are, at the same offsets as E. No new ElevenLabs characters were spent. Music: « Tafi Maradi », Kevin MacLeod, CC BY 4.0, low under the voice. **The post caption must carry the credit** (FR « Musique : Kevin MacLeod, “Tafi Maradi”, incompetech.com, CC BY 4.0 » · EN « Music: Kevin MacLeod, “Tafi Maradi”, incompetech.com, CC BY 4.0 »).

## Checks
- **Frames:** I looked at the sheet of every second of both videos, plus full-size frames at 1.0, 5.0, 13.3, 30.0, 43.3 and 48.3 s (FR) and full-size zooms of the host against the statue at 30.0 and 48.3 s. The two halves freeze together, the host slides cleanly, there are no blank frames, and captions change in step with the voice.
- **Speech-to-text on the final mix** (faster-whisper small, `stt-final-C-*.txt`): every line is there, in order, with the right numbers: 17 décembre 1916 / 17 December 1916, 1975, 7 mètres / 7 metres, 30 juillet 2022 / 30 July 2022, 110. The EN mix ends « Cityboy, cityboy.com », so the brand is heard as « City Boy ». The FR full-mix run dropped the last line. Run alone, 45.5–48.8 s gives « CitiBoy, CitiBoy.com », so the line is there. In EN, Whisper writes « Even led the siege » with no « He ». The word « He » is in the mix: at 18.88 s it measures −15.4 dB, the same level as in the voice file (−15.3 dB; the gap before it is −25.6 dB), and the same Whisper model hears « He even led » in the plain voice file. 2307's E-en check showed the same drop. Names are misheard the same way as in 2307 (« Bioguerra », « Bambé Réquet »). That comes from the model, not the mix.
- ffprobe: 1080×1920, 30/1, h264 + aac 48 kHz stereo. ebur128 loudness as in the table above.

## Not checked (Mac / Henry)
- **Sound by ear:** the cloud cannot listen. Check the balance between voice and music, that there are no clicks at the freezes, and the outro hit.
- Henry judges the look: host size and corner, and the chip over the twin's skyline.

## Rebuild (format C)
`src/plan-c.ts` (C timeline: J base frames + E freezes + host on/off + chips; shared helpers copied from `plan.ts`), `src/compose-c.html` (one frame), `src/assemble-c.ts` (same mix as `assemble.ts`). The J base frames are made with ffmpeg: source `scale=1080:1920,crop=1080:940:0:540` + 40 px #FACC15 + twin `crop=1080:940:0:700`, 450 frames, last source frame held. Render: `node render.cjs` (it loads `http://localhost:8765/compose.html`: serve the work folder with `compose-c.html` copied as `compose.html`, `host2d.js`, the 4 woff2 fonts from @fontsource 5.1.0 (latin + latin-ext), `logo.png` = city-boy `data/banner/ceetyboy-logo.png` from the 2310 branch, `jbg/`) on `compose-c.html` (Fredoka 700 + Nunito 700 from Google Fonts, host2d.js from city-boy `cloud/2310-ceety-host-avatar` with `export` removed and `window.hostSVG` set), about 0.06 s a frame.

---

# Réponses #01 (Bio Guéra + the Christmas tree): the 6 assembled videos (board 2307)

Ready for the inspector, then for Henry. Nothing has been posted or sent.

## The videos (all 1080×1920, 30 fps, H.264 + AAC 48 kHz stereo, −14 LUFS)
| File | Format | Length | What you see |
|---|---|---|---|
| `reponses-01-J-jumeau-fr-9x16.mp4` | J, twin, FR | 18.0 s | Top: the TikTok (muted). Yellow band « ▲ EN VRAI · DANS CEETY BOY ▼ ». Bottom: the game twin (2320 v3, `crop=1080:940:0:700` as inspector 2322 asked). Eric's voice, FR captions. 3 s brand outro. |
| `reponses-01-J-jumeau-en-9x16.mp4` | J, twin, EN | 18.0 s | Same, labels « REAL LIFE · IN CEETY BOY », EN voice + captions. |
| `reponses-01-R-reaction-fr-9x16.mp4` | R, reaction, FR | 29.4 s | The TikTok full screen, slowed to fit the voice (0.56×), darkened at the bottom. The 2D host (2310) bottom left, mouth timed to the voice; he points up on « Regarde le cavalier… C'est Bio Guéra » and waves on « Dis-moi en commentaire ». Captions at the top. 3 s outro. |
| `reponses-01-R-reaction-en-9x16.mp4` | R, reaction, EN | 32.5 s | Same in English (source at 0.50×). |
| `reponses-01-E-explique-fr-9x16.mp4` | E, explains, FR | 51.8 s | The TikTok plays and freezes 4 times (2.0 s, 7.5 s, 12.0 s, 14.0 s of the source). At each freeze the host slides in from the left, a fact chip appears (« Bio Guéra · 1856–1916 », « Résistance · 1897–1916 », « 17.12.1916 », « 7 m · cuivre sur acier · 2022 », « 110 ans »), and Eric speaks. 3 s outro. |
| `reponses-01-E-explique-en-9x16.mp4` | E, explains, EN | 52.1 s | Same in English. |

`contact-sheets/`: one sheet per video, one frame per second with its time. `proof/`: before (the source alone) and after (one frame each of J, R, E).

## What went in
- Source: ceetyboy-media `mac/reponses-01-source`, `reponses/01/source.mp4` (720×1280, 14.87 s). **Its sound is not used at all** (the music is « All I Want for Christmas Is You »).
- Voice: ceetyboy-media `mac/reponses-01-voice` (2311, ElevenLabs « Eric »), all 16 files. Captions use the `text` column of `lines.tsv`, so they keep « Ceety Boy, ceetyboy.com » where J-en and E-en-6 say « City Boy ».
- Host: city-boy `cloud/2310-ceety-host-avatar` (`src/web/host2d.js`, the 2D host Henry picked on 6 Dec), its fonts (Fredoka, Nunito) and the logo.
- Game twin: city-boy `cloud/2320-bio-guera-twin-v3`, cleared by 2322.
- End card: `campaign/brand/outro-{fr,en}-9x16.mp4` (board 1659).
- Music: « Tafi Maradi (no voice) », Kevin MacLeod (incompetech.com), CC BY 4.0, from the game (`city-boy/public/audio/music/free/`), low under the voice and faded out before the outro.
  **CC BY needs a credit in the post caption.** Add: « Musique : Kevin MacLeod, “Tafi Maradi”, incompetech.com, CC BY 4.0 » (EN: « Music: Kevin MacLeod, “Tafi Maradi”, incompetech.com, CC BY 4.0 »).
- Credit « 🎥 @patronattourismebenin » on screen in every video, before the outro.

## Layout checks (from the playbook)
- No text in the bottom 250 px or the right 120 px: captions sit in x 60–960; the J band labels end at x 920; the host name tag ends at about x 770, y 1650.
- J: the creator's own burned-in line (« Le Bénin honore l'Afrique ») is cropped out of the top half (crop starts at y 540 of the upscaled source, so no half-cut text shows). In R and E it stays visible and our captions sit just below it (y 580).

## How I checked
- **Every video watched frame by frame on sheets:** J at 2 frames a second, R at 2 a second, E at 1 a second, plus full-size frames at the busy moments. Fixed on the way: the host name tag wrapped onto two lines; the J band's right label reached into the right 120 px; a caption cue in J-en (« National hero. ») flashed for 0.3 s; R's slow motion first used motion interpolation, which warped the lights into ghost stars during fast pans, so it now repeats frames instead (no warping; the motion is a little less smooth, under a darkened background).
- **Speech-to-text on the final mixes** (faster-whisper small, in the cloud): `stt-final-fr.txt`, `stt-final-en.txt`. Every line is there, in order, with the right numbers (1856, 17 décembre 1916 / 17 December 1916, 1975, 110, 7 mètres / seven metres, 30 juillet 2022 / 30 July 2022). Whisper mishears the names the same way the voice task's check did (« Bioguerra », « Bambé Réquet »). That is the model, not the mix.
  At the end of E-en, Whisper repeats a sentence over the outro. That is a known Whisper hallucination on music: cutting out 45.5–49 s alone gives « City Boy .com », which is right.
- Loudness: −13.9 to −14.3 LUFS, true peak −1.2 to −2.1 dBFS (ebur128).
- **Not checked: sound by ear.** The cloud cannot listen. The Mac or Henry checks the balance between music and voice, and that the outro's soft hit sits well under the last words of J.

## Things for Henry to judge
1. **R slow motion:** the TikTok is only 14.9 s and the R voice is 25–28 s, so the source plays at about half speed. The other choice is to play it twice. My recommendation: keep the slow motion. It reads as a calm backdrop behind the host.
2. **E opens on voice right away:** « Ce sapin, tout Cotonou le filme » starts at 0.4 s while the clip plays. The first freeze comes at 2 s.
3. **R:** on « Regarde le cavalier » the slowed source is already past the statue (the statue is on screen at 0–5 s). The host points up at the video anyway. To change this, the slowed clip could start a few seconds later, or pause on the statue.

## Rebuild
`src/`: `plan.ts` (cue texts, timings, host animation, E freezes), `compose.html` (one frame = background + captions + chip + host), `render.cjs` (Playwright, about 0.1 s a frame), `assemble.ts` (ffmpeg: frames + outro, voice at its offsets, music, loudnorm), `words.py` (word timings), `stt-words-*.json` (word timings used for captions and the mouth; E-fr-6's last two words were added by hand from silence detection because Whisper dropped them), `plan-*.json` (voice offsets per video).
