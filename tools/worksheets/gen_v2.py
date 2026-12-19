#!/usr/bin/env python3
"""Little Roots Early Learning Academy — Boutique Print-Studio 5-Classroom QR Worksheet Generator (v3).

Features:
  - Open editorial Montessori print-studio layout (gallery header, botanical hairline dividers,
    corner-bracket QR frame, delicate low-opacity botanical corner sprigs — zero boxy clutter)
  - Real pedagogical tracing: solid soft-gray letterforms (#CBD5CD) + forest-green starting dots
    on 3-line primary handwriting rules (zero hollow bubble outlines)
  - Storybook-grade warm botanical vector illustrations (svg_icons.py)
  - Parent-value split editorial footer: "Tonight at Home (2 Min)" + "Rooted Moment (Inside & Out)" + TN-ELDS & Scripture
  - Dual Print Mode: --mode color (default keepsake color) and --mode bw (crisp toner-saving grayscale/coloring)
  - 100% scannable QR codes: LR|W<week>|D<1-5>|C<1-5>|<SUBJECT>|MASTER (or <CHILD_ID> in 09:00 AM Batch Mode)
"""

import argparse
import base64
import json
import math
import textwrap
from pathlib import Path
import qrcode

from curriculum_data import (
    CLASSROOMS, SUBJECTS, DAYS, TN_ELDS, WEEK_CONTENT,
    tonight_at_home, rooted_moment,
)
from svg_icons import place_icon

BASE_DIR = Path(__file__).resolve().parent
THEMES_PATH = BASE_DIR / "themes-52.json"
AVATARS_DIR = Path("/workspace/lr-admin-portal/avatars")

W, H = 816, 1056

FONT_DISPLAY = "Fredoka, 'DejaVu Sans', sans-serif"
FONT_BODY = "Nunito, 'DejaVu Sans', sans-serif"
FONT_MONO = "'DejaVu Sans Mono', monospace"


def palette(room: dict, bw: bool) -> dict:
    if bw:
        return {
            "forest": "#141414",
            "ink": "#1A1A1A",
            "muted": "#595959",
            "line": "#D6D6D6",
            "hairline": "#E2E2E2",
            "sage_bg": "#F6F6F6",
            "parchment": "#F5F5F5",
            "guide": "#A0A0A0",
            "midline": "#C0C0C0",
            "trace_fill": "#C8C8C8",
            "start_dot": "#141414",
            "accent": "#2B2B2B",
            "tint": "#F4F4F4",
            "border": "#D0D0D0",
            "sprig": "#D8D8D8",
        }
    return {
        "forest": "#14532D",
        "ink": "#1D3527",
        "muted": "#5B7062",
        "line": "#DCE5D7",
        "hairline": "#E4ECE0",
        "sage_bg": "#F5F9F2",
        "parchment": "#FAF7EF",
        "guide": "#9CB8A1",
        "midline": "#BDD0C0",
        "trace_fill": "#CBD5CD",
        "start_dot": "#14532D",
        "accent": room["accent"],
        "tint": room["tint"],
        "border": room["border"],
        "sprig": "#A8C3A0",
    }


def esc(s: str) -> str:
    return (
        str(s)
        .replace("&", "&amp;")
        .replace("<", "&lt;")
        .replace(">", "&gt;")
        .replace('"', "&quot;")
    )


def txt(x, y, s, size=15, font=FONT_BODY, weight="600", fill="#1D3527", anchor="start", extra=""):
    return (
        f'<text x="{x:.1f}" y="{y:.1f}" font-family="{font}" font-size="{size}" '
        f'font-weight="{weight}" fill="{fill}" text-anchor="{anchor}"{extra}>{esc(s)}</text>'
    )


def wrap_svg_text(x, y, s, max_chars, line_h, size=13.5, font=FONT_BODY, weight="600", fill="#1D3527", anchor="start", max_lines=3):
    lines = textwrap.wrap(s, width=max_chars)[:max_lines]
    return "".join(
        txt(x, y + i * line_h, line, size=size, font=font, weight=weight, fill=fill, anchor=anchor)
        for i, line in enumerate(lines)
    )


def botanical_corner_sprigs(T: dict) -> str:
    """Delicate, low-opacity bespoke botanical leaf sprigs in top-left and bottom-right corners."""
    c = T["sprig"]
    return (
        f'<g opacity="0.26" fill="none" stroke="{c}" stroke-width="1.8" stroke-linecap="round">'
        # Top-left delicate vine
        f'<path d="M18 52 C22 30 34 18 56 16"/>'
        f'<path d="M26 36 C16 32 16 22 25 22 C30 22 31 30 26 36Z" fill="{c}"/>'
        f'<path d="M38 24 C36 14 44 10 50 15 C52 20 45 25 38 24Z" fill="{c}"/>'
        # Bottom-right delicate vine
        f'<path d="M798 1004 C794 1026 782 1038 760 1040"/>'
        f'<path d="M790 1020 C800 1024 800 1034 791 1034 C786 1034 785 1026 790 1020Z" fill="{c}"/>'
        f'<path d="M778 1032 C780 1042 772 1046 766 1041 C764 1036 771 1031 778 1032Z" fill="{c}"/>'
        f'</g>'
    )


def botanical_divider(y: float, T: dict) -> str:
    """Refined editorial hairline rule with a tiny centered 3-leaf botanical flourish."""
    return (
        f'<line x1="44" y1="{y:.1f}" x2="386" y2="{y:.1f}" stroke="{T["line"]}" stroke-width="1.2"/>'
        f'<line x1="430" y1="{y:.1f}" x2="772" y2="{y:.1f}" stroke="{T["line"]}" stroke-width="1.2"/>'
        f'<g fill="{T["sprig"]}" opacity="0.7">'
        f'<ellipse cx="408" cy="{y:.1f}" rx="3.2" ry="5.5"/>'
        f'<ellipse cx="399" cy="{y + 1:.1f}" rx="4.5" ry="2.4" transform="rotate(-24 399 {y + 1:.1f})"/>'
        f'<ellipse cx="417" cy="{y + 1:.1f}" rx="4.5" ry="2.4" transform="rotate(24 417 {y + 1:.1f})"/>'
        f'</g>'
    )


def render_qr_svg(payload: str, x: float, y: float, size: float) -> str:
    """Render a real, scannable QR code with a full 4-module pure-white quiet zone."""
    qr = qrcode.QRCode(
        version=None,
        error_correction=qrcode.constants.ERROR_CORRECT_L,
        box_size=1,
        border=0,
    )
    qr.add_data(payload)
    qr.make(fit=True)
    matrix = qr.get_matrix()
    n = len(matrix)
    quiet = 4
    total = n + quiet * 2
    cell = size / total

    rects = [f'<rect x="{x:.2f}" y="{y:.2f}" width="{size:.2f}" height="{size:.2f}" fill="#FFFFFF"/>']
    d_parts = []
    for r, row in enumerate(matrix):
        for c, val in enumerate(row):
            if val:
                rx = x + (c + quiet) * cell
                ry = y + (r + quiet) * cell
                d_parts.append(f"M{rx:.2f},{ry:.2f}h{cell + 0.08:.2f}v{cell + 0.08:.2f}h-{cell + 0.08:.2f}z")
    rects.append(f'<path d="{"".join(d_parts)}" fill="#0D1410"/>')
    return "".join(rects)


def qr_corner_brackets(x: float, y: float, w: float, h: float, color: str) -> str:
    """Minimalist gallery corner-bracket frame around the QR block."""
    L = 13
    sw = 2.0
    return (
        f'<g fill="none" stroke="{color}" stroke-width="{sw}" stroke-linecap="round">'
        f'<path d="M{x} {y + L} V{y} H{x + L}"/>'
        f'<path d="M{x + w - L} {y} H{x + w} V{y + L}"/>'
        f'<path d="M{x} {y + h - L} V{y + h} H{x + L}"/>'
        f'<path d="M{x + w - L} {y + h} H{x + w} V{y + h - L}"/>'
        f'</g>'
    )


