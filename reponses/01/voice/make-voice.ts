// Board 2311 · Réponses #01 (Bio Guéra, Christmas): every voice line in ElevenLabs « Eric » (Henry 5 Dec: no Henry voice).
// Texts copied from city-boy-unity cloud-board `cloud/campaign/reponses/01-bio-guera-noel/README.md` (J, R, E × FR/EN),
// plain text (no spelling tricks); bold marks and emoji removed.
// Run (Mac): bun reponses/01/voice/make-voice.ts [--only <file-prefix>]   key from ~/.claude/.env ELEVENLABS_API_KEY_<n>, never printed.
// Output: <file>.mp3 (44.1 kHz mono 128k, 0.15 s silence in front, loudnorm −16 LUFS, never sped up or cut) + lines.tsv.
import { $ } from "bun";
import { join } from "node:path";

const VOICE = "cjVigY5qzO86Huf0OWal"; // Eric - Smooth, Trustworthy (premade)
const MODEL = "eleven_multilingual_v2";
const DIR = import.meta.dir;

type Line = { file: string; lang: "fr" | "en"; text: string; say?: string }; // say = what the voice is given when STT heard the text wrong (captions use text)
const LINES: Line[] = [
  { file: "J-fr", lang: "fr", text: "Tout le monde filme le sapin… mais regarde qui garde ce rond-point : Bio Guéra. Héros national. Tombé le 17 décembre 1916 en combattant l'armée coloniale. Ce Noël, ça fait 110 ans. Fais le tour avec lui dans Ceety Boy. ceetyboy.com" },
  { file: "J-en", lang: "en", text: "Everyone's filming the tree… but look who guards this roundabout: Bio Guéra. National hero. He fell on 17 December 1916 fighting the colonial army. This Christmas, that's 110 years. Drive around him in Ceety Boy. ceetyboy.com", say: "Everyone's filming the tree… but look who guards this roundabout: Bio Guéra. National hero. He fell on 17 December 1916 fighting the colonial army. This Christmas, that's 110 years. Drive around him in City Boy. City Boy dot com." },
  { file: "R-fr", lang: "fr", text: "Le Bénin honore l'Afrique… avec un sapin ? Attends. Regarde le cavalier juste à côté. C'est Bio Guéra. Né en 1856, il a tenu tête à l'armée coloniale française dans le Borgou, jusqu'au 17 décembre 1916, le jour où il est tombé. Héros national depuis 1975. Ce Noël, ça fait 110 ans. Alors quand tu passes devant le sapin, salue-le. Toi, tu connaissais son histoire ? Dis-moi en commentaire." },
  { file: "R-en", lang: "en", text: "Benin honours Africa… with a Christmas tree? Wait. Look at the rider right next to it. That's Bio Guéra. Born in 1856, he stood up to the French colonial army in northern Benin until 17 December 1916, the day he fell. A national hero since 1975. This Christmas marks 110 years. So when you pass the tree, salute him. Did you know his story? Tell me in the comments." },
  { file: "E-fr-1", lang: "fr", text: "Ce sapin, tout Cotonou le filme. Mais le vrai sujet, c'est lui." },
  { file: "E-fr-2", lang: "fr", text: "Bio Guéra. Un prince baatonu du Borgou, éduqué au cheval, à l'arc et aux flèches." },
  { file: "E-fr-3", lang: "fr", text: "Quand la France a voulu imposer le travail forcé et l'impôt, il a pris les armes. Il a même organisé le siège de Bembéréké." },
  { file: "E-fr-4", lang: "fr", text: "Il est tombé le 17 décembre 1916. Héros national depuis 1975." },
  { file: "E-fr-5", lang: "fr", text: "Sa statue : 7 mètres de cuivre sur acier, dévoilée le 30 juillet 2022, le même jour que l'Amazone." },
  { file: "E-fr-6", lang: "fr", text: "Ce Noël, ça fait 110 ans. Le sapin brille, mais n'oublie pas qui est à côté. Ceety Boy, ceetyboy.com." },
  { file: "E-en-1", lang: "en", text: "All of Cotonou is filming this tree. But the real story is him." },
  { file: "E-en-2", lang: "en", text: "Bio Guéra. A Baatonu prince from Borgou, raised on horseback with bow and arrows." },
  { file: "E-en-3", lang: "en", text: "When France imposed forced labour and taxes, he took up arms. He even led the siege of Bembéréké." },
  { file: "E-en-4", lang: "en", text: "He fell on 17 December 1916. A national hero since 1975." },
  { file: "E-en-5", lang: "en", text: "His statue: 7 metres of copper on steel, unveiled on 30 July 2022, the same day as the Amazon." },
  { file: "E-en-6", lang: "en", text: "This Christmas marks 110 years. The tree shines, but don't forget who stands beside it. Ceety Boy, ceetyboy.com.", say: "This Christmas marks 110 years. The tree shines, but don't forget who stands beside it. City Boy. City Boy dot com." },
];

