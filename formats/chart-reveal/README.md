# Chart-reveal format ("Quiz Tok" style): idea, research, recipe, samples, next steps

**Status (13 Dec 2026, cloud session):** idea captured, format reverse-engineered from a viral TikTok account, a working
prototype video maker and 4 samples exist. Henry: « we have gotten 80% of what we are looking for ».
**⚠ Research is NOT complete.** Only one account (TikTok @quiz.tok296) was studied, and only 4 of its videos in detail.
**Do not start mass production before section 6 (topic research) is done.** Nothing has been posted.

Where things are:
| Path | What |
|---|---|
| `README.md` | this document (everything said and found, in one place) |
| `tool/chart_reveal.py` | prototype video maker (Python + Pillow + ffmpeg + Piper offline voice) |
| `tool/specs/*.json` | the 4 sample tables (one JSON per video) |
| `samples/*.mp4` | the 4 sample videos (1080×1920, 23–32 s) |
| `research/screenshots/` | Henry's phone screenshots of the Quiz Tok account (grid with view counts, 2- and 3-column videos) |
| `research/frames/` | one frame per second of the 3.9M-view painkiller video (how the reveal is timed) |

---

## 1. What Henry asked for (his words, kept so nothing is lost)

1. Henry saw a TikTok account (Quiz Tok, @quiz.tok296) whose videos get **thousands to millions of views** (3–4M on some).
   He binged it for ~30 min: « so engaging, so informative, so valuable. It gives me an immediate answer to a lot of things,
   even those that I'm not looking for ». He sees it as **a massive strategy for growing accounts that can work across platforms**
   (TikTok, Instagram, YouTube Shorts, Facebook).
2. **Goal:** adopt this format on top of what each account already posts and **test it**: where an account posts 1 a day,
   add this as a 2nd post a day.
3. **The most important thing is the concept / value relative to the audience**, not the template: every chart must be
   something people are looking for, makes sense for that channel, is genuinely informative, and has **general appeal**, so
   we can make it **in large numbers** and serve many people. « The idea of this is virality. » No vague or barely
   informative charts.
4. Accounts to cover: **BenInfo 24/7**, **Leadpreneur Academy** (education: people coming to study online or on campus,
   **HND conversion**), **Ceety Boy**, and the other projects in the repos.
5. **Topic research comes first** (section 6): before making videos, find content that is **already doing well** on TikTok,
   Instagram and YouTube in that category (already viral, lots of search, engagement, views), then apply this format to
   those topics. « We are not trying to just be putting out any other content. »
6. **Reuse research we already have** (section 7): we scraped data and researched content before in some repos; Leadpreneur
   has extensive research (content, HND conversions…), Ceety Boy has content-idea tables. Look at what we have, pick what
   suits this format, then do broader research only where it is missing.
7. **Quantity:** at least **30 topics per account**, each with its full table ready, so the first 30 can be posted and
   measured. (Henry also said « nothing less than 24 » — see open question Q1.)