def primary_writing_lines(x: float, y: float, w: float, h: float, T: dict) -> str:
    """Clean 3-line primary handwriting guide (solid skyline, dashed midline, solid forest baseline)."""
    mid = y + h * 0.5
    bot = y + h
    return (
        f'<line x1="{x:.1f}" y1="{y:.1f}" x2="{x + w:.1f}" y2="{y:.1f}" stroke="{T["guide"]}" stroke-width="1.4"/>'
        f'<line x1="{x:.1f}" y1="{mid:.1f}" x2="{x + w:.1f}" y2="{mid:.1f}" stroke="{T["midline"]}" stroke-width="1.3" stroke-dasharray="6 6"/>'
        f'<line x1="{x:.1f}" y1="{bot:.1f}" x2="{x + w:.1f}" y2="{bot:.1f}" stroke="{T["forest"]}" stroke-width="2.0"/>'
    )


def start_dot(x: float, y: float, T: dict, r: float = 4.4) -> str:
    """Crisp forest-green pedagogical pencil starting dot with subtle white halo."""
    return f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r + 1.4:.1f}" fill="#FFFFFF"/><circle cx="{x:.1f}" cy="{y:.1f}" r="{r:.1f}" fill="{T["start_dot"]}"/>'


def trace_text(x: float, y: float, s: str, size: float, T: dict, is_model: bool = False, anchor: str = "middle", dot_dx: float = -18, dot_dy: float = -34, spacing: str = "") -> str:
    """Pedagogical tracing text: solid dark model OR solid soft-gray (#CBD5CD) guide + green start dot."""
    fill = T["forest"] if is_model else T["trace_fill"]
    sp = f' letter-spacing="{spacing}"' if spacing else ""
    out = txt(x, y, s, size=size, font=FONT_DISPLAY, weight="600", fill=fill, anchor=anchor, extra=sp)
    if not is_model:
        out += start_dot(x + dot_dx, y + dot_dy, T)
    return out


def shape_path(shape_name: str, cx: float, cy: float, r: float, fill="none", stroke="#1D3527", sw=4, dash="") -> str:
    da = f' stroke-dasharray="{dash}"' if dash else ""
    if shape_name == "Circle":
        return f'<circle cx="{cx:.1f}" cy="{cy:.1f}" r="{r:.1f}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}"{da}/>'
    if shape_name == "Square":
        s = r * 1.72
        return f'<rect x="{cx - s/2:.1f}" y="{cy - s/2:.1f}" width="{s:.1f}" height="{s:.1f}" rx="10" fill="{fill}" stroke="{stroke}" stroke-width="{sw}"{da}/>'
    if shape_name == "Triangle":
        pts = f"{cx:.1f},{cy - r:.1f} {cx + r*0.98:.1f},{cy + r*0.78:.1f} {cx - r*0.98:.1f},{cy + r*0.78:.1f}"
        return f'<polygon points="{pts}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}" stroke-linejoin="round"{da}/>'
    if shape_name == "Star":
        pts = []
        for i in range(10):
            ang = math.radians(-90 + i * 36)
            rad = r if i % 2 == 0 else r * 0.46
            pts.append(f"{cx + rad * math.cos(ang):.1f},{cy + rad * math.sin(ang):.1f}")
        return f'<polygon points="{" ".join(pts)}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}" stroke-linejoin="round"{da}/>'
    s = r / 50.0
    d = (
        f"M{cx:.1f} {cy + 38*s:.1f} "
        f"C{cx - 46*s:.1f} {cy + 8*s:.1f} {cx - 50*s:.1f} {cy - 22*s:.1f} {cx - 26*s:.1f} {cy - 34*s:.1f} "
        f"C{cx - 10*s:.1f} {cy - 42*s:.1f} {cx:.1f} {cy - 24*s:.1f} {cx:.1f} {cy - 18*s:.1f} "
        f"C{cx:.1f} {cy - 24*s:.1f} {cx + 10*s:.1f} {cy - 42*s:.1f} {cx + 26*s:.1f} {cy - 34*s:.1f} "
        f"C{cx + 50*s:.1f} {cy - 22*s:.1f} {cx + 46*s:.1f} {cy + 8*s:.1f} {cx:.1f} {cy + 38*s:.1f}Z"
    )
    return f'<path d="{d}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}" stroke-linejoin="round"{da}/>'


def avatar_data_uri(avatar_filename: str | None) -> str | None:
    if not avatar_filename:
        return None
    p = Path(avatar_filename)
    if not p.is_absolute():
        p = AVATARS_DIR / avatar_filename
    if not p.exists():
        return None
    mime = "image/png" if p.suffix.lower() == ".png" else "image/jpeg"
    b64 = base64.b64encode(p.read_bytes()).decode("ascii")
    return f"data:{mime};base64,{b64}"


def fallback_day_data(week_obj: dict, d_idx: int) -> dict:
    focus = week_obj["focus"][d_idx]
    word = focus.split()[0].strip("?!.,")
    letter = word[0].upper() if word and word[0].isalpha() else "S"
    icon = week_obj.get("icon", "sprout")
    shapes = ["Circle", "Square", "Triangle", "Star", "Heart"]
    return {
        "icon": icon, "icon2": "sun", "icon3": "leaf",
        "letter": letter, "word": word,
        "cvc": ["sun", "big", "fun"], "shape": shapes[d_idx % 5],
        "sort_a": word + "s", "sort_b": "Nature",
        "retell": [f"Look closely at {focus.lower()}", "Explore it with friends", "Share what you noticed!"],
        "labels": ["top", "middle", "base"],
        "passage": f"Today we learn about {focus.lower()}. God made our world so bright. We love to explore!",
        "q1": "What are we learning about today?", "q2": "Who made our bright world?",
    }


def get_day_data(week_obj: dict, d_idx: int) -> dict:
    w_num = week_obj["week"]
    if w_num in WEEK_CONTENT:
        return WEEK_CONTENT[w_num][d_idx]
    return fallback_day_data(week_obj, d_idx)


# =====================================================================
# OPEN EDITORIAL ACTIVITY CANVASES (y: 224 .. 876, x: 44 .. 772)
# =====================================================================

def body_c1_literacy(d: dict, T: dict, focus: str, bw: bool) -> tuple[str, str]:
    direction = f"Point to the big picture and say “{d['word']}!” Tap each dot-dauber circle as you say the word, then circle the matching picture."
    parts = []
    # Open soft botanical wash (borderless!) for hero word + illustration
    parts.append(f'<rect x="44" y="230" width="728" height="286" rx="18" fill="{T["tint"]}"/>')
    parts.append(place_icon(d["icon"], 98, 264, 218, outline=bw, bw=bw))
    parts.append(txt(536, 352, d["word"], size=78, font=FONT_DISPLAY, weight="600", fill=T["forest"], anchor="middle"))
    parts.append(txt(536, 392, f"Tap & say “{d['word']}!” three times", size=16.5, font=FONT_BODY, weight="600", fill=T["muted"], anchor="middle"))
    for i in range(3):
        cx = 436 + i * 100
        parts.append(f'<circle cx="{cx}" cy="456" r="35" fill="#FFFFFF" stroke="{T["accent"]}" stroke-width="3" stroke-dasharray="7 5"/>')
        parts.append(txt(cx, 464, str(i + 1), size=23, font=FONT_DISPLAY, weight="600", fill=T["accent"], anchor="middle"))

    parts.append(botanical_divider(544, T))
    parts.append(txt(44, 582, f"2-Choice Match · Put a sticker or big crayon circle on the {d['word'].lower()}", size=18, font=FONT_DISPLAY, weight="600", fill=T["ink"]))
    choices = [(d["icon"], d["word"]), (d["icon2"], "Other")] if (len(focus) % 2 == 0) else [(d["icon2"], "Other"), (d["icon"], d["word"])]
    for i, (ic_name, _lbl) in enumerate(choices):
        bx = 78 + i * 356
        parts.append(f'<rect x="{bx}" y="604" width="304" height="258" rx="22" fill="#FFFFFF" stroke="{T["line"]}" stroke-width="1.8"/>')
        parts.append(place_icon(ic_name, bx + 52, 632, 200, outline=bw, bw=bw))
    return direction, "".join(parts)


