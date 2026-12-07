// bun plan-c.ts <fr|en>  (board 2361; host corners 2362, format C = J layout + E freezes on BOTH halves + 2D host)
// -> $S/build/out/C-<lang>/frames.json + plan.json. Shared helpers copied from plan.ts (2307).
const fmt = "C"; const lang = Bun.argv[2] as "fr" | "en";
const S = process.env.S ?? "<work>"; // work dir: stt-words-*.json, build/jbg/NNNN.jpg (J base frames)
const V = "/home/user/ceetyboy-media/reponses/01/voice";
const words: Record<string, [number, number, string][]> = await Bun.file(`${S}/stt-words-${lang}.json`).json();
const FPS = 30;
type Cue = [string, string]; // [whisper start-word prefix, caption text]
// board 2362: \u00a0 (non-breaking space) inside dates, numbers and « took up arms » in the E captions, so no word sits alone on line 2.
const CUES: Record<string, Cue[]> = {
  "J-fr": [["tout", "Tout le monde filme le sapin…"], ["mais", "…mais regarde qui garde ce rond-point :"], ["biog", "**Bio Guéra.**"], ["hér", "Héros national."],
    ["tomb", "Tombé le **17 décembre 1916** en combattant l'armée coloniale."], ["ce", "Ce Noël, ça fait **110\u00a0ans**."], ["fais", "Fais le tour avec lui dans **Ceety Boy**."], ["cityboy", "ceetyboy.com"]],
  "J-en": [["every", "Everyone's filming the tree…"], ["but", "…but look who guards this roundabout:"], ["biog", "**Bio Guéra.**"], ["national", "National hero."],
    ["he=", "He fell on **17 December 1916** fighting the colonial army."], ["this", "This Christmas, that's **110 years**."], ["drive", "Drive around him in **Ceety Boy**."], ["cityboy", "ceetyboy.com"]],
  "R-fr": [["le", "Le Bénin honore l'Afrique… avec un sapin ?"], ["attends", "Attends."], ["regarde", "Regarde le cavalier juste à côté."], ["c", "C'est **Bio Guéra**."],
    ["né", "Né en **1856**, il a tenu tête à l'armée coloniale française dans le Borgou,"], ["jusqu", "jusqu'au **17 décembre 1916**, le jour où il est tombé."],
    ["hér", "Héros national depuis **1975**."], ["ce", "Ce Noël, ça fait **110\u00a0ans**."], ["alors", "Alors quand tu passes devant le sapin, salue-le."],
    ["toi", "Toi, tu connaissais son histoire ?"], ["dis", "Dis-moi en commentaire."]],
  "R-en": [["benin", "Benin honours Africa… with a Christmas tree?"], ["wait", "Wait."], ["look", "Look at the rider right next to it."], ["that", "That's **Bio Guéra**."],
    ["born", "Born in **1856**, he stood up to the French colonial army in northern Benin"], ["until", "until **17 December 1916**, the day he fell."],
    ["a", "A national hero since **1975**."], ["this", "This Christmas marks **110 years**."], ["so", "So when you pass the tree, salute him."],
    ["did", "Did you know his story?"], ["tell", "Tell me in the comments."]],
  "E-fr-1": [["ce", "Ce sapin, tout Cotonou le filme."], ["mais", "Mais le vrai sujet, c'est lui."]],
  "E-fr-2": [["biog", "**Bio Guéra.**"], ["un", "Un prince baatonu du Borgou, éduqué au cheval, à l'arc et aux flèches."]],
  "E-fr-3": [["quand", "Quand la France a voulu imposer le travail forcé et l'impôt, il a pris les armes."], ["il", "Il a même organisé le siège de Bembéréké."]],
  "E-fr-4": [["il", "Il est tombé le **17\u00a0décembre\u00a01916**."], ["hér", "Héros national depuis **1975**."]],
  "E-fr-5": [["sa", "Sa statue : **7\u00a0mètres** de cuivre sur acier,"], ["dévo", "dévoilée le **30\u00a0juillet\u00a02022**, le même jour que l'Amazone."]],
  "E-fr-6": [["ce", "Ce Noël, ça fait **110\u00a0ans**."], ["le", "Le sapin brille, mais n'oublie pas qui est à côté."], ["cityboy", "**Ceety Boy**, ceetyboy.com."]],
  "E-en-1": [["all", "All of Cotonou is filming this tree."], ["but", "But the real story is him."]],
  "E-en-2": [["biog", "**Bio Guéra.**"], ["a", "A Baatonu prince from Borgou, raised on horseback with bow and arrows."]],
  "E-en-3": [["when", "When France imposed forced labour and taxes, he took\u00a0up\u00a0arms."], ["he", "He even led the siege of Bembéréké."]],
  "E-en-4": [["he", "He fell on **17\u00a0December\u00a01916**."], ["a", "A national hero since **1975**."]],
  "E-en-5": [["his", "His statue: **7\u00a0metres** of copper on steel,"], ["unveil", "unveiled on **30\u00a0July\u00a02022**, the same day as the Amazon."]],
  "E-en-6": [["this", "This Christmas marks **110\u00a0years**."], ["the", "The tree shines, but don't forget who stands beside it."], ["cityboy", "**Ceety Boy**, ceetyboy.com."]],
};
// board 2364: these captions left one word alone on line 2 (inspector 2363, F-2); they are drawn with text-wrap: balance (same box size).
const BALANCE = new Set(["Ce sapin, tout Cotonou le filme.", "Il a même organisé le siège de Bembéréké.", "All of Cotonou is filming this tree.", "He even led the siege of Bembéréké."]);
const dur = async (f: string) => Number((await Bun.$`ffprobe -v error -show_entries format=duration -of csv=p=0 ${f}`.text()).trim());
const norm = (s: string) => s.toLowerCase().replace(/[^a-zà-ÿ0-9]/g, "");
// timed captions + word list for one voice file placed at offset
async function line(key: string, offset: number) {
  const file = `${V}/${key}.mp3`; const w = words[file]; if (!w) throw new Error("no stt " + file);
  const d = await dur(file); const cues = CUES[key]; const out: { a: number; b: number; text: string }[] = []; let wi = 0;
  for (const [hint, text] of cues) {
    const ok = (t: string) => hint.endsWith("=") ? norm(t) === norm(hint) : norm(t).startsWith(norm(hint));
    while (wi < w.length && !ok(w[wi][2])) wi++;
    if (wi >= w.length) throw new Error(`cue ${key} '${hint}' not found`);
    out.push({ a: offset + w[wi][0] - 0.05, b: 0, text }); wi++;
  }
  for (let i = 0; i < out.length; i++) out[i].b = i + 1 < out.length ? out[i + 1].a : offset + Math.min(d, w[w.length - 1][1] + 0.5);
  return { file, offset, d, end: offset + d, cues: out, words: w.map(([a, b, t]) => [offset + a, offset + b, t] as [number, number, string]) };
}
const vowels = (t: string) => { const v = t.toLowerCase().normalize("NFD").replace(/[^aeiouy]/g, "").replace(/[iy]/g, "e").replace(/u/g, "o").replace(/(.)\1+/g, "$1"); return (v || "e").slice(0, 4); };
const ease = (x: number) => x <= 0 ? 0 : x >= 1 ? 1 : 1 - Math.pow(1 - x, 3);
function mouthAt(t: number, ws: [number, number, string][]) {
  for (const [a, b, txt] of ws) if (t >= a && t < b) { const v = vowels(txt), n = v.length; const x = (t - a) / (b - a) * n; const k = Math.min(n - 1, Math.floor(x)); return (x % 1) < 0.7 ? v[k] : "closed"; }
  return null;
}
const blinkAt = (t: number) => { const p = t % 3.7; return p < 0.05 ? 1 : p < 0.1 ? 0.5 : 0; };
type Win = { a: number; b: number; pose?: string; brow?: number };
function host(t: number, ws: [number, number, string][], wins: Win[], restMouth = "smile") {
  const speaking = ws.some(([a, b]) => t >= a - 0.05 && t < b + 0.1);
  let pose = "rest", armT = 0, brow = 0;
  for (const w of wins) if (t >= w.a - 0.4 && t < w.b + 0.4) {
    if (w.pose) { pose = w.pose; armT = t < w.a ? ease((t - (w.a - 0.4)) / 0.4) : t > w.b ? 1 - ease((t - w.b) / 0.4) : 1; }
    if (w.brow != null && t >= w.a && t < w.b) brow = w.brow;
  }
  if (pose !== "rest" && armT < 0.01) pose = "rest";
  return { mouth: mouthAt(t, ws) ?? (speaking ? "closed" : restMouth), blink: blinkAt(t), pose, armT: pose === "rest" ? 1 : armT, look: pose === "point" && armT > 0.5 ? 0.6 : 0,
    brow: brow || (pose === "point" && armT > 0.5 ? 0.6 : 0), bob: Math.sin(t * 2 * Math.PI / 2.4) * 4, tilt: speaking ? Math.sin(t * 5) * 1.6 : 0 };
}
const capAt = (t: number, cues: { a: number; b: number; text: string }[]) => cues.find((c) => t >= c.a && t < c.b)?.text ?? null;
const at = (ws: [number, number, string][], hint: string, from = 0) => { const i = ws.findIndex(([a, , t], j) => a >= from && norm(t).startsWith(norm(hint))); if (i < 0) throw new Error("word " + hint); return ws[i]; };


