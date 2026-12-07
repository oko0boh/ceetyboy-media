// bun plan.ts <J|R|E> <fr|en>  -> out/<fmt>-<lang>/frames.json + audio.json (voice offsets) + main length
const [fmt, lang] = Bun.argv.slice(2) as [string, "fr" | "en"];
const S = "<work>";
const V = "/home/user/ceetyboy-media/reponses/01/voice";
const words: Record<string, [number, number, string][]> = await Bun.file(`${S}/stt-words-${lang}.json`).json();
const FPS = 30;
type Cue = [string, string]; // [whisper start-word prefix, caption text]
const CUES: Record<string, Cue[]> = {
  "J-fr": [["tout", "Tout le monde filme le sapin…"], ["mais", "…mais regarde qui garde ce rond-point :"], ["biog", "**Bio Guéra.**"], ["hér", "Héros national."],
    ["tomb", "Tombé le **17 décembre 1916** en combattant l'armée coloniale."], ["ce", "Ce Noël, ça fait **110 ans**."], ["fais", "Fais le tour avec lui dans **Ceety Boy**."], ["cityboy", "ceetyboy.com"]],
  "J-en": [["every", "Everyone's filming the tree…"], ["but", "…but look who guards this roundabout:"], ["biog", "**Bio Guéra.**"], ["national", "National hero."],
    ["he=", "He fell on **17 December 1916** fighting the colonial army."], ["this", "This Christmas, that's **110 years**."], ["drive", "Drive around him in **Ceety Boy**."], ["cityboy", "ceetyboy.com"]],
  "R-fr": [["le", "Le Bénin honore l'Afrique… avec un sapin ?"], ["attends", "Attends."], ["regarde", "Regarde le cavalier juste à côté."], ["c", "C'est **Bio Guéra**."],
    ["né", "Né en **1856**, il a tenu tête à l'armée coloniale française dans le Borgou,"], ["jusqu", "jusqu'au **17 décembre 1916**, le jour où il est tombé."],
    ["hér", "Héros national depuis **1975**."], ["ce", "Ce Noël, ça fait **110 ans**."], ["alors", "Alors quand tu passes devant le sapin, salue-le."],
    ["toi", "Toi, tu connaissais son histoire ?"], ["dis", "Dis-moi en commentaire."]],
  "R-en": [["benin", "Benin honours Africa… with a Christmas tree?"], ["wait", "Wait."], ["look", "Look at the rider right next to it."], ["that", "That's **Bio Guéra**."],
    ["born", "Born in **1856**, he stood up to the French colonial army in northern Benin"], ["until", "until **17 December 1916**, the day he fell."],
    ["a", "A national hero since **1975**."], ["this", "This Christmas marks **110 years**."], ["so", "So when you pass the tree, salute him."],
    ["did", "Did you know his story?"], ["tell", "Tell me in the comments."]],
  "E-fr-1": [["ce", "Ce sapin, tout Cotonou le filme."], ["mais", "Mais le vrai sujet, c'est lui."]],
  "E-fr-2": [["biog", "**Bio Guéra.**"], ["un", "Un prince baatonu du Borgou, éduqué au cheval, à l'arc et aux flèches."]],
  "E-fr-3": [["quand", "Quand la France a voulu imposer le travail forcé et l'impôt, il a pris les armes."], ["il", "Il a même organisé le siège de Bembéréké."]],
  "E-fr-4": [["il", "Il est tombé le **17 décembre 1916**."], ["hér", "Héros national depuis **1975**."]],
  "E-fr-5": [["sa", "Sa statue : **7 mètres** de cuivre sur acier,"], ["dévo", "dévoilée le **30 juillet 2022**, le même jour que l'Amazone."]],
  "E-fr-6": [["ce", "Ce Noël, ça fait **110 ans**."], ["le", "Le sapin brille, mais n'oublie pas qui est à côté."], ["cityboy", "**Ceety Boy**, ceetyboy.com."]],
  "E-en-1": [["all", "All of Cotonou is filming this tree."], ["but", "But the real story is him."]],
  "E-en-2": [["biog", "**Bio Guéra.**"], ["a", "A Baatonu prince from Borgou, raised on horseback with bow and arrows."]],
  "E-en-3": [["when", "When France imposed forced labour and taxes, he took up arms."], ["he", "He even led the siege of Bembéréké."]],
  "E-en-4": [["he", "He fell on **17 December 1916**."], ["a", "A national hero since **1975**."]],
  "E-en-5": [["his", "His statue: **7 metres** of copper on steel,"], ["unveil", "unveiled on **30 July 2022**, the same day as the Amazon."]],
  "E-en-6": [["this", "This Christmas marks **110 years**."], ["the", "The tree shines, but don't forget who stands beside it."], ["cityboy", "**Ceety Boy**, ceetyboy.com."]],
};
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