def body_c1_math(d: dict, T: dict, focus: str, bw: bool) -> tuple[str, str]:
    sh = d["shape"]
    direction = f"Dab each big dot inside the {sh} with a dot-dauber or big-grip crayon. Then find and dab the matching {sh} below!"
    parts = []
    parts.append(txt(408, 256, f"Big Shape: {sh}", size=28, font=FONT_DISPLAY, weight="600", fill=T["forest"], anchor="middle"))
    parts.append(shape_path(sh, 408, 434, 152, fill=T["tint"], stroke=T["ink"], sw=4))
    dots = [(408, 352), (326, 434), (490, 434), (408, 434), (408, 516)]
    if sh == "Triangle":
        dots = [(408, 372), (362, 452), (454, 452), (408, 492)]
    for cx, cy in dots:
        parts.append(f'<circle cx="{cx}" cy="{cy}" r="28" fill="#FFFFFF" stroke="{T["accent"]}" stroke-width="2.8" stroke-dasharray="6 5"/>')

    parts.append(botanical_divider(614, T))
    parts.append(txt(44, 650, f"Find the {sh} · Put a sticker or dab on the matching shape", size=18.5, font=FONT_DISPLAY, weight="600", fill=T["ink"]))
    alt_shape = "Square" if sh != "Square" else "Circle"
    pair = [sh, alt_shape] if (len(d["word"]) % 2 == 0) else [alt_shape, sh]
    for i, sname in enumerate(pair):
        cx = 236 + i * 344
        parts.append(f'<rect x="{cx - 140}" y="672" width="280" height="192" rx="20" fill="#FFFFFF" stroke="{T["line"]}" stroke-width="1.8"/>')
        parts.append(shape_path(sname, cx, 768, 66, fill=T["tint"], stroke=T["ink"], sw=3.6))
    return direction, "".join(parts)


def body_c1_discovery(d: dict, T: dict, focus: str, bw: bool) -> tuple[str, str]:
    direction = f"Color the giant {d['word'].lower()} with big-grip crayons! Then press a sticker inside each sunny sticker circle."
    parts = []
    parts.append(place_icon(d["icon"], 208, 250, 400, outline=True, bw=bw))
    parts.append(txt(408, 676, focus, size=23, font=FONT_DISPLAY, weight="600", fill=T["muted"], anchor="middle"))
    parts.append(botanical_divider(706, T))
    parts.append(txt(44, 740, "Sticker & Stamp Spots", size=17.5, font=FONT_DISPLAY, weight="600", fill=T["ink"]))
    for i, label in enumerate([f"Sticker 1 · {d['word']}", "Sticker 2 · Favorite Color"]):
        bx = 44 + i * 376
        parts.append(f'<rect x="{bx}" y="756" width="352" height="112" rx="18" fill="{T["tint"]}"/>')
        parts.append(f'<circle cx="{bx + 64}" cy="812" r="38" fill="#FFFFFF" stroke="{T["accent"]}" stroke-width="2.6" stroke-dasharray="6 5"/>')
        parts.append(txt(bx + 122, 807, label, size=16.5, font=FONT_DISPLAY, weight="600", fill=T["ink"]))
        parts.append(txt(bx + 122, 830, "Press sticker or dab here", size=13, font=FONT_BODY, weight="600", fill=T["muted"]))
    return direction, "".join(parts)


def body_c2_literacy(d: dict, T: dict, focus: str, bw: bool) -> tuple[str, str]:
    direction = "Trace each dashed pre-writing path from the green dot to the right. Then draw a line to match each picture to its word."
    parts = []
    paths = [
        "M162 292 L630 292",
        "M162 398 Q240 348 318 398 T474 398 T630 398",
        "M162 512 Q220 448 278 512 Q336 448 394 512 Q452 448 510 512 Q568 448 630 512",
    ]
    for idx, p_d in enumerate(paths):
        yc = 292 + idx * 108
        if idx % 2 == 0:
            parts.append(f'<rect x="44" y="{yc - 44}" width="728" height="88" rx="14" fill="{T["sage_bg"]}"/>')
        parts.append(place_icon(d["icon"], 64, yc - 34, 68, outline=bw, bw=bw))
        parts.append(f'<path d="{p_d}" fill="none" stroke="{T["accent"]}" stroke-width="5" stroke-dasharray="13 10" stroke-linecap="round"/>')
        parts.append(start_dot(162, yc, T, r=7))
        parts.append(place_icon(d["icon2"], 668, yc - 34, 68, outline=bw, bw=bw))

    parts.append(botanical_divider(578, T))
    parts.append(txt(44, 616, "Picture-to-Word Match · Draw a line from each picture to its word", size=18, font=FONT_DISPLAY, weight="600", fill=T["ink"]))
    w2 = d["icon2"].replace("_", " ").title()
    left_items = [(d["icon"], d["word"]), (d["icon2"], w2)]
    right_words = [w2, d["word"]]
    for i in range(2):
        ry = 640 + i * 114
        parts.append(place_icon(left_items[i][0], 106, ry + 8, 80, outline=bw, bw=bw))
        parts.append(f'<circle cx="242" cy="{ry + 48}" r="8" fill="{T["accent"]}"/>')
        parts.append(f'<circle cx="526" cy="{ry + 48}" r="8" fill="{T["accent"]}"/>')
        parts.append(f'<rect x="548" y="{ry + 6}" width="204" height="84" rx="16" fill="{T["tint"]}"/>')
        parts.append(txt(650, ry + 58, right_words[i], size=29, font=FONT_DISPLAY, weight="600", fill=T["forest"], anchor="middle"))
    return direction, "".join(parts)


def body_c2_math(d: dict, T: dict, focus: str, bw: bool) -> tuple[str, str]:
    n = (len(d["word"]) % 3) + 1
    sh = d["shape"]
    direction = f"Touch and count each {d['word'].lower()} aloud (1–{n}). Start at the green dot to trace {n}, then trace the big {sh}!"
    parts = []
    parts.append(f'<rect x="44" y="232" width="728" height="260" rx="18" fill="{T["tint"]}"/>')
    spacing = 150
    start_x = 112 if n == 3 else (170 if n == 2 else 224)
    for i in range(n):
        parts.append(place_icon(d["icon"], start_x + i * spacing, 286, 130, outline=bw, bw=bw))
        parts.append(f'<circle cx="{start_x + i * spacing + 65}" cy="446" r="18" fill="#FFFFFF" stroke="{T["accent"]}" stroke-width="2.2"/>')
        parts.append(txt(start_x + i * spacing + 65, 453, str(i + 1), size=19, font=FONT_DISPLAY, weight="600", fill=T["forest"], anchor="middle"))
    # Clean solid soft-gray numeral trace with green start dot
    parts.append(f'<rect x="574" y="254" width="174" height="216" rx="16" fill="#FFFFFF"/>')
    parts.append(trace_text(661, 418, str(n), 158, T, is_model=False, dot_dx=-26, dot_dy=-106))
    parts.append(txt(661, 454, f"Trace {n}", size=15, font=FONT_BODY, weight="700", fill=T["muted"], anchor="middle"))

    parts.append(botanical_divider(524, T))
    parts.append(txt(44, 560, f"Big Shape Trace · Start at the green dot and trace the {sh}", size=18.5, font=FONT_DISPLAY, weight="600", fill=T["ink"]))
    parts.append(shape_path(sh, 408, 720, 122, fill="none", stroke=T["accent"], sw=5.5, dash="13 10"))
    parts.append(start_dot(408, 598, T, r=8))
    parts.append(txt(408, 730, sh, size=27, font=FONT_DISPLAY, weight="600", fill=T["muted"], anchor="middle"))
    return direction, "".join(parts)


