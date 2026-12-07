// bun assemble-c.ts C-fr  (board 2361) -> ceetyboy-media/reponses/01/out/reponses-01-C-combine-<lang>-9x16.mp4. Same mix as assemble.ts (2307).
const key = Bun.argv[2]; const [fmt, lang] = key.split("-");
const B = (process.env.S ?? import.meta.dir) + "/build"; const M = "/home/user/ceetyboy-media";
const plan = await Bun.file(`${B}/out/${key}/plan.json`).json();
const outro = `${M}/campaign/brand/outro-${lang}-9x16.mp4`;
const music = "/home/user/city-boy/public/audio/music/free/tafi-maradi-no-voice.mp3";
const main: number = plan.main; const total = main + 3;
const names: Record<string, string> = { C: "combine" };
const out = `${M}/reponses/01/out/reponses-01-${fmt}-${names[fmt]}-${lang}-9x16.mp4`;
await Bun.$`mkdir -p ${M}/reponses/01/out`;
const args = ["-y", "-v", "error", "-framerate", "30", "-i", `${B}/out/${key}/f/f%05d.jpg`, "-i", outro, "-i", music];
plan.voices.forEach((v: any) => args.push("-i", v.file));
const vf = plan.voices.map((v: any, i: number) => `[${i + 3}:a]aresample=48000,aformat=channel_layouts=stereo,adelay=${Math.round(v.offset * 1000)}:all=1[v${i}]`);
const mix = [
  `[0:v]fps=30,format=yuv420p,setsar=1[mv]`, `[1:v]fps=30,format=yuv420p,setsar=1[ov]`, `[mv][ov]concat=n=2:v=1:a=0[vout]`,
  `[2:a]aresample=48000,aformat=channel_layouts=stereo,atrim=0:${main},afade=t=in:d=0.6,afade=t=out:st=${(main - 1.2).toFixed(2)}:d=1.2,volume=0.13[mu]`,
  `[1:a]aresample=48000,aformat=channel_layouts=stereo,adelay=${Math.round(main * 1000)}:all=1[oa]`,
  ...vf,
  `[mu][oa]${plan.voices.map((_: any, i: number) => `[v${i}]`).join("")}amix=inputs=${plan.voices.length + 2}:normalize=0:duration=longest,atrim=0:${total},loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000[aout]`,
];
args.push("-filter_complex", mix.join(";"), "-map", "[vout]", "-map", "[aout]", "-c:v", "libx264", "-preset", "medium", "-crf", "19", "-profile:v", "high", "-pix_fmt", "yuv420p",
  "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-ac", "2", "-movflags", "+faststart", "-t", String(total), out);
await Bun.$`ffmpeg ${args}`;
console.log(out, (await Bun.$`ffprobe -v error -show_entries format=duration,size -of csv=p=0 ${out}`.text()).trim());
