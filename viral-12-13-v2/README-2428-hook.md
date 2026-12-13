# Viral #13 « J'arrive » v2 — hook re-cut (board 2428)

`viral-13-j-arrive-v2-hook.mp4` replaces `viral-13-j-arrive-v2.mp4` for the YouTube Short of Wed 16 Dec 12:30 WAT, **after Henry's yes**.
On the Mac: `~/Desktop/1 CEETY BOY/2 Reels/Viral tests/13 J'arrive - viral test 13 v2 hook.mp4`.

- Fix: the « Tu es où ? » bubble pops in at 0.30 s (was ~0.75 s), so the hook text is on screen by 0.5 s.
- Only 0–1.33 s changed. 4–24 s is frame-identical (480/480 frame MD5s), audio byte-identical, 24.000 s, 1080×1920, 24 fps.
- Hook gate: `GREEN … frame 1 moves · hit at 0 s · text in at 0.3 s (pop) · 6 events before 3 s` (before: RED, text at 0.75 s).
- Before/after frames at 0, 0.2, 0.5, 1 s: `2428-proof/after-vs-before-sheet.png`. Full notes: city-boy branch `cloud/2428-hook-recut-13`, `docs/cloud/2428-hook-recut-13/README.md`.
- Trade-off: v2's word-by-word yellow highlight (0.75–1.3 s) is covered; the text stays white.