def body_c2_discovery(d: dict, T: dict, focus: str, bw: bool) -> tuple[str, str]:
    direction = "Circle the BIG picture in each row and color the LITTLE one. Then draw your own picture in the open frame below!"
    parts = []
    rows = [(d["icon"], True), (d["icon2"], False)]
    for r_idx, (ic_name, big_left) in enumerate(rows):
        ry = 232 + r_idx * 164
        parts.append(f'<rect x="44" y="{ry}" width="728" height="146" rx="16" fill="{T["sage_bg"]}"/>')
        sz_l, sz_r = (128, 66) if big_left else (66, 128)
        parts.append(place_icon(ic_name, 220 - sz_l / 2, ry + (146 - sz_l) / 2, sz_l, outline=True, bw=bw))
        parts.append(place_icon(ic_name, 570 - sz_r / 2, ry + (146 - sz_r) / 2, sz_r, outline=True, bw=bw))
        parts.append(txt(408, ry + 80, "vs.", size=21, font=FONT_DISPLAY, weight="600", fill=T["muted"], anchor="middle"))

    parts.append(botanical_divider(576, T))
    parts.append(txt(44, 612, f"My {focus} Picture · Draw and color what you see", size=18.5, font=FONT_DISPLAY, weight="600", fill=T["ink"]))
    parts.append(f'<rect x="44" y="628" width="728" height="238" rx="18" fill="#FFFFFF" stroke="{T["border"]}" stroke-width="2" stroke-dasharray="8 7"/>')
    parts.append(place_icon(d["icon3"], 686, 644, 64, outline=bw, bw=bw))
    return direction, "".join(parts)


def body_c3_literacy(d: dict, T: dict, focus: str, bw: bool) -> tuple[str, str]:
    L = d["letter"].upper()
    direction = f"Say the sound /{L.lower()}/ as in {d['word']}. Start at each green dot to trace uppercase {L}, then circle pictures that start with /{L.lower()}/!"
    parts = []
    # Open soft wash hero
    parts.append(f'<rect x="44" y="230" width="728" height="176" rx="18" fill="{T["tint"]}"/>')
    parts.append(trace_text(152, 370, L, 136, T, is_model=False, dot_dx=-24, dot_dy=-92))
    parts.append(place_icon(d["icon"], 276, 250, 134, outline=bw, bw=bw))
    parts.append(txt(446, 314, f"{L} is for {d['word']}", size=34, font=FONT_DISPLAY, weight="600", fill=T["forest"]))
    parts.append(txt(446, 352, f"Say the sound: /{L.lower()}/ · /{L.lower()}/ · {d['word']}!", size=17.5, font=FONT_BODY, weight="700", fill=T["muted"]))

    # 2 Primary-ruled uppercase tracing rows with real soft-gray guides + green start dots
    parts.append(txt(44, 442, f"1. Trace & Write Uppercase {L} (start at the green dot):", size=17, font=FONT_DISPLAY, weight="600", fill=T["ink"]))
    for row in range(2):
        ry = 460 + row * 94
        parts.append(primary_writing_lines(44, ry, 728, 64, T))
        cols = 5 if row == 0 else 3  # leave open space on row 2 for independent writing!
        for col in range(cols):
            cx = 98 + col * 116
            is_mod = (row == 0 and col == 0)
            parts.append(trace_text(cx, ry + 57, L, 60, T, is_model=is_mod, dot_dx=-16, dot_dy=-46))

    parts.append(botanical_divider(656, T))
    parts.append(txt(44, 690, f"2. Letter-Sound Hunt · Circle the pictures that start with /{L.lower()}/", size=17.5, font=FONT_DISPLAY, weight="600", fill=T["ink"]))
    cards = [
        (d["icon"], d["word"]),
        (d["icon2"], d["icon2"].replace("_", " ").title()),
        (d["icon"], d["word"]),
        (d["icon3"], d["icon3"].replace("_", " ").title()),
    ]
    for i, (ic_name, lbl) in enumerate(cards):
        bx = 44 + i * 186
        parts.append(f'<rect x="{bx}" y="708" width="170" height="156" rx="16" fill="#FFFFFF" stroke="{T["line"]}" stroke-width="1.6"/>')
        parts.append(place_icon(ic_name, bx + 37, 722, 94, outline=bw, bw=bw))
        parts.append(txt(bx + 85, 846, lbl, size=16.5, font=FONT_DISPLAY, weight="600", fill=T["ink"], anchor="middle"))
    return direction, "".join(parts)


def body_c3_math(d: dict, T: dict, focus: str, bw: bool) -> tuple[str, str]:
    direction = "Count each row of pictures (1–5) and circle the matching number. Then finish the AB pattern at the bottom!"
    parts = []
    seed_val = len(d["word"]) + ord(d["letter"])
    counts = [(seed_val % 5) + 1, ((seed_val + 2) % 5) + 1, ((seed_val + 3) % 5) + 1]
    row_icons = [d["icon"], d["icon2"], d["icon3"]]
    for r, n in enumerate(counts):
        ry = 232 + r * 140
        if r % 2 == 0:
            parts.append(f'<rect x="44" y="{ry}" width="728" height="124" rx="16" fill="{T["sage_bg"]}"/>')
        for i in range(n):
            parts.append(place_icon(row_icons[r], 62 + i * 82, ry + 24, 76, outline=bw, bw=bw))
        opts = sorted({max(1, n - 1), n, min(5, n + 1)})
        while len(opts) < 3:
            for cand in [1, 2, 3, 4, 5]:
                if cand not in opts:
                    opts.append(cand)
                    break
        opts.sort()
        for k, val in enumerate(opts):
            cx = 548 + k * 76
            parts.append(f'<circle cx="{cx}" cy="{ry + 62}" r="28" fill="#FFFFFF" stroke="{T["accent"]}" stroke-width="2.2"/>')
            parts.append(txt(cx, ry + 73, str(val), size=29, font=FONT_DISPLAY, weight="600", fill=T["forest"], anchor="middle"))

    parts.append(botanical_divider(660, T))
    parts.append(txt(44, 696, "Finish the AB Pattern · Draw or color what comes next", size=18.5, font=FONT_DISPLAY, weight="600", fill=T["ink"]))
    seq = [d["icon"], d["icon2"], d["icon"], d["icon2"], d["icon"], None]
    for i, item in enumerate(seq):
        bx = 58 + i * 118
        if item:
            parts.append(place_icon(item, bx + 6, 728, 94, outline=bw, bw=bw))
            parts.append(txt(bx + 53, 846, "A" if i % 2 == 0 else "B", size=14, font=FONT_BODY, weight="700", fill=T["muted"], anchor="middle"))
        else:
            parts.append(f'<rect x="{bx + 2}" y="724" width="104" height="104" rx="16" fill="{T["tint"]}" stroke="{T["accent"]}" stroke-width="2.6" stroke-dasharray="7 5"/>')
            parts.append(txt(bx + 54, 790, "?", size=42, font=FONT_DISPLAY, weight="600", fill=T["accent"], anchor="middle"))
    return direction, "".join(parts)


def body_c3_discovery(d: dict, T: dict, focus: str, bw: bool) -> tuple[str, str]:
    direction = f"Draw a line to sort each picture into the right basket ({d['sort_a']} or {d['sort_b']}). Then sketch one thing you noticed today!"
    parts = []
    items = [d["icon"], d["icon2"], d["icon"], d["icon2"]]
    for i, ic_name in enumerate(items):
        bx = 62 + i * 178
        parts.append(place_icon(ic_name, bx + 30, 242, 96, outline=bw, bw=bw))
        parts.append(f'<circle cx="{bx + 78}" cy="356" r="7.5" fill="{T["accent"]}"/>')

    baskets = [(d["sort_a"], d["icon"]), (d["sort_b"], d["icon2"])]
    for i, (blbl, bic) in enumerate(baskets):
        bx = 64 + i * 356
        parts.append(f'<rect x="{bx}" y="432" width="332" height="128" rx="20" fill="{T["tint"]}"/>')
        parts.append(f'<circle cx="{bx + 166}" cy="432" r="8.5" fill="{T["forest"]}"/>')
        parts.append(place_icon(bic, bx + 24, 458, 76, outline=bw, bw=bw))
        parts.append(txt(bx + 116, 498, blbl, size=23, font=FONT_DISPLAY, weight="600", fill=T["forest"]))
        parts.append(txt(bx + 116, 524, "Draw lines here", size=13.5, font=FONT_BODY, weight="600", fill=T["muted"]))

    parts.append(botanical_divider(588, T))
    parts.append(txt(44, 622, f"Nature Explorer Sketch · Draw {focus.lower()}", size=18, font=FONT_DISPLAY, weight="600", fill=T["ink"]))
    parts.append(f'<rect x="44" y="638" width="728" height="228" rx="18" fill="#FFFFFF" stroke="{T["line"]}" stroke-width="2" stroke-dasharray="8 6"/>')
    return direction, "".join(parts)


