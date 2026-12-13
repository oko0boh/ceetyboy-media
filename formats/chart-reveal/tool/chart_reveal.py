"""Chart-reveal video maker (the "Quiz Tok" format).

A table with a hidden answer column; a pointer walks down row by row, the voice says
"<question part>" then "<answer part>", and the cover slides off that row's answer
exactly when the answer is spoken. The full table holds on screen during the closing line.

Usage:  python chart_reveal.py specs/<name>.json  [out_dir]
Needs:  Pillow, ffmpeg, piper (offline voice) with the voice models named in the spec.
"""
import json, os, subprocess, sys, wave, math
from PIL import Image, ImageDraw, ImageFont

W, H, FPS = 1080, 1920, 30
HERE = os.path.dirname(os.path.abspath(__file__))
SCRATCH = os.environ.get("CR_WORK", "/tmp/chart-reveal-work")
PIPER = os.environ.get("PIPER_BIN", "piper")
VOICES = os.environ.get("PIPER_VOICES", ".")
EMOJI_FONT = "/usr/share/fonts/truetype/noto/NotoColorEmoji.ttf"
BOLD = "/usr/share/fonts/opentype/inter/Inter-ExtraBold.otf"
SEMI = "/usr/share/fonts/opentype/inter/Inter-SemiBold.otf"


def hexc(s, a=255):
    s = s.lstrip("#")
    return (int(s[0:2], 16), int(s[2:4], 16), int(s[4:6], 16), a)


_emoji_cache = {}
def emoji(ch, size):
    key = (ch, size)
    if key not in _emoji_cache:
        f = ImageFont.truetype(EMOJI_FONT, 109)
        im = Image.new("RGBA", (160, 160), (0, 0, 0, 0))
        ImageDraw.Draw(im).text((80, 80), ch, font=f, embedded_color=True, anchor="mm")
        bb = im.getbbox() or (0, 0, 160, 160)
        im = im.crop(bb)
        r = size / max(im.size)
        _emoji_cache[key] = im.resize((max(1, int(im.width * r)), max(1, int(im.height * r))), Image.LANCZOS)
    return _emoji_cache[key]


def fit_text(draw, text, max_w, max_h, start=64, font_path=BOLD, min_size=16):
    """Largest font size where the wrapped text fits the box."""
    for size in range(start, min_size - 1, -2):
        f = ImageFont.truetype(font_path, size)
        lines, line = [], ""
        for word in text.split(" "):
            t = (line + " " + word).strip()
            if draw.textlength(t, font=f) <= max_w or not line:
                line = t
            else:
                lines.append(line); line = word
        lines.append(line)
        lh = int(size * 1.12)
        if all(draw.textlength(l, font=f) <= max_w for l in lines) and lh * len(lines) <= max_h:
            return f, lines, lh
    f = ImageFont.truetype(font_path, min_size)
    return f, [text], int(min_size * 1.12)


def draw_text_block(draw, box, text, color, start=64, font_path=BOLD):
    x0, y0, x1, y1 = box
    f, lines, lh = fit_text(draw, text, x1 - x0 - 16, y1 - y0 - 8, start, font_path)
    total = lh * len(lines)
    y = y0 + (y1 - y0 - total) / 2 + lh / 2
    for l in lines:
        draw.text(((x0 + x1) / 2, y), l, font=f, fill=color, anchor="mm")
        y += lh


# ---------------------------------------------------------------- layout
def layout(spec):
    n = len(spec["rows"])
    ncol = len(spec["headers"])
    top = 40
    title_h = 250 if spec.get("subtitle") else 210
    header_h = 96
    foot_h = 70
    row_h = min(200, int((H - top - title_h - header_h - foot_h - 30) / n))
    tx0, tx1 = 36, W - 36
    weights = spec.get("col_weights") or [1] * ncol
    tot = sum(weights)
    xs = [tx0]
    for w in weights:
        xs.append(xs[-1] + (tx1 - tx0) * w / tot)
    ty = top + title_h
    rows_y = [ty + header_h + i * row_h for i in range(n + 1)]
    return dict(n=n, ncol=ncol, top=top, title_h=title_h, header_h=header_h, row_h=row_h,
                xs=[int(x) for x in xs], ty=ty, rows_y=rows_y)