8. **Tooling:** the video maker belongs inside **the SignForge video engine** (Henry's dedicated video tool for all videos).
   It accepts formats; when a format does not exist it creates a **category** and keeps all its components there so
   anything in that category reuses them. This format = a new category (section 9).
9. Corrections to the samples (section 8): BenInfo language, Ceety Boy language, pronunciation, a nicer pointer,
   Leadpreneur colours.
10. If the research can be done from a cloud session, fine; if not, it is done on the Mac.

---

## 2. The format in one paragraph

A vertical video showing **one table**. The left column is the **question / situation** (with a picture). The right
column(s) hold the **answer**, hidden under a bright coloured cover with the account's handle tiled on it. A big **pointer
hand** goes down the rows: it points at the question while the voice reads it, then at the cover, and **the cover slides
off that row's answer exactly when the voice says it**. All rows revealed → the full table stays on screen while the voice
says « comment / follow / save ». The video loops. 20–33 seconds.

### Why it works (what we observed)
- **An instant answer every ~2.7 s** → there is always a next payoff, so people watch to the end (and rewatch).
- **The hidden column is a guessing game** (the account is literally called *Quiz* Tok): people guess before the reveal.
- **The full table at the end is the "save" moment**: reference charts get **saved** (« for when I need it ») and **shared**
  (« send to mum »). Shares and saves are what make TikTok push a video.
- **Readable on mute**: picture + 1–3 words per cell.
- **One template, every day, high volume**: same look → recognisable; one chart is cheap to make (AI pictures + template).
- **Handle tiled on the cover** → re-uploads and screen recordings still carry the brand.
- **Personal, universal topics** (your body, your money, your next step) get the biggest numbers.

---

## 3. The evidence (numbers read from TikTok's own page data, 13 Dec 2026)

Account **Quiz Tok @quiz.tok296**: 133.5K followers, 738.7K likes, ~130 videos, bio « Test Your Brain! Daily Quizzes & Fun Challenges ».

| Video | Posted | Views | Likes | Saves | Shares | Comments | Length |
|---|---|---|---|---|---|---|---|
| 9 Painkillers and What Each One Is Used For | 13 Nov | **3.9M** | 146.1K (3.7%) | 55.5K (1.4%) | 50.4K (1.3%) | 1,202 | 31 s |
| What to Eat When You're Sick (« Eat Smart, Heal Faster ») | 16 Nov | **2.5M** | 83.8K (3.4%) | 40.1K (1.6%) | 27.0K (1.1%) | 771 | 21 s |
| 9 Habits That Destroy Your Kidneys | 8 Nov | **2.5M** | 72.8K (2.9%) | 28.7K (1.1%) | 43.0K (1.7%) | 638 | 33 s |
| 18 Foods Rich in Vitamins and Minerals | 11 Nov | 117.4K | 3,170 (2.7%) | 1,196 (1.0%) | 3,121 (2.7%) | 29 | 24 s |
| Eye Colors & Girls Status (3 columns, fun) | 17 Oct | n/a | 1,325 | 630 | 717 | **280** | — |
| Your Birth Month = Number of Babies (3 columns, fun) | 21 Oct | n/a | 504 | 160 | 282 | **80** | — |

From Henry's screenshot of the profile grid (views): Pain relief guide 3.9M · Symptoms & claimed causes 2.6M · What to eat
when sick 2.5M · Kidney health tips 2.5M · Belly pain guide 1.8M · How often should you change these 1.5M · Urine colour
meaning 995K · Best medicine for each problem 874K · Blood cells and their functions 168.6K.

**Lessons from the numbers**
1. **Useful beats fun by ~100×.** The October fun charts (eye colour, birth month) got hundreds of likes but a high comment
   ratio (16–21% of likes). The November **useful** charts (health) got millions of views and tens of thousands of saves
   and shares. The October captions carried `#unfreezemyaccount` (the account was struggling); it **took off in November
   when it switched to useful guides**. → Mostly useful charts; a few fun ones for comments.
2. Healthy targets for our test: **saves 1.0–1.6 % of views, shares 1.1–1.7 % of views**.
3. Comments are low on useful charts (~0.03 % of views); fun charts and « write yours in the comments » bring comments.

---

## 4. The exact recipe (from the 3.9M video, one frame per second: `research/frames/`)

| Time | What happens |
|---|---|
| 0 s | Table already on screen: title pill, column headers, 9 question rows with pictures; whole answer column covered. No intro, no face. |
| ~1 s | **First answer revealed** (Menstrual pain → Mefenamic acid). |
| 1–25 s | **9 answers in ~24 s ≈ one every 2.7 s.** Per row: pointer on the question (left) → pointer moves to the cover → cover slides down one row → answer shown (picture of the item + its name). |
| ~10 s | Table scrolls up so the active row stays mid-screen (only when the table is taller than the screen). |
| 25–31 s | **Full table held ~6 s** with the closing line; then loops. |

**Layout / look**
- 9:16, white background, a rounded **title pill** in a strong colour, a 2–4-column grid with bold black outlines.
- Every cell: a glossy 3D-style **AI picture** + 1–3 bold words.
- The **cover**: one bright block (lime green, magenta…) over the answer column(s), with the **next row to reveal in a second
  colour** (cyan), and the account handle tiled faintly on it.
- The **pointer**: a big glossy 3D foam hand (« ☝ ») on a metal stick, colour matched to the theme (blue for health,
  pink for girls' topics). It bobs slightly.
- Some videos add **on-screen captions** of the voice at the bottom (good for mute viewers).

**Column variants (same mechanics)**
- **2 columns:** question → answer (painkillers, food when sick, kidney habits).
- **3 columns:** label → picture (often a **hint** of the answer: the birth-month picture shows the number of babies) → answer.
  Or question → answer 1 → answer 2 (« need vitamin D → eat X and Y »).
- **4 columns:** question → 3 answers (Henry has samples; to be added). Henry: « they are all the same thing ».

**Voice-over pattern** (one sentence per row, the pointer follows the voice):
- 2 columns: « **For [problem], use [answer].** »
  Real sample (painkillers): « For menstrual pain, use mefenamic acid. For gout pain, use indomethacin. For joint pain and
  arthritis, use celecoxib. For arthritis pain, use diclofenac. For migraine, use naproxen. For after surgery, use ketorolac.
  For headache and fever, use paracetamol. For inflammation, use aceclofenac. For toothache, use ibuprofen.
  **Comment your thoughts. Follow for more. Save this video for later.** For menstrual pain, … »
- 3 columns: « **If you were born in [X], you have [Y], [a short feeling line].** »
  Real sample: « If you were born in January, you have 2 babies, a small and happy family. If you were born in February,
  you have 1 baby, a simple and loving bond. … If you were born in December, you have 2 babies, a loving and cozy family.
  If you were born in January, … »
- **Loop trick:** the audio is built to run straight into its own start (both samples end by starting row 1 again), so the
  restart is seamless and people watch 1.5–2× without noticing.

**Titles** state the count and the promise: « 9 Painkillers and What Each One Is Used For », « 6 nutrients, 18 foods ».
**Captions**: the promise again + 3–5 hashtags.

---

## 5. Our rules for this format

1. **Topic first** (section 6): only topics proven to be in demand. General appeal, mass-producible series.
2. **Mostly useful (~5 of 7), some fun (~2 of 7)** per week.
3. **Every row must be true and sourced.** Anything that moves (prices, rates, rotas) is re-checked the morning it is posted.
   A wrong chart that gets shared damages trust more than a normal post.
4. **No medical / medication advice copied from Quiz Tok** for our accounts (it can hurt people and TikTok removes it),
   unless each row comes from an official source.
5. One template per account (colours, pointer, cover, handle), reused every day.
6. 9 rows (6–12 ok), 20–33 s, first answer by ~1 s, ~2.7 s per row, full table held 5–6 s, seamless loop.
7. Ceety Boy game footage goes through the Studio render (repo rule D-128); never screen-capture the normal game.
8. Henry watches every video before it goes anywhere.

---

## 6. Topic research to do BEFORE making videos (not done yet)

For **each account / category**:
1. Find what is **already working** in that category on **TikTok, Instagram and YouTube (Shorts)**: top videos and accounts,
   views / saves / shares, what they answer. Also search volume (what people type: Google, TikTok search suggestions).
2. Keep the topics that are proven (viral, high engagement, many searches) **and** fit our account and audience.
3. For each kept topic write the **full table** (title, headers, 6–12 rows, answers, sources, voice lines).
4. Target: **30 topics per account**, tables ready, so the first 30 can be posted in order and measured.

**What a cloud session can and cannot do (tested 13 Dec):**
- ✅ Open single public TikTok video pages in a headless browser and read exact stats (views, likes, saves, shares, comments,
  caption, date, length), and capture frames at any second.
- ❌ Instagram (no access), TikTok profile video lists (blocked when not logged in), sound (frames only, no audio).
- ❌ vidIQ (no credits left), Apify (not connected to cloud sessions).
- → **Do the broad research on the Mac** (Claude in Chrome / Apify / vidIQ with credits), or connect Apify at
  claude.ai/customize/connectors for cloud sessions.

---

## 7. Research and content we already have (reuse before new research)

Found in `oko0boh/city-boy` branch `journey/auto` (13 Dec):
- `data/content/beninfo247-90d.csv|json`, `docs/cloud/157-beninfo247-90d/` (BenInfo 90-day English-first calendar, task 157)
- `docs/cloud/1863-beninfo-content/` (BenInfo 14 days, FR first: pharmacies de garde, routes, fuel, FX, emergency numbers; every fact sourced) → several rows are chart-ready (emergency numbers, EUR→FCFA, route km).
- `data/content/calendar-90d.csv`, `data/content/plan-90d.json` (Ceety Boy 90-day plan)
- `docs/cloud/067-social-series-drafts/` (Ceety Boy series: guess-the-roundabout Q/R, monuments, quartiers, phrases)
- `docs/cloud/068-content-drafts-weeks-1-2/` (then/now, guess answer, address challenge, place story, quartier…)
- Route pages ceetyboy.com/fr/itineraire/* (distances from OSM) · landmarks / monuments data.

**Not found in the 4 repos this session can see:** the **Leadpreneur Academy / HND conversion research**. Henry says it
exists (extensive). Likely on the Mac or in other folders (the laptop-migration note lists `student_info`, `beninfo247`,
`benin-business-directory`, `leads_scraper`…). → Mac: locate it and list it here.

---

## 8. The 4 samples and Henry's corrections

| # | File | Account | Angle | Columns | Voice |
|---|---|---|---|---|---|
| 1 | `1-beninfo-euro-fcfa.mp4` | BenInfo 24/7 | money: 1 € … 500 € → FCFA (fixed rate 655.957, rounded) | 2 | FR |
| 2 | `2-leadpreneur-campus-french.mp4` | Leadpreneur Academy | « Studying in Benin? French words you need on campus » | 2 | EN question, FR answer |
| 3 | `3-ceetyboy-km-cotonou.mp4` | Ceety Boy | real road distances from our route pages | 3 | FR |
| 4 | `4-ceetyboy-mois-quartier.mp4` | Ceety Boy | fun: birth month = your Cotonou neighbourhood | 3 | FR |

**Henry's verdict: ~80 % there.** Corrections:
1. **BenInfo language → English first.** BenInfo's audience is mostly English speakers (people coming from Nigeria…).
   Drop in French only sometimes. (Sample 1 is in French → redo in English.) ⚠ Note: the 14-day calendar in
   `docs/cloud/1863-beninfo-content/` is French-first; it should be checked against this (open question Q3).
2. **Ceety Boy language:** French is the current focus, but **also test English** versions.
3. **Pronunciation:** some words were wrong; **« Certificate » was not pronounced at all** (another word was said) in the
   Leadpreneur sample. Cause: the free offline Piper voice used in the cloud. → Use the proper voice tools (Voicebox on the
   Mac, or another quality voice) and **listen to every word** before a video is approved.
4. **The pointer must be more beautiful**: a glossy 3D foam hand like Quiz Tok's (the sample uses a flat emoji on a stick).
5. **Leadpreneur colours were not clear** (orange cover with a dark pattern, blue/orange mix). → Redo with Leadpreneur's
   real brand colours and strong contrast.
6. Pictures are emoji placeholders → use glossy 3D AI pictures in one consistent style per account.
7. Not yet built: seamless audio loop, on-screen captions, table scrolling for >9 rows, 4-column layout.

---

## 9. For the SignForge video engine (new category « chart-reveal »)

The prototype here should be **moved into SignForge as its own category**, so every chart-reveal video reuses the same parts.

**Components to keep**
1. **Spec (one JSON per video):** `title`, `subtitle`, `headers[]`, `col_weights[]`, `rows[]` (each: `cells[]` with
   `icon`/`image` + `text`; `say_q`; `say_a`; optional per-part voice), `answer_cols`, `say_cta`, `handle`, `footer`
   (source line), `voice`, `theme` (bg, title, header, grid, cells, cover, cover_next, pointer colours), language.
2. **Table renderer** (title pill, grid, picture + text fitting).
3. **Cover renderer** (answer columns, next-row highlight, tiled handle).
4. **Pointer** (3D hand asset per theme colour, bob animation, question → answer path).
5. **Voice timeline:** each row voiced in two parts (question, answer); the cover reveal fires at the start of the answer
   audio, so picture and voice stay in sync whatever the voice speed. Closing line while the full table holds.
6. **Encoder:** 1080×1920, 30 fps, H.264 + AAC.

**Account themes to define:** BenInfo (green / Benin flag yellow-red), Ceety Boy (navy #0F172A, yellow #FACC15, white
#F8FAFC), Leadpreneur (its real brand colours, TBC).

Run the prototype: `python tool/chart_reveal.py tool/specs/<file>.json [out_dir]` with env `PIPER_BIN`, `PIPER_VOICES`
(Piper voice models `fr_FR-siwis-medium`, `en_US-ryan-high`), `CR_WORK` (temp folder). Needs Pillow, ffmpeg,
Noto Color Emoji and Inter fonts.

---

## 10. The test (after the topics are ready)

- Each account: its normal daily post **+ 1 chart-reveal a day** (2 a day), same hour each day.
- Post the first 30 in order; record per video: views, likes, **saves**, **shares**, comments, average watch time.
- Compare with the account's normal posts and with the targets in section 3 (saves 1.0–1.6 %, shares 1.1–1.7 % of views).
- After 7 days: keep the angles that hit the targets, drop the rest, write the result here.

---

## 11. Open questions for Henry

- **Q1** Topics per account: 30 (your last number) or at least 24? Assumed **30**.
- **Q2** Which accounts count as « the other repos / projects » besides BenInfo, Leadpreneur Academy and Ceety Boy?
- **Q3** BenInfo: English first from now on, also for the daily posts in the 1863 calendar (which is French first)?
- **Q4** Where is the Leadpreneur / HND research (folder or repo)?
- **Q5** Leadpreneur Academy brand colours and handles (TikTok / Instagram)?
- **Q6** Which voice tool for production (Voicebox on the Mac, or another)?
- **Q7** The 4-column samples you mentioned (to add to section 4).

## 12. Mac checklist (in order)
1. Answer Q1–Q7.
2. Find the existing research (section 7) and list it here.
3. Do the topic research (section 6) per account → 30 topics each, with full tables.
4. Move the tool into SignForge as the « chart-reveal » category (section 9) and apply the corrections (section 8).
5. Make the first week, Henry approves, post, measure (section 10).
