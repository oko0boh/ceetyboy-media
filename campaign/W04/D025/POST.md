# D025 · 2026-12-10 Thursday · loop (« Ceety ? » test b, 2 of 2) · P4
Goes out: 2026-12-10 19:30 WAT · Platforms: Facebook Reels, Instagram Reels, YouTube Shorts, TikTok (once the account exists), WhatsApp status · Media: `D025-fr-9x16.mp4` on every platform (6.6 s, 1080×1920, 30 fps, H.264, **silent**, 4.2 MB). The Mac adds one of Henry's songs at booking (no music credit for Henry's songs, board 2067). The film has no outro on purpose, so it loops cleanly.

New-format test (b) from the 29 Nov rewrite (board 2065), the second loop (the first is D016, Tue 1 Dec). Judged at the 24 h pulse against the reel median:
keep at 1× or more, drop under 0.5×. Recommendation: D016 will have its 24 h and 3 d numbers by then. If D016 is under 0.5×, swap this slot for a Ceety Story or a guess film (rule 10); otherwise post it.
The caption asks a question, and the answer is pinned the next day (Fri 11 Dec). **The caption link does not name the place**, so the answer is not given away:
it goes to the route guide (« Le Trajet Ceety »). Carrefour PTT has no page of its own on the site (no `ptt` page in city-boy `seo/engine` `data/seo/inventory/pages.csv`, 29 Nov).

**For the inspector (W04, 2033):**
1. The film is 2065's cut of 1538 clip `b1-lagos-7-ptt` (0–3.6 s + 4.4–7.4 s). The 1538 README lists 2–8 s as PASS. I watched a 2 fps sheet (14 frames). Part 1 (0–3.6 s):
   the boulevard climbs to the roundabout, white vehicles drive towards it, and a yellow in-game sign on the right-hand building is cut by the frame edge at 0–1 s.
   Part 2 (3.6–6.6 s): the roundabout from straight above, with traffic going round. From that height la voiture is hard to pick out among the other white vehicles.
   No black frames and no frozen frames (ffmpeg blackdetect + freezedetect: 0).
2. The loop seam: the last frame (top view) cuts back to the first (the boulevard view). That jump is how the loop works.

## Caption FR
Ceety ? Tu reconnais ce carrefour ? Réponse demain en commentaire 👇
Les ronds-points de Cotonou, vus d'en haut : avec Ceety Boy, tu sais où tourner avant d'arriver.
Essaie le trajet : https://ceetyboy.com/fr/itineraire?utm_source=<platform>&utm_campaign=cb90&utm_content=D025
- Facebook: https://ceetyboy.com/fr/itineraire?utm_source=facebook&utm_campaign=cb90&utm_content=D025
- Instagram (link in bio + first comment): https://ceetyboy.com/fr/itineraire?utm_source=instagram&utm_campaign=cb90&utm_content=D025
- TikTok (link in bio): https://ceetyboy.com/fr/itineraire?utm_source=tiktok&utm_campaign=cb90&utm_content=D025
- YouTube Shorts (description): https://ceetyboy.com/fr/itineraire?utm_source=youtube&utm_campaign=cb90&utm_content=D025
#CeetyBoy #Cotonou229 #ExploreCotonou #FindYourWay

## Caption EN
Ceety? Know this roundabout? Answer tomorrow in the comments 👇
Cotonou's roundabouts, seen from above: with Ceety Boy you know where to turn before you get there.
Try the route: https://ceetyboy.com/en/directions?utm_source=<platform>&utm_campaign=cb90&utm_content=D025
(one link per platform, as above, with `/en/directions`)
#CeetyBoy #Cotonou229 #ExploreCotonou #FindYourWay

## WhatsApp status (FR, EN)
FR: Ceety ? Tu reconnais ce carrefour ? 👀 Réponse demain. https://ceetyboy.com/fr/itineraire?utm_source=whatsapp&utm_campaign=cb90&utm_content=D025
EN: Ceety? Know this roundabout? 👀 Answer tomorrow. https://ceetyboy.com/en/directions?utm_source=whatsapp&utm_campaign=cb90&utm_content=D025

## First comment (pinned) FR / EN
Day 1 (Thu 10 Dec, with the post): FR « Ta réponse ici 👇 » · EN "Your answer here 👇"
**Day 2 (Fri 11 Dec), the answer, pinned in place of the first:**
FR : Réponse : Carrefour PTT 🔄 Bravo à ceux qui l'ont reconnu ! Ton trajet, avec les repères : https://ceetyboy.com/fr/itineraire?utm_source=<platform>&utm_campaign=cb90&utm_content=D025
EN: Answer: Carrefour PTT 🔄 Well done if you got it! Your route, with landmarks: https://ceetyboy.com/en/directions?utm_source=<platform>&utm_campaign=cb90&utm_content=D025
(replace `<platform>` with facebook / instagram / tiktok / youtube)

## Alt text FR / EN
FR : Vidéo verticale de 6,6 secondes, en boucle, dans Cotonou en 3D. Un boulevard monte vers un grand rond-point orné d'un monument au centre, avec des voitures et des immeubles autour ; puis le même rond-point vu de très haut, la circulation qui tourne autour. En haut, « Ceety ? » en jaune sur une bande bleu marine ; en bas, le logo et « ceetyboy.com ».
EN: A 6.6-second vertical loop of Cotonou in 3D. A boulevard climbs to a large roundabout with a monument in the middle, cars and buildings around it; then the same roundabout from high above, traffic going round. At the top, "Ceety ?" in yellow on a navy band; at the bottom, the logo and "ceetyboy.com".

## Credits line
Ville 3D Ceety Boy : données © contributeurs OpenStreetMap (ODbL) · Ceety Boy 3D city: data © OpenStreetMap contributors (ODbL)
(Music: Henry's own song, added at booking, no credit line, board 2067. No Google frame and no photo in the film.)

## Sources
| What | Source (read 29 Nov 2026) |
|---|---|
| Row, date, hook, CTA, format | city-boy-unity `cloud-board`: `cloud/campaign/calendar.md` row D025; task `cloud/tasks/2076-ceety-loop-2-post-pack.md`; recipe `cloud/campaign/recipes/loop.md` |
| The film | city-boy branch `cloud/2065-cal-rewrite-what-works`, `docs/cloud/2065-cal-rewrite-what-works/loops/loop2-ceety-ptt-9x16.mp4` (copied unchanged) |
| « Carrefour PTT » (the answer) | city-boy `journey/auto` `public/data/landmarks.json`, id `akpakpa-carrefour-ptt`, name fr/en « Carrefour PTT » (6.36697, 2.46459); clip: `docs/cloud/1538-batch1-studio/README.md` « up to and over Carrefour PTT », `b1-lagos-7-ptt` |
| Links | `/fr/itineraire` and `/en/directions` = the route guide pages (`data/seo/inventory/pages.csv`, type route-guide); both answered HTTP 200 with the UTM on 29 Nov |

## Business pack
— (not a business feature)