const frames: any[] = []; const voices: any[] = []; let main = 0; let srcSpeed = 1;
const label = lang === "fr" ? ["EN VRAI", "DANS CEETY BOY"] : ["REAL LIFE", "IN CEETY BOY"];
if (fmt === "J") {
  const L = await line(`J-${lang}`, 0.25); voices.push(L); main = 15.0;
  for (let i = 0; i < main * FPS; i++) { const t = i / FPS; frames.push({ bg: `jbg/${String(i + 1).padStart(4, "0")}.jpg`, band: label, cap: t < 14.9 ? capAt(t, L.cues) : null, capBottom: 915 }); }
} else if (fmt === "R") {
  const L = await line(`R-${lang}`, 0.4); voices.push(L); main = Math.ceil((L.end + 0.8) * FPS) / FPS;
  srcSpeed = 14.8 / main; const nbg = Number((await Bun.$`ls ${S}/build/frames/rbg-${lang}`.text()).trim().split("\n").length);
  const w = L.words; const p1 = at(w, lang === "fr" ? "regarde" : "look"), p2 = at(w, lang === "fr" ? "biog" : "biog"), wt = at(w, lang === "fr" ? "attends" : "wait"), q = at(w, lang === "fr" ? "dis" : "tell");
  const wins: Win[] = [{ a: p1[0], b: p2[1] + 0.3, pose: "point" }, { a: wt[0] - 0.1, b: wt[1] + 0.3, brow: 1 }, { a: q[0], b: L.end + 0.5, pose: "wave", brow: 0.5 }];
  for (let i = 0; i < main * FPS; i++) { const t = i / FPS; frames.push({ bg: `rbg-${lang}/${String(Math.min(nbg, i + 1)).padStart(4, "0")}.jpg`, dim: 1, cap: capAt(t, L.cues), capTop: 580, host: host(t, w, wins), hostX: 0 }); }
} else {
  // E: segments of play/freeze over the source; voice lines sit on freezes
  const chips = lang === "fr" ? ["Bio Guéra · 1856–1916", "Résistance · 1897–1916", "17.12.1916", "7 m · cuivre sur acier · 2022", "110 ans"] : ["Bio Guéra · 1856–1916", "Resistance · 1897–1916", "17.12.1916", "7 m · copper on steel · 2022", "110 years"];
  type Seg = { kind: "play"; from: number; to: number } | { kind: "freeze"; at: number; lines: { n: number; chip: string | null; pose?: string }[] };
  const segs: Seg[] = [
    { kind: "play", from: 0, to: 2.0 },
    { kind: "freeze", at: 2.0, lines: [{ n: 1, chip: null, pose: "point" }, { n: 2, chip: chips[0] }] },
    { kind: "play", from: 2.0, to: 7.5 },
    { kind: "freeze", at: 7.5, lines: [{ n: 3, chip: chips[1] }] },
    { kind: "play", from: 7.5, to: 12.0 },
    { kind: "freeze", at: 12.0, lines: [{ n: 4, chip: chips[2] }] },
    { kind: "play", from: 12.0, to: 14.0 },
    { kind: "freeze", at: 14.0, lines: [{ n: 5, chip: chips[3] }, { n: 6, chip: chips[4], pose: "wave" }] },
  ];
  let t = 0; const timeline: { t0: number; t1: number; seg: Seg; lines?: any[] }[] = [];
  for (const s of segs) {
    if (s.kind === "play") { timeline.push({ t0: t, t1: t + (s.to - s.from), seg: s }); t += s.to - s.from; continue; }
    const t0 = t; let c = timeline.length === 1 ? 0.4 : t + 0.45; const ls = [];
    for (const l of s.lines) { const L = await line(`E-${lang}-${l.n}`, c); voices.push(L); ls.push({ ...l, L }); c = L.end + 0.35; }
    t = c + 0.25; timeline.push({ t0, t1: t, seg: s, lines: ls });
  }
  main = Math.ceil(t * FPS) / FPS; const last = timeline.length - 1;
  for (let i = 0; i < main * FPS; i++) {
    const tt = i / FPS; const k = timeline.findIndex((x) => tt >= x.t0 && tt < x.t1); const e = timeline[k < 0 ? last : k];
    if (e.seg.kind === "play") { const st = e.seg.from + (tt - e.t0); frames.push({ bg: `src/${String(Math.min(446, Math.round(st * FPS) + 1)).padStart(4, "0")}.jpg`, cap: capAt(tt, voices.flatMap((v: any) => v.cues)), capTop: 580 }); continue; }
    const fr = e.seg.at; const ls = e.lines!; const ws = ls.flatMap((l: any) => l.L.words); const cues = ls.flatMap((l: any) => l.L.cues);
    const wins: Win[] = ls.filter((l: any) => l.pose).map((l: any) => ({ a: l.L.offset, b: l.L.end, pose: l.pose }));
    const cur = [...ls].reverse().find((l: any) => tt >= l.L.offset - 0.1) ?? ls[0];
    const inT = ease((tt - e.t0) / 0.35), outT = k === last ? 0 : ease((tt - (e.t1 - 0.3)) / 0.3);
    const slide = (1 - inT) * -720 + outT * -720;
    frames.push({ bg: `src/${String(Math.round(fr * FPS) + 1).padStart(4, "0")}.jpg`, dim: Math.min(1, (tt - e.t0) / 0.3) * (1 - outT), cap: capAt(tt, cues), capTop: 580,
      chip: cur.chip, chipOp: Math.min(1, Math.max(0, (tt - cur.L.offset + 0.1) / 0.25)), host: host(tt, ws, wins), hostX: slide });
  }
}
const dir = `${S}/build/out/${fmt}-${lang}`; await Bun.$`mkdir -p ${dir}`;
await Bun.write(`${dir}/frames.json`, JSON.stringify(frames));
await Bun.write(`${dir}/plan.json`, JSON.stringify({ main, srcSpeed, voices: voices.map((v) => ({ file: v.file, offset: +v.offset.toFixed(3) })) }, null, 1));
console.log(fmt, lang, "frames", frames.length, "main", main.toFixed(2), "voices", voices.map((v) => v.offset.toFixed(2)).join(","));
