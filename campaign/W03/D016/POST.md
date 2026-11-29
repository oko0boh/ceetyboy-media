# D016 · 2026-12-01 Tuesday · loop (« Ceety ? » test b, 1 of 2) · P4
Goes out: 2026-12-01 19:30 WAT · Platforms: Facebook Reels, Instagram Reels, YouTube Shorts, TikTok (once the account exists), WhatsApp status · Media: `D016-fr-9x16.mp4` on every platform (6.0 s, 1080×1920, 30 fps, H.264, **silent**, 6.8 MB). The Mac adds one of Henry's songs at booking (no music credit for Henry's songs, board 2067). The film has no outro on purpose, so it loops cleanly.

New-format test (b) from the 29 Nov rewrite (board 2065): a 6 s loop of la voiture, « Ceety ? » band on top, logo + ceetyboy.com at the bottom.
Research W02: posts of 15 s or less lift 1.20. It is judged at the 24 h pulse against the reel median: keep at 1× or more, drop under 0.5×.
The caption asks a question, and the answer is pinned the next day (Wed 2 Dec). **The caption link does not name the place**, so the answer is not given away:
it goes to the route guide (« Le Trajet Ceety »), the product the loop shows. A post about one place would link that place's page (board 1999), but Boulevard de la Marina is a road and has no place page.

**For the inspector (W03, 1920):**
1. The film uses 1538 clip `b1-lagos-1-marina` from 1.0 to 7.0 s (cut by 2065). The 1538 README lists 3.4–10.4 s as the PASS window and notes a tree crown at the bottom
   of the frame at 1.5–2.5 s. I watched a 2 fps sheet (12 frames). At 0.5–1.5 s a tree crown covers the lower left of the frame, but la voiture stays fully in view
   above it. At about 4.5 s a roadside tree passes in front of the car for a moment. No black frames and no frozen frames (ffmpeg blackdetect + freezedetect: 0).
2. The loop seam: the last frame (la voiture on the boulevard, from behind) cuts back to the first (la voiture turning in). That jump is how the loop works.
3. Henry's OK on the Marina clip: the 1538 README marks its 3.4–10.4 s cut « PROPOSED, waits on Henry's OK ». This loop is a different, shorter cut of the same clip.

## Caption FR
Ceety ? Tu sais où roule la voiture ? Réponse demain en commentaire 👇
Ton quartier, ton repère, ton trajet : la voiture te montre le chemin, virage après virage.
Essaie le trajet : https://ceetyboy.com/fr/itineraire?utm_source=<platform>&utm_campaign=cb90&utm_content=D016
- Facebook: https://ceetyboy.com/fr/itineraire?utm_source=facebook&utm_campaign=cb90&utm_content=D016
- Instagram (link in bio + first comment): https://ceetyboy.com/fr/itineraire?utm_source=instagram&utm_campaign=cb90&utm_content=D016
- TikTok (link in bio): https://ceetyboy.com/fr/itineraire?utm_source=tiktok&utm_campaign=cb90&utm_content=D016
- YouTube Shorts (description): https://ceetyboy.com/fr/itineraire?utm_source=youtube&utm_campaign=cb90&utm_content=D016
#CeetyBoy #Cotonou229 #ExploreCotonou #FindYourWay

## Caption EN
Ceety? Know where the car is? Answer tomorrow in the comments 👇
Your neighbourhood, your landmark, your route: the car shows you the way, turn by turn.
Try the route: https://ceetyboy.com/en/directions?utm_source=<platform>&utm_campaign=cb90&utm_content=D016
(one link per platform, as above, with `/en/directions`)
#CeetyBoy #Cotonou229 #ExploreCotonou #FindYourWay

## WhatsApp status (FR, EN)
FR: Ceety ? Tu sais où roule la voiture ? 👀 Réponse demain. https://ceetyboy.com/fr/itineraire?utm_source=whatsapp&utm_campaign=cb90&utm_content=D016
EN: Ceety? Know where the car is? 👀 Answer tomorrow. https://ceetyboy.com/en/directions?utm_source=whatsapp&utm_campaign=cb90&utm_content=D016

## First comment (pinned) FR / EN
Day 1 (Tue 1 Dec, with the post): FR « Ta réponse ici 👇 » · EN "Your answer here 👇"
**Day 2 (Wed 2 Dec), the answer, pinned in place of the first:**
FR : Réponse : Boulevard de la Marina 🌊 Bravo à ceux qui l'ont reconnu ! Ton trajet, avec les repères : https://ceetyboy.com/fr/itineraire?utm_source=<platform>&utm_campaign=cb90&utm_content=D016
EN: Answer: Boulevard de la Marina 🌊 Well done if you got it! Your route, with landmarks: https://ceetyboy.com/en/directions?utm_source=<platform>&utm_campaign=cb90&utm_content=D016
(replace `<platform>` with facebook / instagram / tiktok / youtube)

## Alt text FR / EN
FR : Vidéo verticale de 6 secondes, en boucle, dans Cotonou en 3D vu d'en haut. La voiture blanche de Ceety Boy tourne et s'engage sur un grand boulevard bordé d'arbres et de lampadaires, avec d'autres voitures. En haut, « Ceety ? » en jaune sur une bande bleu marine ; en bas, le logo et « ceetyboy.com ».
EN: A 6-second vertical loop of Cotonou in 3D, seen from above. Ceety Boy's white car turns onto a wide boulevard lined with trees and street lamps, with other cars. At the top, "Ceety ?" in yellow on a navy band; at the bottom, the logo and "ceetyboy.com".

## Credits line
Ville 3D Ceety Boy : données © contributeurs OpenStreetMap (ODbL) · Ceety Boy 3D city: data © OpenStreetMap contributors (ODbL)
(Music: Henry's own song, added at booking, no credit line, board 2067. No Google frame and no photo in the film.)

## Sources
| What | Source (read 29 Nov 2026) |
|---|---|
| Row, date, hook, CTA, format | city-boy-unity `cloud-board`: `cloud/campaign/calendar.md` row D016; task `cloud/tasks/2075-ceety-loop-1-post-pack.md`; recipe `cloud/campaign/recipes/loop.md` |
| The film | city-boy branch `cloud/2065-cal-rewrite-what-works`, `docs/cloud/2065-cal-rewrite-what-works/loops/loop1-ceety-marina-9x16.mp4` (copied unchanged) |
| « Boulevard de la Marina » (the answer) | city-boy `journey/auto` `docs/cloud/1538-batch1-studio/README.md`, shot 1537 S71-2 « right turn onto Boulevard de la Marina », clip `b1-lagos-1-marina` |
| Links | `/fr/itineraire` and `/en/directions` = the route guide pages in city-boy `seo/engine` `data/seo/inventory/pages.csv` (type route-guide); `/fr/itineraire` answered HTTP 200 on 29 Nov |

## Business pack
— (not a business feature)