def body_c4_literacy(d: dict, T: dict, focus: str, bw: bool) -> tuple[str, str]:
    U = d["letter"].upper()
    lo = d["letter"].lower()
    direction = f"Start at each green dot to trace {U} and {lo}, then write them on your own. Trace “{d['word']},” and circle each beginning letter below!"
    parts = []
    # Open soft wash anchor
    parts.append(f'<rect x="44" y="226" width="728" height="114" rx="16" fill="{T["tint"]}"/>')
    parts.append(place_icon(d["icon"], 68, 240, 86, outline=bw, bw=bw))
    parts.append(txt(186, 302, f"{U} {lo}", size=66, font=FONT_DISPLAY, weight="600", fill=T["forest"]))
    parts.append(txt(332, 278, f"Target Word: {d['word']}", size=23, font=FONT_DISPLAY, weight="600", fill=T["ink"]))
    parts.append(txt(332, 308, f"Beginning sound: /{lo}/ — listen closely as you say it!", size=15, font=FONT_BODY, weight="600", fill=T["muted"]))

    # Row 1: Real pedagogical tracing (model + 3 soft-gray guides with green start dots + open write space)
    parts.append(txt(44, 372, f"1. Trace & Write {U} {lo} (start at the green dot, then write your own):", size=16.5, font=FONT_DISPLAY, weight="600", fill=T["ink"]))
    parts.append(primary_writing_lines(44, 388, 728, 60, T))
    for i in range(4):
        cx = 96 + i * 138
        parts.append(trace_text(cx, 442, f"{U} {lo}", 52, T, is_model=(i == 0), dot_dx=-28, dot_dy=-40))

    # Row 2: Word trace + independent write space
    parts.append(txt(44, 484, f"2. Trace “{d['word']}” and write it on the open line:", size=16.5, font=FONT_DISPLAY, weight="600", fill=T["ink"]))
    parts.append(primary_writing_lines(44, 500, 728, 60, T))
    parts.append(trace_text(74, 554, d["word"], 48, T, is_model=True, anchor="start", spacing="2"))
    parts.append(trace_text(276, 554, d["word"], 48, T, is_model=False, anchor="start", dot_dx=2, dot_dy=-38, spacing="2"))

    parts.append(botanical_divider(590, T))
    parts.append(txt(44, 624, "3. Circle the Beginning Sound for Each Picture", size=17.5, font=FONT_DISPLAY, weight="600", fill=T["ink"]))
    used_ic = {d["icon"], d["icon2"], d["icon3"]}
    fourth = next((c for c in [("leaf", "Leaf"), ("star", "Star"), ("flower", "Flower"), ("bird", "Bird"), ("rock", "Rock")] if c[0] not in used_ic), ("star", "Star"))
    items = [
        (d["icon"], d["word"]),
        (d["icon2"], d["icon2"].replace("_", " ").title()),
        (d["icon3"], d["icon3"].replace("_", " ").title()),
        fourth,
    ]
    for i, (ic_name, wlbl) in enumerate(items):
        bx = 44 + i * 186
        parts.append(f'<rect x="{bx}" y="642" width="170" height="224" rx="16" fill="#FFFFFF" stroke="{T["line"]}" stroke-width="1.6"/>')
        parts.append(place_icon(ic_name, bx + 37, 656, 94, outline=bw, bw=bw))
        parts.append(txt(bx + 85, 776, "_" + wlbl[1:], size=20, font=FONT_DISPLAY, weight="600", fill=T["muted"], anchor="middle"))
        ans = wlbl[0].lower()
        pool = [ans]
        for ch in ["m", "s", "b", "r", "p", "t", "c", "l"]:
            if ch != ans and len(pool) < 3:
                pool.append(ch)
        pool.sort()
        for k, ch in enumerate(pool):
            cx = bx + 35 + k * 50
            parts.append(f'<circle cx="{cx}" cy="826" r="20" fill="{T["tint"]}" stroke="{T["border"]}" stroke-width="1.6"/>')
            parts.append(txt(cx, 834, ch, size=22, font=FONT_DISPLAY, weight="600", fill=T["forest"], anchor="middle"))
    return direction, "".join(parts)


def body_c4_math(d: dict, T: dict, focus: str, bw: bool) -> tuple[str, str]:
    n1 = ((len(d["word"]) + ord(d["letter"])) % 6) + 4
    n2 = ((len(d["word"]) * 2 + 3) % 6) + 5
    direction = f"Count the dots in Ten-Frame 1 and write the number. Color {n2} boxes in Ten-Frame 2. Then measure the {d['word'].lower()} using cubes!"
    parts = []

    def ten_frame(x, y, filled_count):
        out = []
        cw, ch = 64, 62
        for idx in range(10):
            r = idx // 5
            c = idx % 5
            rx = x + c * cw
            ry = y + r * ch
            out.append(f'<rect x="{rx}" y="{ry}" width="{cw}" height="{ch}" fill="#FFFFFF" stroke="{T["forest"]}" stroke-width="2.1"/>')
            if idx < filled_count:
                out.append(f'<circle cx="{rx + cw/2}" cy="{ry + ch/2}" r="19" fill="{T["accent"]}" stroke="{T["ink"]}" stroke-width="1.8"/>')
        return "".join(out)

    parts.append(f'<rect x="44" y="228" width="728" height="184" rx="16" fill="{T["sage_bg"]}"/>')
    parts.append(txt(66, 258, "1. Count the Ten-Frame and write how many:", size=16.5, font=FONT_DISPLAY, weight="600", fill=T["ink"]))
    parts.append(ten_frame(66, 272, n1))
    parts.append(txt(518, 310, "How many?", size=15.5, font=FONT_BODY, weight="700", fill=T["muted"], anchor="middle"))
    parts.append(f'<rect x="460" y="322" width="116" height="74" rx="14" fill="#FFFFFF" stroke="{T["accent"]}" stroke-width="2.4"/>')
    parts.append(place_icon(d["icon"], 636, 282, 100, outline=bw, bw=bw))

    parts.append(f'<rect x="44" y="428" width="728" height="184" rx="16" fill="{T["tint"]}"/>')
    parts.append(txt(66, 458, f"2. Color {n2} boxes to show the number {n2}:", size=16.5, font=FONT_DISPLAY, weight="600", fill=T["ink"]))
    parts.append(ten_frame(66, 472, 0))
    parts.append(f'<circle cx="518" cy="534" r="44" fill="#FFFFFF" stroke="{T["accent"]}" stroke-width="2.6"/>')
    parts.append(txt(518, 552, str(n2), size=48, font=FONT_DISPLAY, weight="600", fill=T["forest"], anchor="middle"))
    parts.append(place_icon(d["icon2"], 636, 482, 100, outline=bw, bw=bw))

    parts.append(botanical_divider(634, T))
    parts.append(txt(44, 668, f"3. Measure It! How many cubes long is the {d['word'].lower()}?", size=17.5, font=FONT_DISPLAY, weight="600", fill=T["ink"]))
    cubes = (len(d["word"]) % 3) + 4
    parts.append(place_icon(d["icon"], 62, 704, 92, outline=bw, bw=bw))
    bar_w = cubes * 54
    parts.append(f'<line x1="184" y1="730" x2="{184 + bar_w}" y2="730" stroke="{T["accent"]}" stroke-width="7.5" stroke-linecap="round"/>')
    parts.append(f'<line x1="184" y1="716" x2="184" y2="744" stroke="{T["ink"]}" stroke-width="2.6"/>')
    parts.append(f'<line x1="{184 + bar_w}" y1="716" x2="{184 + bar_w}" y2="744" stroke="{T["ink"]}" stroke-width="2.6"/>')
    for c in range(7):
        rx = 184 + c * 54
        parts.append(f'<rect x="{rx}" y="758" width="54" height="44" fill="{T["sage_bg"] if c < cubes else "#FFFFFF"}" stroke="{T["forest"]}" stroke-width="1.8"/>')
        parts.append(txt(rx + 27, 786, str(c + 1), size=16, font=FONT_BODY, weight="700", fill=T["muted"], anchor="middle"))
    parts.append(txt(646, 750, "About", size=15.5, font=FONT_BODY, weight="700", fill=T["muted"], anchor="middle"))
    parts.append(f'<rect x="602" y="762" width="88" height="58" rx="12" fill="{T["tint"]}" stroke="{T["accent"]}" stroke-width="2.2"/>')
    parts.append(txt(646, 842, "cubes long", size=14.5, font=FONT_BODY, weight="700", fill=T["ink"], anchor="middle"))
    return direction, "".join(parts)