const only = process.argv.includes("--only") ? process.argv[process.argv.indexOf("--only") + 1] : "";
const todo = LINES.filter((l) => !only || l.file.startsWith(only));

const env = await Bun.file(`${process.env.HOME}/.claude/.env`).text();
const keys = [...env.matchAll(/^ELEVENLABS_API_KEY_\d=["']?([^"'\n]+)/gm)].map((m) => m[1].trim());
async function credit(k: string): Promise<number> {
  const r = await fetch("https://api.elevenlabs.io/v1/user/subscription", { headers: { "xi-api-key": k } });
  if (!r.ok) return -1;
  const j = (await r.json()) as { character_count: number; character_limit: number };
  return j.character_limit - j.character_count;
}
const need = todo.reduce((n, l) => n + (l.say ?? l.text).length, 0);
let key = "";
for (const [i, k] of keys.entries()) {
  const c = await credit(k);
  console.log(`key ${i + 1}: ${c} characters left (need ${need})`);
  if (c >= need) { key = k; break; }
}
if (!key) throw new Error(`no ElevenLabs key with ${need} characters left → Voicebox fallback (say so in the done note)`);

const dur = async (f: string) => Number((await $`ffprobe -v error -show_entries format=duration -of csv=p=0 ${f}`.text()).trim());
const rows: string[] = [];
for (const l of todo) {
  const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE}?output_format=mp3_44100_128`, {
    method: "POST",
    headers: { "xi-api-key": key, "Content-Type": "application/json", Accept: "audio/mpeg" },
    body: JSON.stringify({ text: l.say ?? l.text, model_id: MODEL, language_code: l.lang, voice_settings: { stability: 0.6, similarity_boost: 0.8, style: 0, use_speaker_boost: true } }),
  });
  if (!r.ok) throw new Error(`${l.file}: ElevenLabs ${r.status} ${(await r.text()).slice(0, 200)}`);
  const raw = `/tmp/2311-${l.file}.raw.mp3`;
  await Bun.write(raw, await r.arrayBuffer());
  const out = join(DIR, `${l.file}.mp3`);
  await $`ffmpeg -v error -y -i ${raw} -af ${"silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse,adelay=150:all=1,loudnorm=I=-16:TP=-1.5:LRA=11"} -ar 44100 -ac 1 -c:a libmp3lame -b:a 128k ${out}`;
  const s = await dur(out);
  console.log(`${l.file}.mp3  ${s.toFixed(2)} s`);
  rows.push([`${l.file}.mp3`, l.lang, l.text, s.toFixed(2)].join("\t"));
}

// lines.tsv keeps every line: re-runs with --only replace just their rows
const tsv = join(DIR, "lines.tsv");
const old = (await Bun.file(tsv).exists()) ? (await Bun.file(tsv).text()).trim().split("\n").slice(1) : [];
const byFile = new Map(old.map((r) => [r.split("\t")[0], r]));
for (const r of rows) byFile.set(r.split("\t")[0], r);
const ordered = LINES.map((l) => byFile.get(`${l.file}.mp3`)).filter(Boolean);
await Bun.write(tsv, ["file\tlanguage\ttext\tseconds", ...ordered].join("\n") + "\n");
console.log(`lines.tsv: ${ordered.length} rows`);