const frames: any[] = []; const voices: any[] = [];
const label = lang === "fr" ? ["EN VRAI", "DANS CEETY BOY"] : ["REAL LIFE", "IN CEETY BOY"];
const chips = lang === "fr" ? ["Bio Guéra · 1856–1916", "Résistance · 1897–1916", "17.12.1916", "7 m · cuivre sur acier · 2022", "110 ans"] : ["Bio Guéra · 1856–1916", "Resistance · 1897–1916", "17.12.1916", "7 m · copper on steel · 2022", "110 years"];
// Same play/freeze plan as E (2307). A freeze holds BOTH halves (source + twin) on the same frame.
// board 2362: host corner per freeze, picked on the twin's freeze frames at full size. Head box (hat to chin, with bob and tilt) =
// x + s*[187, 513], y + s*[154, 486], kept inside x <= 960 (right 120 px = platform buttons) and y <= 1670 (bottom 250 px = name + caption).
type Pos = { x: number; y: number; s: number };
const at2362 = (s: number, o: { right?: number; left?: number; chin: number }): Pos =>
  ({ s, x: Math.round(o.right != null ? o.right - s * 513 : o.left! - s * 187), y: Math.round(o.chin - s * 486) });
const BR = at2362(0.65, { right: 940, chin: 1660 });   // 2.0 s, 7.5 s: right of the plinth (plinth ends x ~680)
const BL = at2362(0.65, { left: 10, chin: 1660 });     // 12.0 s: left of the tail (tail starts x ~255), torso left of the plinth face
const BR14 = at2362(0.5, { right: 955, chin: 1665 });  // 14.0 s: right of the hoof (x <= 775); smaller so the torso clears the plinth edge + plaque. Left side: the wave hand would cover the tail.
type Seg = { kind: "play"; from: number; to: number } | { kind: "freeze"; at: number; pos: Pos; lines: { n: number; chip: string | null; pose?: string }[] };
const segs: Seg[] = [
  { kind: "play", from: 0, to: 2.0 },
  { kind: "freeze", at: 2.0, pos: BR, lines: [{ n: 1, chip: null, pose: "point" }, { n: 2, chip: chips[0] }] },
  { kind: "play", from: 2.0, to: 7.5 },
  { kind: "freeze", at: 7.5, pos: BR, lines: [{ n: 3, chip: chips[1] }] },
  { kind: "play", from: 7.5, to: 12.0 },
  { kind: "freeze", at: 12.0, pos: BL, lines: [{ n: 4, chip: chips[2] }] },
  { kind: "play", from: 12.0, to: 14.0 },
  { kind: "freeze", at: 14.0, pos: BR14, lines: [{ n: 5, chip: chips[3] }, { n: 6, chip: chips[4], pose: "wave" }] },
];
let t = 0; const timeline: { t0: number; t1: number; seg: Seg; lines?: any[] }[] = [];
for (const s of segs) {
  if (s.kind === "play") { timeline.push({ t0: t, t1: t + (s.to - s.from), seg: s }); t += s.to - s.from; continue; }
  const t0 = t; let c = timeline.length === 1 ? 0.4 : t + 0.45; const ls = [];
  for (const l of s.lines) { const L = await line(`E-${lang}-${l.n}`, c); voices.push(L); ls.push({ ...l, L }); c = L.end + 0.35; }
  t = c + 0.25; timeline.push({ t0, t1: t, seg: s, lines: ls });
}
const main = Math.ceil(t * FPS) / FPS; const last = timeline.length - 1;
// Host on screen: from 0.3 s (line 1 starts during the first play) through freeze 1, then on every freeze. Slides in/out from the right.
// board 2362: he fades in/out in place (no slide), so his head never crosses the right 120 px.
const hostOn = timeline.map((e, k) => e.seg.kind === "freeze" ? { a: k === 1 ? 0.3 : e.t0, b: e.t1, last: k === last, pos: e.seg.pos } : null).filter(Boolean) as { a: number; b: number; last: boolean; pos: Pos }[];
const allCues = voices.flatMap((v: any) => v.cues); const allWords = voices.flatMap((v: any) => v.words);
const poseWins: Win[] = timeline.flatMap((e) => (e.lines ?? []).filter((l: any) => l.pose).map((l: any) => ({ a: l.L.offset, b: l.L.end, pose: l.pose })));
const BG = (st: number) => `jbg/${String(Math.min(450, Math.round(st * FPS) + 1)).padStart(4, "0")}.jpg`;
for (let i = 0; i < main * FPS; i++) {
  const tt = i / FPS; const k = timeline.findIndex((x) => tt >= x.t0 && tt < x.t1); const e = timeline[k < 0 ? last : k];
  const st = e.seg.kind === "play" ? e.seg.from + (tt - e.t0) : e.seg.at;
  const f: any = { bg: BG(st), band: label, cap: capAt(tt, allCues), capBottom: 915, bal: BALANCE.has(capAt(tt, allCues) ?? "") || undefined, freeze: e.seg.kind === "freeze" ? 1 : 0 };
  const h = hostOn.find((w) => tt >= w.a && tt < w.b);
  if (h) {
    const inT = ease((tt - h.a) / 0.35), outT = h.last ? 0 : ease((tt - (h.b - 0.3)) / 0.3);
    f.host = host(tt, allWords, poseWins); f.hostPos = h.pos; f.hostOp = +(inT * (1 - outT)).toFixed(3); f.hostSc = +(0.9 + 0.1 * inT - 0.1 * outT).toFixed(3);
  }
  if (e.seg.kind === "freeze") {
    const ls = e.lines!; const cur = [...ls].reverse().find((l: any) => tt >= l.L.offset - 0.1) ?? ls[0];
    if (cur.chip) { f.chip = cur.chip; f.chipOp = Math.min(1, Math.max(0, (tt - cur.L.offset + 0.1) / 0.25)); }
  }
  frames.push(f);
}
const dir = `${S}/build/out/${fmt}-${lang}`; await Bun.$`mkdir -p ${dir}`;
await Bun.write(`${dir}/frames.json`, JSON.stringify(frames));
await Bun.write(`${dir}/plan.json`, JSON.stringify({ main, freezes: timeline.filter((e) => e.seg.kind === "freeze").map((e: any) => ({ at: e.seg.at, from: +e.t0.toFixed(2), to: +e.t1.toFixed(2) })), voices: voices.map((v) => ({ file: v.file, offset: +v.offset.toFixed(3) })) }, null, 1));
console.log(fmt, lang, "frames", frames.length, "main", main.toFixed(2), "voices", voices.map((v) => v.offset.toFixed(2)).join(","));