def body_c4_discovery(d: dict, T: dict, focus: str, bw: bool) -> tuple[str, str]:
    direction = f"Draw what happens First, Next, and Then for “{focus}.” Dictate or write one key word under each box!"
    parts = []
    steps = [("1. First", d["retell"][0], d["icon"]), ("2. Next", d["retell"][1], d["icon2"]), ("3. Then", d["retell"][2], d["icon3"])]
    for i, (badge, caption, ic_name) in enumerate(steps):
        bx = 44 + i * 248
        parts.append(f'<rect x="{bx}" y="232" width="232" height="36" rx="10" fill="{T["tint"]}"/>')
        parts.append(txt(bx + 116, 256, badge, size=18, font=FONT_DISPLAY, weight="600", fill=T["accent"], anchor="middle"))
        parts.append(f'<rect x="{bx}" y="278" width="232" height="278" rx="16" fill="#FFFFFF" stroke="{T["line"]}" stroke-width="1.8" stroke-dasharray="6 5"/>')
        parts.append(place_icon(ic_name, bx + 174, 288, 46, outline=bw, bw=bw))
        parts.append(wrap_svg_text(bx + 116, 584, caption, max_chars=23, line_h=19, size=14, font=FONT_BODY, weight="700", fill=T["ink"], anchor="middle", max_lines=2))
        parts.append(primary_writing_lines(bx + 4, 646, 224, 52, T))

    parts.append(botanical_divider(734, T))
    parts.append(txt(44, 772, "My favorite part of this story:", size=16.5, font=FONT_DISPLAY, weight="600", fill=T["forest"]))
    parts.append(primary_writing_lines(44, 788, 728, 52, T))
    return direction, "".join(parts)


def body_c5_literacy(d: dict, T: dict, focus: str, bw: bool) -> tuple[str, str]:
    direction = "Tap each sound dot to blend the 3 CVC words. Read the mini-passage, answer both questions, and write one complete sentence!"
    parts = []
    parts.append(txt(44, 246, "1. Tap & Blend CVC Words", size=17, font=FONT_DISPLAY, weight="600", fill=T["ink"]))
    for i, cvc in enumerate(d["cvc"][:3]):
        bx = 44 + i * 248
        parts.append(f'<rect x="{bx}" y="260" width="232" height="102" rx="16" fill="{T["tint"]}"/>')
        for k, ch in enumerate(cvc[:3]):
            cx = bx + 54 + k * 62
            parts.append(txt(cx, 316, ch, size=40, font=FONT_DISPLAY, weight="600", fill=T["forest"], anchor="middle"))
            parts.append(f'<circle cx="{cx}" cy="342" r="6.5" fill="{T["accent"]}"/>')

    parts.append(botanical_divider(384, T))
    parts.append(txt(44, 418, "2. Read the Mini-Passage & Answer", size=17, font=FONT_DISPLAY, weight="600", fill=T["ink"]))
    parts.append(f'<rect x="44" y="432" width="728" height="110" rx="16" fill="{T["sage_bg"]}"/>')
    parts.append(place_icon(d["icon"], 64, 444, 86, outline=bw, bw=bw))
    parts.append(wrap_svg_text(174, 472, d["passage"], max_chars=52, line_h=27, size=18.5, font=FONT_BODY, weight="700", fill=T["ink"], max_lines=3))
    parts.append(txt(48, 574, f"A. {d['q1']}", size=15.5, font=FONT_DISPLAY, weight="600", fill=T["forest"]))
    parts.append(f'<line x1="48" y1="604" x2="768" y2="604" stroke="{T["guide"]}" stroke-width="1.6"/>')
    parts.append(txt(48, 634, f"B. {d['q2']}", size=15.5, font=FONT_DISPLAY, weight="600", fill=T["forest"]))
    parts.append(f'<line x1="48" y1="664" x2="768" y2="664" stroke="{T["guide"]}" stroke-width="1.6"/>')

    parts.append(botanical_divider(690, T))
    parts.append(txt(44, 722, f"3. Write one sentence about {focus.lower()} (capital letter + period):", size=16.5, font=FONT_DISPLAY, weight="600", fill=T["ink"]))
    parts.append(primary_writing_lines(44, 740, 728, 52, T))
    parts.append(primary_writing_lines(44, 812, 728, 52, T))
    return direction, "".join(parts)


def body_c5_math(d: dict, T: dict, focus: str, bw: bool) -> tuple[str, str]:
    direction = "Use the 0–10 number line to solve each addition and subtraction problem. Then draw and solve the story problem below!"
    parts = []
    parts.append(f'<rect x="44" y="228" width="728" height="68" rx="14" fill="{T["sage_bg"]}"/>')
    parts.append(f'<line x1="78" y1="260" x2="738" y2="260" stroke="{T["forest"]}" stroke-width="2.6" stroke-linecap="round"/>')
    for num in range(11):
        nx = 78 + num * 66
        parts.append(f'<line x1="{nx}" y1="251" x2="{nx}" y2="269" stroke="{T["forest"]}" stroke-width="2.2"/>')
        parts.append(txt(nx, 288, str(num), size=14.5, font=FONT_DISPLAY, weight="600", fill=T["ink"], anchor="middle"))

    base = (len(d["word"]) % 3) + 2
    eqs = [
        (base, "+", 3, d["icon"]),
        (base + 2, "+", 2, d["icon2"]),
        (base + 5, "−", 2, d["icon"]),
        (9, "−", base, d["icon3"]),
    ]
    for i, (a, op, b, ic_name) in enumerate(eqs):
        col = i % 2
        row = i // 2
        bx = 44 + col * 372
        by = 314 + row * 164
        parts.append(f'<rect x="{bx}" y="{by}" width="356" height="148" rx="16" fill="#FFFFFF" stroke="{T["line"]}" stroke-width="1.6"/>')
        show_n = min(a, 6)
        for k in range(show_n):
            parts.append(place_icon(ic_name, bx + 20 + k * 40, by + 16, 36, outline=bw, bw=bw))
        if op == "+":
            for k in range(min(b, 3)):
                parts.append(place_icon(ic_name, bx + 20 + (show_n + k) * 40, by + 16, 36, outline=True, bw=bw))
        parts.append(txt(bx + 128, by + 116, f"{a}  {op}  {b}  =", size=35, font=FONT_DISPLAY, weight="600", fill=T["forest"], anchor="middle"))
        parts.append(f'<rect x="{bx + 240}" y="{by + 72}" width="88" height="60" rx="12" fill="{T["tint"]}" stroke="{T["accent"]}" stroke-width="2.2"/>')

    parts.append(botanical_divider(652, T))
    p_a, p_b = base + 1, 3
    w_pl = d["word"].lower() + "s"
    parts.append(f'<rect x="44" y="670" width="728" height="196" rx="16" fill="{T["tint"]}"/>')
    parts.append(txt(66, 700, f"Story Problem · You see {p_a} {w_pl} in the morning and {p_b} more after lunch.", size=16.5, font=FONT_DISPLAY, weight="600", fill=T["forest"]))
    parts.append(txt(66, 724, f"How many {w_pl} did you see in all? Draw a quick picture and write the equation:", size=14.5, font=FONT_BODY, weight="600", fill=T["muted"]))
    parts.append(f'<rect x="66" y="740" width="380" height="108" rx="12" fill="#FFFFFF" stroke="{T["line"]}" stroke-width="1.6" stroke-dasharray="6 5"/>')
    parts.append(txt(480, 794, "___  +  ___  =  ___", size=27, font=FONT_DISPLAY, weight="600", fill=T["ink"]))
    parts.append(txt(596, 834, f"{w_pl} in all", size=14.5, font=FONT_BODY, weight="700", fill=T["muted"], anchor="middle"))
    return direction, "".join(parts)