def render_table(spec, L):
    th = spec["theme"]
    img = Image.new("RGBA", (W, H), hexc(th["bg"]))
    d = ImageDraw.Draw(img)
    # title pill
    pill = (40, L["top"], W - 40, L["top"] + L["title_h"] - 30)
    d.rounded_rectangle(pill, radius=60, fill=hexc(th["title_bg"]), outline=hexc(th["title_outline"]), width=8)
    if spec.get("subtitle"):
        draw_text_block(d, (pill[0] + 30, pill[1] + 8, pill[2] - 30, pill[3] - 52), spec["title"], hexc(th["title_fg"]), 78)
        draw_text_block(d, (pill[0] + 30, pill[3] - 58, pill[2] - 30, pill[3] - 10), spec["subtitle"], hexc(th["title_fg"]), 34, SEMI)
    else:
        draw_text_block(d, (pill[0] + 30, pill[1] + 8, pill[2] - 30, pill[3] - 8), spec["title"], hexc(th["title_fg"]), 80)
    xs, ry = L["xs"], L["rows_y"]
    # header
    for c, head in enumerate(spec["headers"]):
        box = (xs[c], L["ty"], xs[c + 1], L["ty"] + L["header_h"])
        d.rectangle(box, fill=hexc(th["header_bg"]), outline=hexc(th["grid"]), width=4)
        draw_text_block(d, (box[0] + 6, box[1] + 6, box[2] - 6, box[3] - 6), head, hexc(th["header_fg"]), 54)
    # rows
    for i, row in enumerate(spec["rows"]):
        cells = row["cells"]
        for c in range(L["ncol"]):
            box = (xs[c], ry[i], xs[c + 1], ry[i + 1])
            fill = hexc(th["cell_bg"]) if i % 2 == 0 else hexc(th.get("cell_bg_alt", th["cell_bg"]))
            d.rectangle(box, fill=fill, outline=hexc(th["grid"]), width=4)
            cell = cells[c]
            icon, text = cell.get("icon"), cell.get("text", "")
            pad = 10
            bw, bh = box[2] - box[0] - 2 * pad, box[3] - box[1] - 2 * pad
            if icon and text:
                isz = int(min(bh * 0.55, bw * 0.6))
                e = emoji(icon, isz)
                img.alpha_composite(e, (int((box[0] + box[2]) / 2 - e.width / 2), int(box[1] + pad + 2)))
                draw_text_block(d, (box[0] + pad, box[1] + pad + isz + 2, box[2] - pad, box[3] - pad), text, hexc(th["cell_fg"]), 46)
            elif icon:
                isz = int(min(bh * 0.9, bw * 0.9))
                e = emoji(icon, isz)
                img.alpha_composite(e, (int((box[0] + box[2]) / 2 - e.width / 2), int((box[1] + box[3]) / 2 - e.height / 2)))
            else:
                draw_text_block(d, (box[0] + pad, box[1] + pad, box[2] - pad, box[3] - pad), text, hexc(th["cell_fg"]), cell.get("size", 66))
    # footer (source / handle)
    if spec.get("footer"):
        fy = ry[-1] + 14
        draw_text_block(d, (40, fy, W - 40, min(H - 6, fy + 80)), spec["footer"], hexc(th["footer_fg"]), 30, SEMI)
    return img


def cover_layer(spec, L):
    """Full-height cover over the answer columns, with the handle tiled faintly."""
    th = spec["theme"]
    a0 = spec.get("answer_cols", [L["ncol"] - 1])
    x0, x1 = L["xs"][min(a0)], L["xs"][max(a0) + 1]
    layer = Image.new("RGBA", (x1 - x0, H), hexc(th["cover"]))
    d = ImageDraw.Draw(layer)
    f = ImageFont.truetype(BOLD, 30)
    handle = spec.get("handle", "")
    for k, y in enumerate(range(0, H, 90)):
        xoff = -60 if k % 2 else 0
        for x in range(xoff, x1 - x0, 300):
            d.text((x + 10, y + 20), handle, font=f, fill=hexc(th["cover_text"], 90))
    return x0, x1, layer


