// Board 2311 · read every voice file back with ElevenLabs Scribe (scribe_v1), no prompt, and save the transcripts next to lines.tsv.
// The cloud 1742-style faster-whisper pass stays the formal check; this is the Mac's first read.
import { join } from "node:path";
const DIR = import.meta.dir;
const env = await Bun.file(`${process.env.HOME}/.claude/.env`).text();
const keys = [...env.matchAll(/^ELEVENLABS_API_KEY_\d=["']?([^"'\n]+)/gm)].map((m) => m[1].trim());
const only = process.argv.includes("--only") ? process.argv[process.argv.indexOf("--only") + 1] : "";
const rows = (await Bun.file(join(DIR, "lines.tsv")).text()).trim().split("\n").slice(1).map((r) => r.split("\t")).filter(([f]) => !only || f.startsWith(only));
const out: string[] = ["file\tlanguage\tsaid\theard"];
for (const [file, lang, text] of rows) {
  let heard = "";
  for (const k of keys) {
    const fd = new FormData();
    fd.append("model_id", "scribe_v1");
    fd.append("language_code", lang === "fr" ? "fra" : "eng");
    fd.append("file", Bun.file(join(DIR, file)));
    const r = await fetch("https://api.elevenlabs.io/v1/speech-to-text", { method: "POST", headers: { "xi-api-key": k }, body: fd });
    if (r.ok) { heard = ((await r.json()) as { text: string }).text.trim(); break; }
    console.error(`${file}: ${r.status} ${(await r.text()).slice(0, 120)}`);
  }
  console.log(`${file}\n  said : ${text}\n  heard: ${heard}`);
  out.push([file, lang, text, heard].join("\t"));
}
const tsvPath = join(DIR, "stt-scribe.tsv");
const prev = (await Bun.file(tsvPath).exists()) ? (await Bun.file(tsvPath).text()).trim().split("\n").slice(1) : [];
const merged = new Map(prev.map((r) => [r.split("\t")[0], r]));
for (const r of out.slice(1)) merged.set(r.split("\t")[0], r);
const all = (await Bun.file(join(DIR, "lines.tsv")).text()).trim().split("\n").slice(1).map((r) => merged.get(r.split("\t")[0])).filter(Boolean);
await Bun.write(tsvPath, [out[0], ...all].join("\n") + "\n");