def body_c5_discovery(d: dict, T: dict, focus: str, bw: bool) -> tuple[str, str]:
    direction = "Use the Word Bank to label 3 parts of the diagram. Then draw and write 2 sentences in your Discovery Journal!"
    parts = []
    # Open Word Bank + Diagram
    parts.append(f'<rect x="44" y="228" width="728" height="42" rx="12" fill="{T["tint"]}"/>')
    wb = "   ·   ".join(d["labels"])
    parts.append(txt(408, 255, f"Word Bank:    {wb}", size=16.5, font=FONT_DISPLAY, weight="600", fill=T["forest"], anchor="middle"))
    parts.append(place_icon(d["icon"], 108, 294, 194, outline=bw, bw=bw))
    ys = [322, 392, 462]
    for idx, ly in enumerate(ys):
        parts.append(f'<line x1="318" y1="{ly}" x2="414" y2="{ly}" stroke="{T["accent"]}" stroke-width="2.2" stroke-dasharray="5 4"/>')
        parts.append(f'<circle cx="318" cy="{ly}" r="5" fill="{T["accent"]}"/>')
        parts.append(f'<line x1="424" y1="{ly + 8}" x2="754" y2="{ly + 8}" stroke="{T["forest"]}" stroke-width="2"/>')
        parts.append(txt(424, ly - 4, f"Label {idx + 1}", size=11.5, font=FONT_BODY, weight="700", fill=T["muted"]))

    parts.append(botanical_divider(514, T))
    parts.append(txt(44, 548, f"My Discovery Journal · {focus}", size=18.5, font=FONT_DISPLAY, weight="600", fill=T["ink"]))
    parts.append(f'<rect x="44" y="566" width="258" height="296" rx="16" fill="{T["sage_bg"]}"/>')
    parts.append(txt(173, 590, "Sketch what you observed:", size=13, font=FONT_BODY, weight="700", fill=T["muted"], anchor="middle"))
    parts.append(f'<rect x="58" y="602" width="230" height="246" rx="12" fill="#FFFFFF" stroke="{T["line"]}" stroke-width="1.4"/>')

    parts.append(txt(328, 608, "I observed that", size=19.5, font=FONT_DISPLAY, weight="600", fill=T["forest"]))
    parts.append(primary_writing_lines(484, 568, 288, 44, T))
    parts.append(primary_writing_lines(328, 636, 444, 50, T))
    parts.append(primary_writing_lines(328, 710, 444, 50, T))
    parts.append(primary_writing_lines(328, 784, 444, 50, T))
    return direction, "".join(parts)


BODY_DISPATCH = {
    (1, "LITERACY"): body_c1_literacy,
    (1, "MATH"): body_c1_math,
    (1, "DISCOVERY"): body_c1_discovery,
    (2, "LITERACY"): body_c2_literacy,
    (2, "MATH"): body_c2_math,
    (2, "DISCOVERY"): body_c2_discovery,
    (3, "LITERACY"): body_c3_literacy,
    (3, "MATH"): body_c3_math,
    (3, "DISCOVERY"): body_c3_discovery,
    (4, "LITERACY"): body_c4_literacy,
    (4, "MATH"): body_c4_math,
    (4, "DISCOVERY"): body_c4_discovery,
    (5, "LITERACY"): body_c5_literacy,
    (5, "MATH"): body_c5_math,
    (5, "DISCOVERY"): body_c5_discovery,
}


