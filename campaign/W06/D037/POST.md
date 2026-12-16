# W06-stories (D037 + D040-tease) · 2026-12-21 Monday → 2026-12-27 Sunday · stories · P2 / X
Goes out: every day 21 → 27 Dec at the times below (WAT) · Platforms: Instagram stories (436219), Facebook stories (436220), WhatsApp status · Media: day folders `1-mon/` … `7-sun/`, 1080×1920 PNG, French with an English line under each line. **No stickers** (board 2420: PromoRepublic `post_type: story` cannot add them): the options are drawn on the frames and each frame says « Réponds en commentaire » (days with a feed post: the same question is in that post's caption / pinned comment) or « Réponds en DM ».

**Rules for the Lead:** (1) **Wednesday frames 1–2 go on Instagram only** — viral 19 is booked on IG only (board 2402); Wednesday's offer frame goes on both. (2) Sunday recap: Instagram = `7-sun/W06-sun-story-fr-9x16-1.png` (3 lines), Facebook = `7-sun/fb/W06-sun-story-fr-9x16-1.png` (no Wednesday line). If a post did not go out, edit `RECAP` in frames.ts and re-run make-stories.ts. (3) **Offer frames (Mon, Wed, Fri 16:00):** re-render the morning they go out with `bun docs/cloud/2350-d037-stories/make-stories.ts --out /tmp/w6 --live` (city-boy, board 2058): today (16 Dec) `/api/founding` = `show: none` → « 5 000 FCFA une seule fois » with no count. If the site state changed, post the new file. (4) A teaser goes up only while its post is still booked for that slot; if a post moves, drop its teaser and poll. (5) Never post Tuesday's answer frame before the ep 11 answer is pinned (Tue 09:00).

## Frames, day by day (post in this order)
### Lundi 21 déc. / Monday 21 Dec — feed post: 12:30 D036-ang Ceety Story ep 11 « Ta maman t'envoie au marché. Lequel, maintenant ? 🛍️ » — IG 436219 + FB 436220

| time (WAT) | file | platforms | on the frame | link (bio / WhatsApp) |
|---|---|---|---|---|
| 09:00 | `1-mon/D036-ang-story-fr-9x16-1.png` | IG + FB | « Ta maman t'envoie au marché. Lequel, maintenant ? » — teaser | https://ceetyboy.com/fr/mon-lien?utm_source=instagram&utm_campaign=cb90&utm_content=D036-ang-story |
| 13:00 | `1-mon/D036-ang-story-fr-9x16-2.png` | IG + FB | « Le wax de maman : Dantokpa ou Tokpa Yôyô ? » — A Dantokpa · B Tokpa Yôyô → comments | https://ceetyboy.com/fr/mon-lien?utm_source=instagram&utm_campaign=cb90&utm_content=D036-ang-story |
| 16:00 | `1-mon/D036-ang-story-fr-9x16-3.png` | IG + FB | « 5 000 FCFA une seule fois » — offer frame (rendered on the day) | https://ceetyboy.com/fr/offre-entreprises?utm_source=instagram&utm_campaign=cb90&utm_content=D036-ang-story |

- D036-ang frame 2: Same question as the ep 11 caption and pinned comment (ceetyboy-media cloud/2405-d036-ang POST.md). Never show the answer before Tue 09:00.

### Mardi 22 déc. / Tuesday 22 Dec — feed post: none booked (D035-ang is not on the 15 Dec read-back for 22 Dec)

| time (WAT) | file | platforms | on the frame | link (bio / WhatsApp) |
|---|---|---|---|---|
| 09:00 | `2-tue/D036-ang-story-fr-9x16-1.png` | IG + FB | « Tokpa Yôyô, au stade de l'Amitié. » — answer | https://ceetyboy.com/fr/mon-lien?utm_source=instagram&utm_campaign=cb90&utm_content=D036-ang-story |
| 12:00 | `2-tue/D037-story-fr-9x16-2.png` | IG + FB | « Patrons : comment vos clients vous trouvent ? » — A Le bouche-à-oreille · B Ils appellent pour demander le chemin · C Sur Google Maps · D Ils se perdent d'abord 😅 → DM | https://ceetyboy.com/fr/offre-entreprises?utm_source=instagram&utm_campaign=cb90&utm_content=D037-story |
| 17:00 | `2-tue/D037-story-fr-9x16-3.png` | IG + FB | « Votre commerce, à la bonne adresse. » — teaser | https://ceetyboy.com/fr/offre-entreprises?utm_source=instagram&utm_campaign=cb90&utm_content=D037-story |

- D036-ang frame 1: Same words as the ep 11 answer edit (POST.md, Tue 22 Dec 09:00). Post it after the pinned answer is up.
- D037 frame 3: 48-hour rule: the free page, claim and Ceety Link are live today (board 1660 OFFER.md, checked live 8 Nov; /fr/offre-entreprises 200 on 16 Dec).

### Mercredi 23 déc. / Wednesday 23 Dec — feed post: 12:30 viral 19 « Il a recruté le meilleur livreur de Cotonou… » — **IG 436219 only** (board 2402)

| time (WAT) | file | platforms | on the frame | link (bio / WhatsApp) |
|---|---|---|---|---|
| 09:00 | `3-wed/viral-19-story-fr-9x16-1.png` | **Instagram only** | « Il a recruté le meilleur livreur de Cotonou… » — teaser | https://ceetyboy.com/fr/?utm_source=instagram&utm_campaign=cb90&utm_content=viral-19-story |
| 13:00 | `3-wed/viral-19-story-fr-9x16-2.png` | **Instagram only** | « Qui prend 10 % sur toi ? » — A Le livreur · B Le cousin qui « connaît quelqu'un » · C Personne, je négocie 😎 → comments | https://ceetyboy.com/fr/?utm_source=instagram&utm_campaign=cb90&utm_content=viral-19-story |
| 16:00 | `3-wed/viral-19-story-fr-9x16-3.png` | IG + FB | « 5 000 FCFA une seule fois » — offer frame (rendered on the day) | https://ceetyboy.com/fr/offre-entreprises?utm_source=instagram&utm_campaign=cb90&utm_content=viral-19-story |

- viral-19 frame 1: Instagram stories ONLY: the film is booked on IG 436219 only (board 2402, Facebook not booked). If Henry books it on Facebook too, post it there as well.
- viral-19 frame 2: Same question as the film's caption (« Qui prend 10 % sur toi ? 👇 », scheduled.csv 23 Dec).

### Jeudi 24 déc. / Thursday 24 Dec — feed post: none booked

| time (WAT) | file | platforms | on the frame | link (bio / WhatsApp) |
|---|---|---|---|---|
| 10:00 | `4-thu/W06-thu-story-fr-9x16-1.png` | IG + FB | « 2 543 vues en 19 heures. » — proof | https://ceetyboy.com/fr/?utm_source=instagram&utm_campaign=cb90&utm_content=W06-thu-story |
| 17:00 | `4-thu/W06-thu-story-fr-9x16-2.png` | IG + FB | « Ce soir, c'est le réveillon. Tu es où ? » — A À la maison, en famille · B À l'église · C À la plage · D Encore en route 🛵 → DM | https://ceetyboy.com/fr/?utm_source=instagram&utm_campaign=cb90&utm_content=W06-thu-story |

- W06-thu frame 1: Real number: cloud/campaign/reports/W04.md (#7 « No English », Instagram, 2,543 views in 19 hours). On Facebook say « sur Instagram » as written — the number is the Instagram one.

### Vendredi 25 déc. / Friday 25 Dec — feed post: none booked (D040 / D040-ang not booked)

| time (WAT) | file | platforms | on the frame | link (bio / WhatsApp) |
|---|---|---|---|---|
| 09:00 | `5-fri/D040-tease-story-fr-9x16-1.png` | IG + FB | « Joyeux Noël, Cotonou ! » — greeting | https://ceetyboy.com/fr/?utm_source=instagram&utm_campaign=cb90&utm_content=D040-tease-story |
| 12:00 | `5-fri/D040-tease-story-fr-9x16-2.png` | IG + FB | « Benin City, vous êtes prêts ? » — A Oui, venez vite ! · B J'ai de la famille là-bas · C Cotonou d'abord 😤 → DM | https://ceetyboy.com/fr/?utm_source=instagram&utm_campaign=cb90&utm_content=D040-tease-story |
| 16:00 | `5-fri/D040-tease-story-fr-9x16-3.png` | IG + FB | « 5 000 FCFA une seule fois » — offer frame (rendered on the day) | https://ceetyboy.com/fr/offre-entreprises?utm_source=instagram&utm_campaign=cb90&utm_content=D040-tease-story |

- D040-tease frame 2: Calendar row D040-tease (Henry's hook). Benin City (Edo State, Nigeria) is the campaign's named expansion market (cloud/campaign/PLAN.md). No picture: the cloud Studio has no Benin City data (city-boy data/cities), and we never show a fake one. No date or promise on the frame.

### Samedi 26 déc. / Saturday 26 Dec — feed post: 19:30 D038-ang « POV : Noël à Cotonou. Tu vas où ? 🎄 » — IG 436219 + FB 436220

| time (WAT) | file | platforms | on the frame | link (bio / WhatsApp) |
|---|---|---|---|---|
| 10:00 | `6-sat/D038-ang-story-fr-9x16-1.png` | IG + FB | « POV : Noël à Cotonou. Tu vas où ? » — teaser | https://ceetyboy.com/fr/?utm_source=instagram&utm_campaign=cb90&utm_content=D038-ang-story |
| 19:45 | `6-sat/D038-ang-story-fr-9x16-2.png` | IG + FB | « Ton premier arrêt pour les fêtes ? » — A Aéroport · B Place de l'Amazone · C Plage de Fidjrossè → comments | https://ceetyboy.com/fr/?utm_source=instagram&utm_campaign=cb90&utm_content=D038-ang-story |

- D038-ang frame 2: Same question as the D038-ang pinned comment (ceetyboy-media cloud/2422-d038-ang POST.md). Post it after the reel is live.

### Dimanche 27 déc. / Sunday 27 Dec — feed post: none booked (D042-qc discarded 14 Dec)

| time (WAT) | file | platforms | on the frame | link (bio / WhatsApp) |
|---|---|---|---|---|
| 11:00 | `7-sun/W06-sun-story-fr-9x16-1.png` (FB: `7-sun/fb/W06-sun-story-fr-9x16-1.png`) | IG + FB | « Cette semaine sur Ceety Boy » — recap | https://ceetyboy.com/fr/?utm_source=instagram&utm_campaign=cb90&utm_content=W06-sun-story |
| 18:00 | `7-sun/W06-sun-story-fr-9x16-2.png` | IG + FB | « Quel coin de Cotonou on filme ensuite ? » — question | https://ceetyboy.com/fr/cotonou?utm_source=instagram&utm_campaign=cb90&utm_content=W06-sun-story |

- W06-sun frame 1: Lists only what went out. Instagram: all three. Facebook: the « IG » line is dropped (make-stories.ts writes 7-sun/fb/). If one post did not go out, edit RECAP and re-run.

## Optional sticker text (only if Henry ever posts from the phone)
- `1-mon/D036-ang-story-fr-9x16-2.png`: poll « Le wax de maman : Dantokpa ou Tokpa Yôyô ? » — Dantokpa / Tokpa Yôyô
- `2-tue/D037-story-fr-9x16-2.png`: poll « Patrons : comment vos clients vous trouvent ? » — Le bouche-à-oreille / Ils appellent pour demander le chemin / Sur Google Maps / Ils se perdent d'abord 😅
- `3-wed/viral-19-story-fr-9x16-2.png`: poll « Qui prend 10 % sur toi ? » — Le livreur / Le cousin qui « connaît quelqu'un » / Personne, je négocie 😎
- `4-thu/W06-thu-story-fr-9x16-2.png`: poll « Ce soir, c'est le réveillon. Tu es où ? » — À la maison, en famille / À l'église / À la plage / Encore en route 🛵
- `5-fri/D040-tease-story-fr-9x16-2.png`: poll « Benin City, vous êtes prêts ? » — Oui, venez vite ! / J'ai de la famille là-bas / Cotonou d'abord 😤
- `6-sat/D038-ang-story-fr-9x16-2.png`: poll « Ton premier arrêt pour les fêtes ? » — Aéroport / Place de l'Amazone / Plage de Fidjrossè

## Caption FR
(Stories have no caption.) The French line is on each frame.
**Feed question for Tuesday (optional, the recipe's « same question in a feed post »):** no feed post is booked on Tue 22 Dec. If the Lead adds a Facebook text/photo post that day, use: « 📢 Patrons de Cotonou ! Vos clients vous trouvent comment ? A bouche-à-oreille, B ils appellent pour demander le chemin, C Google Maps, D ils se perdent d'abord 😅 Répondez en commentaire. Votre page vérifiée, votre position exacte, votre Lien Ceety : gratuit sur https://ceetyboy.com/fr/offre-entreprises?utm_source=facebook&utm_campaign=cb90&utm_content=D037 #CeetyBoy #Cotonou229 #CotonouBusiness #BeninBusiness »
## Caption EN
(Stories have no caption.) The English line is under each French line. Tuesday feed question EN: « 📢 Business owners in Cotonou! How do customers find you? A word of mouth, B they call to ask the way, C Google Maps, D they get lost first. Answer in the comments. Your verified page, exact location and Ceety Link: free on https://ceetyboy.com/en/business-offer?utm_source=facebook&utm_campaign=cb90&utm_content=D037 #CeetyBoy #Cotonou229 #CotonouBusiness #BeninBusiness »
## WhatsApp status (FR, EN)
One status a day, 19:30 (Lead, WhatsApp Web): the frame named, the FR text + link (EN line only on the international account, if used). WhatsApp has no poll sticker: answers come back as replies.
- **Lundi 21 déc. / Monday 21 Dec** · image `1-mon/D036-ang-story-fr-9x16-1.png`
  FR : Ta maman t'envoie au marché. Lequel, maintenant ? 🛍️ Dantokpa ou Tokpa Yôyô ? Ceety Story épisode 11, aujourd'hui 12h30. Réponds-nous ici 👇 https://ceetyboy.com/fr/mon-lien?utm_source=whatsapp&utm_campaign=cb90&utm_content=D036-ang-story
  EN: Mum sends you to the market. Which one now? Dantokpa or Tokpa Yôyô? Ceety Story episode 11, today 12:30. Reply here. https://ceetyboy.com/en/my-link?utm_source=whatsapp&utm_campaign=cb90&utm_content=D036-ang-story
- **Mardi 22 déc. / Tuesday 22 Dec** · image `2-tue/D037-story-fr-9x16-2.png`
  FR : Patrons : comment vos clients vous trouvent ? A bouche-à-oreille, B ils appellent pour le chemin, C Google Maps, D ils se perdent d'abord 😅 Répondez A, B, C ou D. Votre page gratuite : https://ceetyboy.com/fr/offre-entreprises?utm_source=whatsapp&utm_campaign=cb90&utm_content=D037-story
  EN: Owners: how do customers find you? A word of mouth, B they call for the way, C Google Maps, D they get lost first. Reply A, B, C or D. Your free page: https://ceetyboy.com/en/business-offer?utm_source=whatsapp&utm_campaign=cb90&utm_content=D037-story
- **Mercredi 23 déc. / Wednesday 23 Dec** · image `3-wed/viral-19-story-fr-9x16-2.png` (fine on WhatsApp)
  FR : Il a recruté le meilleur livreur de Cotonou… mais il a oublié les 10 % de Tantie Rose 😂 Qui prend 10 % sur toi ? Réponds A, B ou C. https://ceetyboy.com/fr/?utm_source=whatsapp&utm_campaign=cb90&utm_content=viral-19-story
  EN: He hired the best delivery rider in Cotonou… but forgot Tantie Rose's 10 %. Who takes 10 % off you? Reply A, B or C. https://ceetyboy.com/en/?utm_source=whatsapp&utm_campaign=cb90&utm_content=viral-19-story
- **Jeudi 24 déc. / Thursday 24 Dec** · image `4-thu/W06-thu-story-fr-9x16-2.png`
  FR : Ce soir, c'est le réveillon 🎄 Tu es où ? A à la maison, B à l'église, C à la plage, D encore en route 🛵 Réponds-nous ! https://ceetyboy.com/fr/?utm_source=whatsapp&utm_campaign=cb90&utm_content=W06-thu-story
  EN: Tonight is Christmas Eve. Where are you? A home, B church, C the beach, D still on the road. Reply! https://ceetyboy.com/en/?utm_source=whatsapp&utm_campaign=cb90&utm_content=W06-thu-story
- **Vendredi 25 déc. / Friday 25 Dec** · image `5-fri/D040-tease-story-fr-9x16-2.png`
  FR : Joyeux Noël, Cotonou ! 🎄 Et une question : Benin City, vous êtes prêts ? A oui, venez vite, B j'ai de la famille là-bas, C Cotonou d'abord 😤 Votez A, B ou C. https://ceetyboy.com/fr/?utm_source=whatsapp&utm_campaign=cb90&utm_content=D040-tease-story
  EN: Merry Christmas, Cotonou! And a question: Benin City, are you ready? A yes, come quickly, B I have family there, C Cotonou first. Vote A, B or C. https://ceetyboy.com/en/?utm_source=whatsapp&utm_campaign=cb90&utm_content=D040-tease-story
- **Samedi 26 déc. / Saturday 26 Dec** · image `6-sat/D038-ang-story-fr-9x16-1.png`
  FR : POV : Noël à Cotonou. Tu vas où ? 🎄 Aéroport, Amazone ou Fidjrossè : ton premier arrêt ? Ce soir 19h30 en 3D. https://ceetyboy.com/fr/?utm_source=whatsapp&utm_campaign=cb90&utm_content=D038-ang-story
  EN: POV: Christmas in Cotonou. Where to? Airport, Amazone or Fidjrossè: your first stop? Tonight 7:30 pm in 3D. https://ceetyboy.com/en/?utm_source=whatsapp&utm_campaign=cb90&utm_content=D038-ang-story
- **Dimanche 27 déc. / Sunday 27 Dec** · image `7-sun/W06-sun-story-fr-9x16-2.png`
  FR : Quel coin de Cotonou on filme ensuite ? Ton quartier, ton carrefour, ta plage : réponds-nous ici 👇 https://ceetyboy.com/fr/cotonou?utm_source=whatsapp&utm_campaign=cb90&utm_content=W06-sun-story
  EN: Which corner of Cotonou do we film next? Your neighbourhood, your roundabout, your beach: reply here. https://ceetyboy.com/en/cotonou?utm_source=whatsapp&utm_campaign=cb90&utm_content=W06-sun-story
## First comment (pinned) FR / EN
— (stories)
## Alt text FR / EN
- 1-mon/D036-ang-story-fr-9x16-1.png: FR « Ta maman t'envoie au marché. Lequel, maintenant ? », sur dessin animé : un jeune homme au panier devant la maison, sa maman à la porte bleue · EN "Mum sends you to the market. Which one now?", over cartoon: a young man with a basket in front of the house, his mum at the blue door
- 1-mon/D036-ang-story-fr-9x16-2.png: FR « Le wax de maman : Dantokpa ou Tokpa Yôyô ? » et les choix A Dantokpa, B Tokpa Yôyô, sur dessin animé : un jeune homme au panier devant la maison, sa maman à la porte bleue · EN "Mum's wax print: Dantokpa or Tokpa Yôyô?", options A Dantokpa, B Tokpa Yôyô, over cartoon: a young man with a basket in front of the house, his mum at the blue door
- 1-mon/D036-ang-story-fr-9x16-3.png: FR « 5 000 FCFA une seule fois », sur Cotonou en 3D · EN "5,000 FCFA once", over Cotonou in 3D
- 2-tue/D036-ang-story-fr-9x16-1.png: FR « Tokpa Yôyô, au stade de l'Amitié. », sur fond bleu nuit Ceety Boy · EN "Tokpa Yôyô, at the Stade de l'Amitié.", over Ceety Boy navy background
- 2-tue/D037-story-fr-9x16-2.png: FR « Patrons : comment vos clients vous trouvent ? » et les choix A Le bouche-à-oreille, B Ils appellent pour demander le chemin, C Sur Google Maps, D Ils se perdent d'abord 😅, sur Cotonou en 3D vue d'en haut · EN "Owners: how do customers find you?", options A Word of mouth, B They call to ask the way, C On Google Maps, D They get lost first, over Cotonou in 3D from above
- 2-tue/D037-story-fr-9x16-3.png: FR « Votre commerce, à la bonne adresse. », sur Cotonou en 3D vue d'en haut · EN "Your business, at the right address.", over Cotonou in 3D from above
- 3-wed/viral-19-story-fr-9x16-1.png: FR « Il a recruté le meilleur livreur de Cotonou… », sur dessin animé : le livreur en casquette orange à la porte du bureau · EN "He hired the best delivery rider in Cotonou…", over cartoon: the delivery rider in an orange cap at the office door
- 3-wed/viral-19-story-fr-9x16-2.png: FR « Qui prend 10 % sur toi ? » et les choix A Le livreur, B Le cousin qui « connaît quelqu'un », C Personne, je négocie 😎, sur dessin animé : le livreur en casquette orange à la porte du bureau · EN "Who takes 10 % off you?", options A The delivery rider, B The cousin who « knows someone », C Nobody, I negotiate, over cartoon: the delivery rider in an orange cap at the office door
- 3-wed/viral-19-story-fr-9x16-3.png: FR « 5 000 FCFA une seule fois », sur Cotonou en 3D · EN "5,000 FCFA once", over Cotonou in 3D
- 4-thu/W06-thu-story-fr-9x16-1.png: FR « 2 543 vues en 19 heures. », sur fond bleu nuit Ceety Boy · EN "2,543 views in 19 hours.", over Ceety Boy navy background
- 4-thu/W06-thu-story-fr-9x16-2.png: FR « Ce soir, c'est le réveillon. Tu es où ? » et les choix A À la maison, en famille, B À l'église, C À la plage, D Encore en route 🛵, sur Cotonou en 3D vue d'en haut, la plage et l'océan · EN "Tonight is Christmas Eve. Where are you?", options A At home, with family, B At church, C At the beach, D Still on the road, over Cotonou in 3D from above, the beach and the ocean
- 5-fri/D040-tease-story-fr-9x16-1.png: FR « Joyeux Noël, Cotonou ! », sur la statue de la Place de l'Amazone en 3D · EN "Merry Christmas, Cotonou!", over the Place de l'Amazone statue in 3D
- 5-fri/D040-tease-story-fr-9x16-2.png: FR « Benin City, vous êtes prêts ? » et les choix A Oui, venez vite !, B J'ai de la famille là-bas, C Cotonou d'abord 😤, sur fond bleu nuit Ceety Boy · EN "Benin City, are you ready?", options A Yes, come quickly!, B I have family there, C Cotonou first, over Ceety Boy navy background
- 5-fri/D040-tease-story-fr-9x16-3.png: FR « 5 000 FCFA une seule fois », sur Cotonou en 3D · EN "5,000 FCFA once", over Cotonou in 3D
- 6-sat/D038-ang-story-fr-9x16-1.png: FR « POV : Noël à Cotonou. Tu vas où ? », sur la statue de la Place de l'Amazone en 3D · EN "POV: Christmas in Cotonou. Where to?", over the Place de l'Amazone statue in 3D
- 6-sat/D038-ang-story-fr-9x16-2.png: FR « Ton premier arrêt pour les fêtes ? » et les choix A Aéroport, B Place de l'Amazone, C Plage de Fidjrossè, sur Cotonou en 3D vue d'en haut, la plage et l'océan · EN "Your first stop these holidays?", options A Airport, B Place de l'Amazone, C Plage de Fidjrossè, over Cotonou in 3D from above, the beach and the ocean
- 7-sun/W06-sun-story-fr-9x16-1.png: FR « Cette semaine sur Ceety Boy », sur Cotonou en 3D vue d'en haut · EN "This week on Ceety Boy", over Cotonou in 3D from above
- 7-sun/W06-sun-story-fr-9x16-2.png: FR « Quel coin de Cotonou on filme ensuite ? », sur Cotonou en 3D vue d'en haut, la plage et l'océan · EN "Which corner of Cotonou do we film next?", over Cotonou in 3D from above, the beach and the ocean
## Credits line
Ville 3D Ceety Boy : données © contributeurs OpenStreetMap (ODbL) / Ceety Boy 3D city: data © OpenStreetMap contributors (ODbL). Cartoon frames: our own Studio films (ep 11, viral 19). No photo, no music, no Google frame. Fonts: Bricolage Grotesque, Figtree (OFL).
## Sources
See city-boy branch `cloud/2350-d037-stories` `docs/cloud/2350-d037-stories/README.md` « Sources » (every line, number and place → file + date read).
## Business pack
— (no single business featured)
## Posting table

| Platform | File | When (WAT) | How (who) | Comment |
|---|---|---|---|---|
| Instagram stories | every frame of the day folders (Wed 1–2 IG only; Sun recap = the 3-line file) | each day at the frame's time above | PromoRepublic `create_post` `post_type: story`, page 436219, `photo_urls` = jsDelivr of the CLEARED ceetyboy-media commit → `update_post propose:false` → read back (Lead, board 2435) | no stickers; answers come as comments / DMs |
| Facebook stories | the same frames except Wed 1–2; Sun recap = `7-sun/fb/…` | same times | PromoRepublic `post_type: story`, page 436220 (Lead, board 2435) | — |
| WhatsApp status | the frame + FR text above | 19:30 each day | WhatsApp Web on the Mac's Chrome, Ceety phone linked (Lead, board 2434) | add the line to `cloud/campaign/stats/hand-posted.csv` |
| Reels / YouTube Shorts / TikTok | — | — | not in this pack (the feed posts have their own POST.md); TikTok: no account (Henry 8 Nov) | — |