def pointer_image(color):
    """Foam-hand pointer: hand emoji + a stick going down-left."""
    hand = emoji("👆", 240)
    im = Image.new("RGBA", (520, 900), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    # stick from hand base (center bottom) toward bottom-left
    hx, hy = 300, 150 + hand.height - 30
    ex, ey = 60, 900
    d.line((hx, hy, ex, ey), fill=hexc("#9CA3AF"), width=34)
    d.line((hx, hy, ex, ey), fill=hexc("#E5E7EB"), width=14)
    mx, my = (hx * 0.35 + ex * 0.65), (hy * 0.35 + ey * 0.65)
    d.line((mx, my, ex, ey), fill=hexc(color), width=40)
    # tint ring around the hand for brand colour
    im.alpha_composite(hand, (hx - hand.width // 2, 150))
    tip = (hx - hand.width // 2 + int(hand.width * 0.42), 150 + 4)  # fingertip
    return im, tip


# ---------------------------------------------------------------- voice
def tts(text, voice, path):
    model = os.path.join(VOICES, voice + ".onnx")
    p = subprocess.run([PIPER, "-m", model, "-f", path, "--length-scale", "0.92"], input=text.encode(), capture_output=True)
    if p.returncode != 0:
        raise SystemExit(p.stderr.decode()[-800:])
    with wave.open(path) as w:
        return w.getnframes() / w.getframerate(), w.getframerate()


def build_audio(spec, work):
    """Returns timeline [(row, t_question, t_answer, t_end)], cta window, wav path."""
    os.makedirs(work, exist_ok=True)
    parts, timeline = [], []
    t = 0.15
    gap = 0.12
    for i, row in enumerate(spec["rows"]):
        qa = os.path.join(work, f"r{i:02d}a.wav"); qb = os.path.join(work, f"r{i:02d}b.wav")
        da, _ = tts(row["say_q"], row.get("voice_q", spec["voice"]), qa)
        db, _ = tts(row["say_a"], row.get("voice_a", spec["voice"]), qb)
        timeline.append((i, t, t + da + gap * 0.5, t + da + db + gap))
        parts += [(qa, t), (qb, t + da + gap * 0.5)]
        t += da + db + gap
    cta = os.path.join(work, "cta.wav")
    dc, _ = tts(spec["say_cta"], spec["voice"], cta)
    cta_start = t + 0.3
    parts.append((cta, cta_start))
    total = cta_start + dc + 0.5
    # mix with ffmpeg adelay
    out = os.path.join(work, "voice.wav")
    cmd = ["ffmpeg", "-y", "-loglevel", "error"]
    for p, _ in parts:
        cmd += ["-i", p]
    flt = "".join(f"[{k}]aresample=22050,adelay={int(st*1000)}|{int(st*1000)}[a{k}];" for k, (_, st) in enumerate(parts))
    flt += "".join(f"[a{k}]" for k in range(len(parts))) + f"amix=inputs={len(parts)}:normalize=0,apad,atrim=0:{total:.2f}[m]"
    cmd += ["-filter_complex", flt, "-map", "[m]", "-ac", "1", out]
    subprocess.run(cmd, check=True)
    return timeline, (cta_start, total), out, total


def ease(x):
    x = max(0.0, min(1.0, x))
    return x * x * (3 - 2 * x)


# ---------------------------------------------------------------- render
def main(spec_path, out_dir):
    spec = json.load(open(spec_path))
    name = os.path.splitext(os.path.basename(spec_path))[0]
    work = os.path.join(SCRATCH, name)
    L = layout(spec)
    table = render_table(spec, L)
    cx0, cx1, cover = cover_layer(spec, L)
    ptr, tip = pointer_image(spec["theme"]["pointer"])
    timeline, (cta0, _), wav, total = build_audio(spec, work)
    ry, xs = L["rows_y"], L["xs"]
    th = spec["theme"]
    acols = spec.get("answer_cols", [L["ncol"] - 1])
    q_col = spec.get("question_col", 0)

    def row_cy(i):
        return (ry[i] + ry[i + 1]) / 2

    def target_q(i):
        return (xs[q_col + 1] - 70, row_cy(i))

    def target_a(i):
        return ((xs[min(acols)] + xs[max(acols) + 1]) / 2 - 40, row_cy(i))

    # keyframes for pointer and for the cover top edge
    keys = []  # (time, (x,y))
    reveal = []  # (time, revealed_rows_after)
    for (i, tq, ta, te) in timeline:
        keys.append((tq, target_q(i)))
        keys.append((ta - 0.05, target_a(i)))
        reveal.append((ta, i + 1))
    keys.append((cta0, target_a(L["n"] - 1)))

    def pointer_at(t):
        if t <= keys[0][0]:
            return keys[0][1]
        for k in range(len(keys) - 1):
            t0, p0 = keys[k]; t1, p1 = keys[k + 1]
            if t0 <= t <= t1:
                move = 0.28
                u = ease((t - t0) / move) if t1 - t0 > move else ease((t - t0) / max(1e-3, t1 - t0))
                return (p0[0] + (p1[0] - p0[0]) * u, p0[1] + (p1[1] - p0[1]) * u)
        return keys[-1][1]

    def cover_top(t):
        n_done, t_last = 0, None
        for (tr, k) in reveal:
            if t >= tr:
                n_done, t_last = k, tr
        if n_done == 0:
            return ry[0]
        prev = ry[n_done - 1]
        u = ease((t - t_last) / 0.25)
        return prev + (ry[n_done] - prev) * u

    os.makedirs(out_dir, exist_ok=True)
    out = os.path.join(out_dir, name + ".mp4")
    ff = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}",
                           "-r", str(FPS), "-i", "-", "-i", wav, "-c:v", "libx264", "-preset", "medium", "-crf", "20",
                           "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "128k", "-shortest", out], stdin=subprocess.PIPE)
    nframes = int(total * FPS)
    hi = hexc(th["cover_next"])
    for fi in range(nframes):
        t = fi / FPS
        frame = table.copy()
        top = int(cover_top(t))
        bottom = ry[-1]
        if top < bottom:
            frame.alpha_composite(cover.crop((0, top, cx1 - cx0, bottom)), (cx0, top))
            # highlight block on the next row to be revealed
            nxt = next((k for k in range(L["n"]) if ry[k] >= top - 2), None)
            if nxt is not None and t < cta0:
                d = ImageDraw.Draw(frame)
                d.rectangle((cx0, max(top, ry[nxt]), cx1, ry[nxt + 1]), fill=hi)
        if t < cta0 + 0.6:
            px, py = pointer_at(t)
            bob = math.sin(t * 6) * 6
            frame.paste(ptr, (int(px - tip[0]), int(py - tip[1] + bob)), ptr)
        ff.stdin.write(frame.convert("RGB").tobytes())
    ff.stdin.close(); ff.wait()
    print(out, f"{total:.1f}s")


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2] if len(sys.argv) > 2 else os.path.join(HERE, "out"))