def render_worksheet_svg(
    week_obj: dict,
    day_num: int,
    classroom_id: int,
    subject: str,
    child_id: str | None = None,
    child_name: str | None = None,
    avatar: str | None = None,
    mode: str = "color",
) -> tuple[str, str]:
    bw = (mode == "bw")
    w_num = week_obj["week"]
    d_idx = day_num - 1
    focus = week_obj["focus"][d_idx]
    day_name = DAYS[d_idx]
    room = CLASSROOMS[classroom_id]
    T = palette(room, bw)
    subj_meta = SUBJECTS[subject]
    day_data = get_day_data(week_obj, d_idx)

    suffix = child_id.strip().upper() if child_id else "MASTER"
    qr_payload = f"LR|W{w_num}|D{day_num}|C{classroom_id}|{subject}|{suffix}"

    direction, body_svg = BODY_DISPATCH[(classroom_id, subject)](day_data, T, focus, bw)

    std_code, std_desc = TN_ELDS[classroom_id][subject]
    home_prompt = tonight_at_home(week_obj["theme"], focus, day_data["word"], classroom_id, subject)
    rooted_text = rooted_moment(w_num)

    av_uri = avatar_data_uri(avatar) if child_id else None
    defs_svg = '<defs><clipPath id="avatarClip"><circle cx="604" cy="128" r="24"/></clipPath></defs>' if av_uri else ""

    # 1. OPEN EDITORIAL HEADER (y: 34 .. 154) — zero heavy outer box!
    eyebrow = f"LITTLE ROOTS ACADEMY  ·  WEEK {w_num}  ·  {week_obj['theme'].upper()}  ·  {day_name.upper()}"
    header_parts = [
        botanical_corner_sprigs(T),
        # Leaf monogram emblem
        f'<circle cx="64" cy="58" r="19" fill="{T["sage_bg"]}" stroke="{T["line"]}" stroke-width="1.5"/>',
        place_icon("sprout", 48, 42, 32, outline=bw, bw=bw),
        txt(94, 53, eyebrow, size=10.5, font=FONT_BODY, weight="800", fill=T["forest"], extra=' letter-spacing="1.0"'),
        # Subtle editorial classroom tag pill
        f'<rect x="94" y="61" width="234" height="22" rx="11" fill="{T["tint"]}" stroke="{T["border"]}" stroke-width="1.2"/>',
        f'<circle cx="108" cy="72" r="4" fill="{T["accent"]}"/>',
        txt(118, 76, f'{room["label"]} · {room["ages"]}', size=11.5, font=FONT_BODY, weight="800", fill=T["accent"]),
        # Crisp editorial title
        txt(44, 114, f'{subj_meta["title"]}: {focus}', size=24, font=FONT_DISPLAY, weight="600", fill=T["ink"]),
    ]

    if child_id and child_name:
        header_parts.append(txt(44, 144, f"Student: {child_name}", size=16, font=FONT_DISPLAY, weight="600", fill=T["forest"]))
        header_parts.append(txt(268, 144, f"09:00 AM Batch · {child_id}", size=12, font=FONT_BODY, weight="700", fill=T["muted"]))
        if av_uri:
            header_parts.append(f'<circle cx="604" cy="128" r="26" fill="#FFFFFF" stroke="{T["accent"]}" stroke-width="2.2"/>')
            header_parts.append(f'<image href="{av_uri}" x="580" y="104" width="48" height="48" clip-path="url(#avatarClip)" preserveAspectRatio="xMidYMid slice"/>')
    else:
        header_parts.append(txt(44, 144, "Name:", size=14.5, font=FONT_DISPLAY, weight="600", fill=T["muted"]))
        header_parts.append(f'<line x1="98" y1="146" x2="444" y2="146" stroke="{T["forest"]}" stroke-width="1.8"/>')
        header_parts.append(txt(468, 144, "Date: ____________", size=13.5, font=FONT_BODY, weight="700", fill=T["muted"]))

    # Minimalist corner-bracket QR block (x: 656 .. 772, y: 32 .. 158)
    qr_badge = "MASTER COPY" if not child_id else f"CHILD · {suffix}"
    qr_parts = [
        qr_corner_brackets(656, 32, 116, 126, T["forest"]),
        render_qr_svg(qr_payload, 664, 38, 100),
        txt(714, 148, qr_badge, size=9, font=FONT_BODY, weight="800", fill=T["forest"], anchor="middle", extra=' letter-spacing="0.7"'),
        txt(714, 159, f"W{w_num}·D{day_num}·C{classroom_id}·{subject[:3]}", size=8.2, font=FONT_MONO, weight="600", fill=T["muted"], anchor="middle"),
    ]

    # Refined botanical hairline divider + Open editorial direction line (no box!)
    dir_parts = [
        botanical_divider(168, T),
        f'<rect x="44" y="182" width="3.5" height="32" rx="1.8" fill="{T["accent"]}"/>',
        wrap_svg_text(58, 195, direction, max_chars=98, line_h=15.5, size=12.8, font=FONT_BODY, weight="700", fill=T["ink"], max_lines=2),
    ]

    # 4. PARENT-VALUE SPLIT EDITORIAL FOOTER (y: 884 .. 1020)
    footer_parts = [
        f'<line x1="44" y1="884" x2="772" y2="884" stroke="{T["line"]}" stroke-width="1.3"/>',
        f'<rect x="44" y="892" width="728" height="88" rx="14" fill="{T["parchment"]}"/>',
        # Left column: Tonight at Home
        txt(60, 912, "TONIGHT AT HOME  ·  2 MIN", size=9.8, font=FONT_BODY, weight="800", fill=T["forest"], extra=' letter-spacing="0.9"'),
        wrap_svg_text(60, 932, home_prompt, max_chars=52, line_h=16, size=12.2, font=FONT_BODY, weight="600", fill=T["ink"], max_lines=3),
        # Center vertical hairline
        f'<line x1="446" y1="904" x2="446" y2="968" stroke="{T["line"]}" stroke-width="1.2"/>',
        # Right column: Rooted Moment (Inside & Out)
        txt(464, 912, "ROOTED MOMENT  ·  INSIDE & OUT", size=9.8, font=FONT_BODY, weight="800", fill=T["accent"], extra=' letter-spacing="0.9"'),
        wrap_svg_text(464, 932, rooted_text, max_chars=44, line_h=16, size=12.2, font=FONT_BODY, weight="600", fill=T["ink"], max_lines=3),
        # Bottom TN-ELDS & Scripture bar
        txt(44, 1006, f"TN-ELDS {std_code} · {std_desc}", size=10, font=FONT_BODY, weight="700", fill=T["muted"]),
        txt(772, 1006, week_obj["verse"], size=10, font=FONT_BODY, weight="700", fill=T["forest"], anchor="end"),
    ]

    svg = (
        f'<svg xmlns="http://www.w3.org/2000/svg" width="8.5in" height="11in" viewBox="0 0 {W} {H}">'
        f"{defs_svg}"
        f'<rect x="0" y="0" width="{W}" height="{H}" fill="#FFFFFF"/>'
        f'{"".join(header_parts)}'
        f'{"".join(qr_parts)}'
        f'{"".join(dir_parts)}'
        f"{body_svg}"
        f'{"".join(footer_parts)}'
        f"</svg>"
    )
    return svg, qr_payload


def build_weeks(weeks_range, out_dir: Path, mode: str = "color", clean_old: bool = True) -> dict:
    themes = json.loads(THEMES_PATH.read_text(encoding="utf-8"))
    manifest = {"standard": "Little Roots 5-Classroom QR Paper-to-Portal v3 (Boutique Print Studio)", "mode": mode, "weeks": []}
    total = 0

    for w_num in weeks_range:
        week_obj = themes[w_num - 1]
        w_dir = out_dir / f"w{w_num}"
        w_dir.mkdir(parents=True, exist_ok=True)
        if clean_old:
            for old in w_dir.glob("*.svg"):
                if old.name.startswith(("twos-", "threes-", "fours-")):
                    old.unlink()

        week_entry = {"week": w_num, "theme": week_obj["theme"], "monday": week_obj["monday"], "sheets": []}
        for day_num in range(1, 6):
            for c_id in range(1, 6):
                for subj, smeta in SUBJECTS.items():
                    svg, payload = render_worksheet_svg(week_obj, day_num, c_id, subj, mode=mode)
                    fname = f"c{c_id}-d{day_num}-{smeta['slug']}.svg"
                    (w_dir / fname).write_text(svg, encoding="utf-8")
                    std_code, _ = TN_ELDS[c_id][subj]
                    week_entry["sheets"].append({
                        "file": f"w{w_num}/{fname}",
                        "day": day_num,
                        "classroom": c_id,
                        "subject": subj,
                        "qr": payload,
                        "tn_elds": std_code,
                    })
                    total += 1
        manifest["weeks"].append(week_entry)

    manifest["total_sheets"] = total
    (out_dir / "manifest.json").write_text(json.dumps(manifest, indent=2), encoding="utf-8")
    return manifest


def main():
    ap = argparse.ArgumentParser(description="Little Roots 5-Classroom QR Worksheet Generator (v3 Boutique Print Studio)")
    ap.add_argument("range", nargs="?", default="1-7", help="Week range like 1-7 or single week 7")
    ap.add_argument("out", nargs="?", default=str(BASE_DIR / "worksheets"), help="Output worksheets directory")
    ap.add_argument("--mode", default="color", choices=["color", "bw"], help="Print mode: color (keepsake) or bw (toner-saving)")
    ap.add_argument("--child-id", help="Personalized 09:00 AM Batch Mode: child ID (e.g. K09)")
    ap.add_argument("--child-name", help="Personalized 09:00 AM Batch Mode: child display name")
    ap.add_argument("--avatar", help="Personalized 09:00 AM Batch Mode: avatar file in /workspace/lr-admin-portal/avatars/")
    ap.add_argument("--day", type=int, default=1, help="Day (1-5) for single sheet")
    ap.add_argument("--classroom", type=int, default=1, help="Classroom (1-5) for single sheet")
    ap.add_argument("--subject", default="LITERACY", choices=list(SUBJECTS.keys()), help="Subject for single sheet")
    ap.add_argument("--single-out", help="Output SVG path for single sheet (personalized or B&W sample)")
    args = ap.parse_args()

    if args.child_id or args.single_out:
        themes = json.loads(THEMES_PATH.read_text(encoding="utf-8"))
        w_num = int(args.range.split("-")[0])
        svg, payload = render_worksheet_svg(
            themes[w_num - 1], args.day, args.classroom, args.subject,
            child_id=args.child_id, child_name=args.child_name or args.child_id,
            avatar=args.avatar, mode=args.mode,
        )
        out_path = Path(args.single_out or (BASE_DIR / "shots" / f"single-w{w_num}-d{args.day}-c{args.classroom}-{args.mode}.svg"))
        out_path.parent.mkdir(parents=True, exist_ok=True)
        out_path.write_text(svg, encoding="utf-8")
        print(f"Generated single sheet ({args.mode}): {out_path} | QR={payload}")
        return

    parts = args.range.split("-")
    start_w = int(parts[0])
    end_w = int(parts[1]) if len(parts) > 1 else start_w
    manifest = build_weeks(range(start_w, end_w + 1), Path(args.out), mode=args.mode)
    print(f"Generated {manifest['total_sheets']} v3 worksheets ({args.mode}) across Weeks {start_w}-{end_w} -> {args.out}")


if __name__ == "__main__":
    main()
