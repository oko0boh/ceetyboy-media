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
