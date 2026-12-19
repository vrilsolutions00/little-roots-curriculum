#!/usr/bin/env python3
"""Little Roots Early Learning Academy — 5-Classroom QR Paper-to-Portal Worksheet Generator (v2).

Generates US Letter (8.5x11", 816x1056px) differentiated printables across:
  - 5 Classrooms (C1 Age 2, C2 Ages 2-3, C3 Age 3, C4 Age 4 Pre-K, C5 Ages 5-6 K-Ready)
  - 5 Days per week (D1-D5)
  - 3 Subjects per day (LITERACY, MATH, DISCOVERY)
  - Real scannable QR codes: LR|W<week>|D<1-5>|C<1-5>|<SUBJECT>|MASTER (or <CHILD_ID> in batch mode)
  - Personalized 09:00 AM Batch Mode with 3D Mini avatars from /workspace/lr-admin-portal/avatars/
  - TN-ELDS developmental standards + warm 2-minute "Tonight at Home" parent prompt
"""

import argparse
import base64
import json
import math
import os
import textwrap
from pathlib import Path
import qrcode

from curriculum_data import CLASSROOMS, SUBJECTS, DAYS, TN_ELDS, WEEK_CONTENT, tonight_at_home
from svg_icons import place_icon

BASE_DIR = Path(__file__).resolve().parent
THEMES_PATH = BASE_DIR / "themes-52.json"
AVATARS_DIR = Path("/workspace/lr-admin-portal/avatars")

W, H = 816, 1056
M = 44  # safe print margin

# Warm botanical palette
C_FOREST = "#14532D"
C_INK = "#1E3527"
C_MUTED = "#5A7062"
C_LINE = "#D9E4D4"
C_SAGE_BG = "#F4F8F1"
C_PARCHMENT = "#FBF8F0"
C_PARCH_BORDER = "#E7DEC8"
C_GUIDE = "#94B39A"
C_MIDLINE = "#B4C9B8"

FONT_DISPLAY = "Fredoka, 'DejaVu Sans', sans-serif"
FONT_BODY = "Nunito, 'DejaVu Sans', sans-serif"
FONT_MONO = "'DejaVu Sans Mono', monospace"


def esc(s: str) -> str:
    return (
        str(s)
        .replace("&", "&amp;")
        .replace("<", "&lt;")
        .replace(">", "&gt;")
        .replace('"', "&quot;")
    )


def txt(x, y, s, size=15, font=FONT_BODY, weight="600", fill=C_INK, anchor="start", extra=""):
    return (
        f'<text x="{x:.1f}" y="{y:.1f}" font-family="{font}" font-size="{size}" '
        f'font-weight="{weight}" fill="{fill}" text-anchor="{anchor}"{extra}>{esc(s)}</text>'
    )


def wrap_svg_text(x, y, s, max_chars, line_h, size=13.5, font=FONT_BODY, weight="600", fill=C_INK, anchor="start", max_lines=3):
    lines = textwrap.wrap(s, width=max_chars)[:max_lines]
    out = []
    for i, line in enumerate(lines):
        out.append(txt(x, y + i * line_h, line, size=size, font=font, weight=weight, fill=fill, anchor=anchor))
    return "".join(out)


def render_qr_svg(payload: str, x: float, y: float, size: float) -> str:
    """Render a real, scannable QR code with a clean 4-module quiet zone."""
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
    quiet = 4  # full 4-module QR spec quiet zone
    total = n + quiet * 2
    cell = size / total

    rects = [f'<rect x="{x:.2f}" y="{y:.2f}" width="{size:.2f}" height="{size:.2f}" fill="#FFFFFF" rx="4"/>']
    # Build single crisp path for all dark modules
    d_parts = []
    for r, row in enumerate(matrix):
        for c, val in enumerate(row):
            if val:
                rx = x + (c + quiet) * cell
                ry = y + (r + quiet) * cell
                d_parts.append(f"M{rx:.2f},{ry:.2f}h{cell + 0.08:.2f}v{cell + 0.08:.2f}h-{cell + 0.08:.2f}z")
    rects.append(f'<path d="{"".join(d_parts)}" fill="#111814"/>')
    return "".join(rects)


def primary_writing_lines(x: float, y: float, w: float, h: float = 54) -> str:
    """Kid-usable primary handwriting guide (top skyline, dashed midline, solid baseline)."""
    mid = y + h * 0.5
    bot = y + h
    return (
        f'<line x1="{x:.1f}" y1="{y:.1f}" x2="{x + w:.1f}" y2="{y:.1f}" stroke="{C_GUIDE}" stroke-width="1.8"/>'
        f'<line x1="{x:.1f}" y1="{mid:.1f}" x2="{x + w:.1f}" y2="{mid:.1f}" stroke="{C_MIDLINE}" stroke-width="1.5" stroke-dasharray="7 6"/>'
        f'<line x1="{x:.1f}" y1="{bot:.1f}" x2="{x + w:.1f}" y2="{bot:.1f}" stroke="{C_FOREST}" stroke-width="2.2"/>'
    )


def shape_path(shape_name: str, cx: float, cy: float, r: float, fill="none", stroke=C_INK, sw=4, dash="") -> str:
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
    # Heart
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
    """Clean fallback for weeks 8-52 when not in WEEK_CONTENT."""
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
# ACTIVITY CANVAS BUILDERS (y: 228 .. 886, x: 44 .. 772, width = 728)
# =====================================================================

def body_c1_literacy(d: dict, room: dict, focus: str) -> tuple[str, str]:
    """C1 (Age 2) LITERACY: Sensory Say & Tap + 2-Choice Matching + Big Dot-Dauber Circles."""
    direction = f"Point to the big picture and say “{d['word']}!” Tap each dot-dauber circle as you say the word, then circle the matching picture."
    parts = []
    # Top hero word & giant picture card (open, airy, no heavy boxes)
    parts.append(f'<rect x="44" y="232" width="728" height="296" rx="22" fill="{room["tint"]}" stroke="{room["border"]}" stroke-width="2"/>')
    parts.append(place_icon(d["icon"], 96, 268, 220, outline=False))
    parts.append(txt(536, 355, d["word"], size=78, font=FONT_DISPLAY, weight="600", fill=C_FOREST, anchor="middle"))
    parts.append(txt(536, 398, f"Tap & say “{d['word']}!” three times", size=17, font=FONT_BODY, weight="600", fill=C_MUTED, anchor="middle"))
    # 3 big-grip dot-dauber rhythm circles
    for i in range(3):
        cx = 436 + i * 100
        parts.append(f'<circle cx="{cx}" cy="462" r="36" fill="#FFFFFF" stroke="{room["accent"]}" stroke-width="3.5" stroke-dasharray="8 6"/>')
        parts.append(txt(cx, 470, str(i + 1), size=24, font=FONT_DISPLAY, weight="600", fill=room["accent"], anchor="middle"))

    # Bottom 2-Choice Picture Matching (large, toddler-friendly targets)
    parts.append(txt(44, 578, f"2-Choice Match: Put a sticker or big crayon circle on the {d['word'].lower()}!", size=19, font=FONT_DISPLAY, weight="600", fill=C_INK))
    choices = [(d["icon"], d["word"]), (d["icon2"], "Other")] if (len(focus) % 2 == 0) else [(d["icon2"], "Other"), (d["icon"], d["word"])]
    for i, (ic_name, _lbl) in enumerate(choices):
        bx = 78 + i * 356
        parts.append(f'<rect x="{bx}" y="602" width="304" height="264" rx="26" fill="#FFFFFF" stroke="{C_LINE}" stroke-width="3"/>')
        parts.append(place_icon(ic_name, bx + 52, 634, 200, outline=False))
    return direction, "".join(parts)


def body_c1_math(d: dict, room: dict, focus: str) -> tuple[str, str]:
    """C1 (Age 2) MATH: Big Shape Dot-Daubing + 2-Choice Shape Match."""
    sh = d["shape"]
    direction = f"Dab each big dot inside the {sh} with a dot-dauber or big-grip crayon. Then find and dab the matching {sh} below!"
    parts = []
    # Top giant shape with dot-dauber circles inside
    parts.append(txt(408, 258, f"Big Shape: {sh}", size=28, font=FONT_DISPLAY, weight="600", fill=C_FOREST, anchor="middle"))
    parts.append(shape_path(sh, 408, 438, 152, fill=room["tint"], stroke=C_INK, sw=4.5))
    # 5 generous dot-dauber target circles inside the shape
    dots = [(408, 356), (326, 438), (490, 438), (408, 438), (408, 520)]
    if sh == "Triangle":
        dots = [(408, 376), (362, 456), (454, 456), (408, 496)]
    for cx, cy in dots:
        parts.append(f'<circle cx="{cx}" cy="{cy}" r="28" fill="#FFFFFF" stroke="{room["accent"]}" stroke-width="3" stroke-dasharray="6 5"/>')

    # Bottom 2-Choice Shape Match
    parts.append(f'<line x1="44" y1="618" x2="772" y2="618" stroke="{C_LINE}" stroke-width="2"/>')
    parts.append(txt(44, 654, f"Find the {sh}! Put a sticker or dab on the matching shape:", size=19, font=FONT_DISPLAY, weight="600", fill=C_INK))
    alt_shape = "Square" if sh != "Square" else "Circle"
    pair = [sh, alt_shape] if (len(d["word"]) % 2 == 0) else [alt_shape, sh]
    for i, sname in enumerate(pair):
        cx = 236 + i * 344
        parts.append(f'<rect x="{cx - 140}" y="676" width="280" height="194" rx="22" fill="#FFFFFF" stroke="{C_LINE}" stroke-width="2.5"/>')
        parts.append(shape_path(sname, cx, 773, 66, fill=room["tint"], stroke=C_INK, sw=4))
    return direction, "".join(parts)


def body_c1_discovery(d: dict, room: dict, focus: str) -> tuple[str, str]:
    """C1 (Age 2) DISCOVERY: Giant Big-Grip Coloring Illustration + 2 Sticker Spots."""
    direction = f"Color the giant {d['word'].lower()} with big-grip crayons! Then press a sticker inside each sunny sticker circle."
    parts = []
    # Giant open-contour coloring artwork
    parts.append(f'<rect x="44" y="232" width="728" height="466" rx="24" fill="#FFFFFF" stroke="{C_LINE}" stroke-width="2.5"/>')
    parts.append(place_icon(d["icon"], 208, 260, 400, outline=True))
    parts.append(txt(408, 678, focus, size=24, font=FONT_DISPLAY, weight="600", fill=C_MUTED, anchor="middle"))

    # Bottom 2 big sticker/stamp spots
    parts.append(txt(44, 738, "Sticker & Stamp Spots:", size=18, font=FONT_DISPLAY, weight="600", fill=C_INK))
    for i, label in enumerate([f"Sticker 1 · {d['word']}", "Sticker 2 · My Favorite Color"]):
        bx = 44 + i * 376
        parts.append(f'<rect x="{bx}" y="754" width="352" height="118" rx="20" fill="{room["tint"]}" stroke="{room["border"]}" stroke-width="2"/>')
        parts.append(f'<circle cx="{bx + 68}" cy="813" r="40" fill="#FFFFFF" stroke="{room["accent"]}" stroke-width="3" stroke-dasharray="7 5"/>')
        parts.append(txt(bx + 128, 808, label, size=17, font=FONT_DISPLAY, weight="600", fill=C_INK))
        parts.append(txt(bx + 128, 832, "Press sticker or dab here", size=13, font=FONT_BODY, weight="600", fill=C_MUTED))
    return direction, "".join(parts)


def body_c2_literacy(d: dict, room: dict, focus: str) -> tuple[str, str]:
    """C2 (Ages 2-3) LITERACY: Pre-Writing Lines & Curves + Picture-to-Word Matching."""
    direction = "Trace each dashed pre-writing path from left to right with a crayon. Then draw a line to match each picture to its word."
    parts = []
    # 3 wide pre-writing paths (straight, wavy, gentle hills)
    paths = [
        ("Straight path", "M162 296 L630 296"),
        ("Wavy path", "M162 406 Q240 356 318 406 T474 406 T630 406"),
        ("Bouncy hills", "M162 522 Q220 458 278 522 Q336 458 394 522 Q452 458 510 522 Q568 458 630 522"),
    ]
    for idx, (label, p_d) in enumerate(paths):
        yc = 296 + idx * 110
        parts.append(f'<rect x="44" y="{yc - 48}" width="728" height="96" rx="18" fill="{C_SAGE_BG}" stroke="{C_LINE}" stroke-width="1.8"/>')
        parts.append(place_icon(d["icon"], 64, yc - 36, 72))
        parts.append(f'<path d="{p_d}" fill="none" stroke="{room["accent"]}" stroke-width="5.5" stroke-dasharray="14 11" stroke-linecap="round"/>')
        parts.append(f'<circle cx="162" cy="{yc}" r="8" fill="{C_FOREST}"/>')
        parts.append(place_icon(d["icon2"], 668, yc - 36, 72))

    # Bottom 2-pair Picture-to-Word matching
    parts.append(txt(44, 624, "Picture-to-Word Match: Draw a line from each picture to its word!", size=18, font=FONT_DISPLAY, weight="600", fill=C_INK))
    w2 = d["icon2"].replace("_", " ").title()
    left_items = [(d["icon"], d["word"]), (d["icon2"], w2)]
    right_words = [w2, d["word"]]
    for i in range(2):
        ry = 650 + i * 114
        parts.append(f'<rect x="64" y="{ry}" width="170" height="96" rx="18" fill="#FFFFFF" stroke="{C_LINE}" stroke-width="2.2"/>')
        parts.append(place_icon(left_items[i][0], 112, ry + 10, 76))
        parts.append(f'<circle cx="256" cy="{ry + 48}" r="9" fill="{room["accent"]}"/>')
        parts.append(f'<circle cx="516" cy="{ry + 48}" r="9" fill="{room["accent"]}"/>')
        parts.append(f'<rect x="538" y="{ry}" width="214" height="96" rx="18" fill="{room["tint"]}" stroke="{room["border"]}" stroke-width="2.2"/>')
        parts.append(txt(645, ry + 60, right_words[i], size=30, font=FONT_DISPLAY, weight="600", fill=C_FOREST, anchor="middle"))
    return direction, "".join(parts)


def body_c2_math(d: dict, room: dict, focus: str) -> tuple[str, str]:
    """C2 (Ages 2-3) MATH: Counting 1-3 + Big Shape Tracing."""
    n = (len(d["word"]) % 3) + 1  # 1, 2, or 3
    sh = d["shape"]
    direction = f"Touch and count each {d['word'].lower()} aloud (1–{n}). Trace the giant number {n}, then trace the big {sh} below!"
    parts = []
    # Top counting card (1-3)
    parts.append(f'<rect x="44" y="232" width="728" height="270" rx="22" fill="{room["tint"]}" stroke="{room["border"]}" stroke-width="2"/>')
    spacing = 152
    start_x = 120 if n == 3 else (175 if n == 2 else 230)
    for i in range(n):
        parts.append(place_icon(d["icon"], start_x + i * spacing, 294, 134))
        parts.append(f'<circle cx="{start_x + i * spacing + 67}" cy="456" r="18" fill="#FFFFFF" stroke="{room["accent"]}" stroke-width="2.5"/>')
        parts.append(txt(start_x + i * spacing + 67, 463, str(i + 1), size=19, font=FONT_DISPLAY, weight="600", fill=C_FOREST, anchor="middle"))
    # Large traceable numeral on right
    parts.append(f'<rect x="576" y="256" width="170" height="222" rx="18" fill="#FFFFFF" stroke="{C_LINE}" stroke-width="2.2"/>')
    parts.append(txt(661, 424, str(n), size=166, font=FONT_DISPLAY, weight="600", fill="none", anchor="middle", extra=f' stroke="{C_FOREST}" stroke-width="4" stroke-dasharray="10 8"'))
    parts.append(txt(661, 462, f"Trace {n}", size=16, font=FONT_BODY, weight="700", fill=C_MUTED, anchor="middle"))

    # Bottom Big Shape Tracing
    parts.append(txt(44, 548, f"Big Shape Trace: Start at the green dot and trace the {sh}!", size=19, font=FONT_DISPLAY, weight="600", fill=C_INK))
    parts.append(f'<rect x="44" y="566" width="728" height="308" rx="22" fill="#FFFFFF" stroke="{C_LINE}" stroke-width="2.2"/>')
    parts.append(shape_path(sh, 408, 720, 122, fill="none", stroke=room["accent"], sw=6, dash="14 10"))
    parts.append(f'<circle cx="408" cy="598" r="10" fill="{C_FOREST}"/>')
    parts.append(txt(408, 730, sh, size=28, font=FONT_DISPLAY, weight="600", fill=C_MUTED, anchor="middle"))
    return direction, "".join(parts)


def body_c2_discovery(d: dict, room: dict, focus: str) -> tuple[str, str]:
    """C2 (Ages 2-3) DISCOVERY: Big vs. Little Comparison + Guided Nature Drawing."""
    direction = "Circle the BIG picture in each row and color the LITTLE one. Then draw your own picture in the sunny frame below!"
    parts = []
    # Two comparison rows
    rows = [(d["icon"], True), (d["icon2"], False)]
    for r_idx, (ic_name, big_left) in enumerate(rows):
        ry = 236 + r_idx * 170
        parts.append(f'<rect x="44" y="{ry}" width="728" height="152" rx="20" fill="{C_SAGE_BG}" stroke="{C_LINE}" stroke-width="1.8"/>')
        sz_l, sz_r = (132, 68) if big_left else (68, 132)
        yl = ry + (152 - sz_l) / 2
        yr = ry + (152 - sz_r) / 2
        parts.append(place_icon(ic_name, 160 - sz_l / 2 + 60, yl, sz_l, outline=True))
        parts.append(place_icon(ic_name, 560 - sz_r / 2, yr, sz_r, outline=True))
        parts.append(txt(408, ry + 84, "vs.", size=22, font=FONT_DISPLAY, weight="600", fill=C_MUTED, anchor="middle"))

    # Guided observation drawing box
    parts.append(txt(44, 608, f"My {focus} Picture: Draw and color what you see!", size=19, font=FONT_DISPLAY, weight="600", fill=C_INK))
    parts.append(f'<rect x="44" y="624" width="728" height="250" rx="22" fill="#FFFFFF" stroke="{room["border"]}" stroke-width="2.5" stroke-dasharray="10 8"/>')
    parts.append(place_icon(d["icon3"], 684, 642, 68))
    return direction, "".join(parts)


def body_c3_literacy(d: dict, room: dict, focus: str) -> tuple[str, str]:
    """C3 (Age 3) LITERACY: Letter-Sound Awareness + Uppercase Tracing."""
    L = d["letter"].upper()
    direction = f"Say the sound /{L.lower()}/ as in {d['word']}. Trace uppercase {L} on the lines, then circle the pictures that start with /{L.lower()}/!"
    parts = []
    # Top hero letter + picture anchor
    parts.append(f'<rect x="44" y="232" width="728" height="196" rx="20" fill="{room["tint"]}" stroke="{room["border"]}" stroke-width="2"/>')
    parts.append(txt(154, 384, L, size=144, font=FONT_DISPLAY, weight="600", fill="none", anchor="middle", extra=f' stroke="{C_FOREST}" stroke-width="4" stroke-dasharray="9 7"'))
    parts.append(f'<circle cx="154" cy="272" r="8" fill="{room["accent"]}"/>')
    parts.append(place_icon(d["icon"], 284, 258, 140))
    parts.append(txt(456, 326, f"{L} is for {d['word']}", size=34, font=FONT_DISPLAY, weight="600", fill=C_FOREST))
    parts.append(txt(456, 366, f"Say the sound: /{L.lower()}/ · /{L.lower()}/ · {d['word']}!", size=18, font=FONT_BODY, weight="700", fill=C_MUTED))

    # 2 Primary-ruled uppercase tracing rows
    parts.append(txt(44, 462, f"Trace Uppercase {L}:", size=18, font=FONT_DISPLAY, weight="600", fill=C_INK))
    for row in range(2):
        ry = 482 + row * 96
        parts.append(primary_writing_lines(44, ry, 728, 66))
        for col in range(6):
            cx = 104 + col * 120
            col_fill = C_FOREST if (row == 0 and col == 0) else "none"
            col_stroke = C_FOREST if (row == 0 and col == 0) else C_GUIDE
            dash = "" if (row == 0 and col == 0) else ' stroke-dasharray="5 5"'
            parts.append(txt(cx, ry + 58, L, size=62, font=FONT_DISPLAY, weight="600", fill=col_fill, anchor="middle", extra=f' stroke="{col_stroke}" stroke-width="2.2"{dash}'))

    # Bottom Beginning Sound Circle Strip
    parts.append(txt(44, 694, f"Letter-Sound Hunt: Circle the pictures that start with /{L.lower()}/!", size=18, font=FONT_DISPLAY, weight="600", fill=C_INK))
    cards = [
        (d["icon"], d["word"]),
        (d["icon2"], d["icon2"].replace("_", " ").title()),
        (d["icon"], d["word"]),
        (d["icon3"], d["icon3"].replace("_", " ").title()),
    ]
    for i, (ic_name, lbl) in enumerate(cards):
        bx = 44 + i * 186
        parts.append(f'<rect x="{bx}" y="712" width="170" height="160" rx="18" fill="#FFFFFF" stroke="{C_LINE}" stroke-width="2.2"/>')
        parts.append(place_icon(ic_name, bx + 37, 728, 96))
        parts.append(txt(bx + 85, 852, lbl, size=17, font=FONT_DISPLAY, weight="600", fill=C_INK, anchor="middle"))
    return direction, "".join(parts)


def body_c3_math(d: dict, room: dict, focus: str) -> tuple[str, str]:
    """C3 (Age 3) MATH: Counting 1-5 + AB Patterns."""
    direction = "Count each row of pictures (1–5) and circle the matching number. Then finish the AB pattern at the bottom!"
    parts = []
    # 3 counting rows (counts 1..5)
    seed_val = len(d["word"]) + ord(d["letter"])
    counts = [(seed_val % 5) + 1, ((seed_val + 2) % 5) + 1, ((seed_val + 3) % 5) + 1]
    row_icons = [d["icon"], d["icon2"], d["icon3"]]
    for r, n in enumerate(counts):
        ry = 234 + r * 144
        parts.append(f'<rect x="44" y="{ry}" width="728" height="128" rx="18" fill="{C_SAGE_BG}" stroke="{C_LINE}" stroke-width="1.8"/>')
        for i in range(n):
            parts.append(place_icon(row_icons[r], 62 + i * 82, ry + 26, 76))
        # 3 number choices to circle
        opts = sorted({max(1, n - 1), n, min(5, n + 1)})
        while len(opts) < 3:
            for cand in [1, 2, 3, 4, 5]:
                if cand not in opts:
                    opts.append(cand)
                    break
        opts.sort()
        for k, val in enumerate(opts):
            cx = 548 + k * 76
            parts.append(f'<circle cx="{cx}" cy="{ry + 64}" r="29" fill="#FFFFFF" stroke="{room["accent"]}" stroke-width="2.5"/>')
            parts.append(txt(cx, ry + 75, str(val), size=30, font=FONT_DISPLAY, weight="600", fill=C_FOREST, anchor="middle"))

    # Bottom AB Pattern Strip
    parts.append(txt(44, 694, "Finish the AB Pattern: Draw or color what comes next!", size=19, font=FONT_DISPLAY, weight="600", fill=C_INK))
    parts.append(f'<rect x="44" y="714" width="728" height="156" rx="20" fill="#FFFFFF" stroke="{room["border"]}" stroke-width="2.4"/>')
    seq = [d["icon"], d["icon2"], d["icon"], d["icon2"], d["icon"], None]
    for i, item in enumerate(seq):
        bx = 64 + i * 116
        if item:
            parts.append(place_icon(item, bx + 8, 742, 92))
            parts.append(txt(bx + 54, 854, "A" if i % 2 == 0 else "B", size=14, font=FONT_BODY, weight="700", fill=C_MUTED, anchor="middle"))
        else:
            parts.append(f'<rect x="{bx + 4}" y="738" width="104" height="104" rx="16" fill="{room["tint"]}" stroke="{room["accent"]}" stroke-width="3" stroke-dasharray="8 6"/>')
            parts.append(txt(bx + 56, 804, "?", size=42, font=FONT_DISPLAY, weight="600", fill=room["accent"], anchor="middle"))
    return direction, "".join(parts)


def body_c3_discovery(d: dict, room: dict, focus: str) -> tuple[str, str]:
    """C3 (Age 3) DISCOVERY: 2-Group Sorting Mat + Nature Observation Sketch."""
    direction = f"Draw a line to sort each picture into the right basket ({d['sort_a']} or {d['sort_b']}). Then sketch one thing you noticed today!"
    parts = []
    # Top 4 items to sort
    items = [d["icon"], d["icon2"], d["icon"], d["icon2"]]
    for i, ic_name in enumerate(items):
        bx = 62 + i * 178
        parts.append(f'<rect x="{bx}" y="236" width="156" height="132" rx="18" fill="#FFFFFF" stroke="{C_LINE}" stroke-width="2.2"/>')
        parts.append(place_icon(ic_name, bx + 32, 250, 92))
        parts.append(f'<circle cx="{bx + 78}" cy="368" r="8" fill="{room["accent"]}"/>')

    # Two sorting baskets
    baskets = [(d["sort_a"], d["icon"]), (d["sort_b"], d["icon2"])]
    for i, (blbl, bic) in enumerate(baskets):
        bx = 64 + i * 356
        parts.append(f'<rect x="{bx}" y="446" width="332" height="136" rx="22" fill="{room["tint"]}" stroke="{room["accent"]}" stroke-width="2.5"/>')
        parts.append(f'<circle cx="{bx + 166}" cy="446" r="9" fill="{C_FOREST}"/>')
        parts.append(place_icon(bic, bx + 24, 474, 78))
        parts.append(txt(bx + 118, 514, blbl, size=24, font=FONT_DISPLAY, weight="600", fill=C_FOREST))
        parts.append(txt(bx + 118, 540, "Draw lines here", size=14, font=FONT_BODY, weight="600", fill=C_MUTED))

    # Bottom Nature Observation Sketch
    parts.append(txt(44, 622, f"Nature Explorer Sketch: Draw {focus.lower()}!", size=18, font=FONT_DISPLAY, weight="600", fill=C_INK))
    parts.append(f'<rect x="44" y="638" width="728" height="236" rx="20" fill="#FFFFFF" stroke="{C_LINE}" stroke-width="2.4" stroke-dasharray="9 7"/>')
    return direction, "".join(parts)


def body_c4_literacy(d: dict, room: dict, focus: str) -> tuple[str, str]:
    """C4 (Age 4 / Pre-K) LITERACY: Upper & Lowercase Formation + Beginning Sounds."""
    U = d["letter"].upper()
    lo = d["letter"].lower()
    direction = f"Trace and write uppercase {U} and lowercase {lo}, then trace “{d['word']}.” At the bottom, circle the beginning letter for each picture!"
    parts = []
    # Top formation card
    parts.append(f'<rect x="44" y="230" width="728" height="122" rx="18" fill="{room["tint"]}" stroke="{room["border"]}" stroke-width="2"/>')
    parts.append(place_icon(d["icon"], 68, 248, 86))
    parts.append(txt(184, 308, f"{U} {lo}", size=68, font=FONT_DISPLAY, weight="600", fill=C_FOREST))
    parts.append(txt(332, 286, f"Target Word: {d['word']}", size=24, font=FONT_DISPLAY, weight="600", fill=C_INK))
    parts.append(txt(332, 318, f"Beginning sound: /{lo}/ — listen closely as you say it!", size=15.5, font=FONT_BODY, weight="600", fill=C_MUTED))

    # Row 1: Uppercase & Lowercase pairs on primary lines
    parts.append(txt(44, 384, f"1. Trace & Write {U} {lo}:", size=17, font=FONT_DISPLAY, weight="600", fill=C_INK))
    parts.append(primary_writing_lines(44, 400, 728, 62))
    for i in range(4):
        cx = 100 + i * 168
        is_solid = i == 0
        fl = C_FOREST if is_solid else "none"
        st = C_FOREST if is_solid else C_GUIDE
        da = "" if is_solid else ' stroke-dasharray="4 4"'
        parts.append(txt(cx, 456, f"{U} {lo}", size=52, font=FONT_DISPLAY, weight="600", fill=fl, anchor="middle", extra=f' stroke="{st}" stroke-width="1.8"{da}'))

    # Row 2: Word trace + independent write
    parts.append(txt(44, 498, f"2. Trace “{d['word']}” and write it on your own:", size=17, font=FONT_DISPLAY, weight="600", fill=C_INK))
    parts.append(primary_writing_lines(44, 514, 728, 62))
    parts.append(txt(72, 570, d["word"], size=48, font=FONT_DISPLAY, weight="600", fill="none", extra=f' letter-spacing="3" stroke="{C_GUIDE}" stroke-width="1.8" stroke-dasharray="4 4"'))
    parts.append(txt(356, 570, d["word"], size=48, font=FONT_DISPLAY, weight="600", fill="none", extra=f' letter-spacing="3" stroke="{C_MIDLINE}" stroke-width="1.6" stroke-dasharray="4 5"'))

    # Bottom 4-item Beginning Sound cards
    parts.append(txt(44, 622, "3. Circle the Beginning Sound for Each Picture:", size=18, font=FONT_DISPLAY, weight="600", fill=C_INK))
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
        parts.append(f'<rect x="{bx}" y="642" width="170" height="232" rx="18" fill="#FFFFFF" stroke="{C_LINE}" stroke-width="2.2"/>')
        parts.append(place_icon(ic_name, bx + 37, 658, 96))
        parts.append(txt(bx + 85, 782, "_" + wlbl[1:], size=20, font=FONT_DISPLAY, weight="600", fill=C_MUTED, anchor="middle"))
        ans = wlbl[0].lower()
        pool = [ans]
        for ch in ["m", "s", "b", "r", "p", "t", "c", "l"]:
            if ch != ans and len(pool) < 3:
                pool.append(ch)
        pool.sort()
        for k, ch in enumerate(pool):
            cx = bx + 35 + k * 50
            parts.append(f'<circle cx="{cx}" cy="832" r="20" fill="{room["tint"]}" stroke="{room["border"]}" stroke-width="2"/>')
            parts.append(txt(cx, 840, ch, size=22, font=FONT_DISPLAY, weight="600", fill=C_FOREST, anchor="middle"))
    return direction, "".join(parts)


def body_c4_math(d: dict, room: dict, focus: str) -> tuple[str, str]:
    """C4 (Age 4 / Pre-K) MATH: Ten-Frames 1-10 + Non-Standard Measurement."""
    n1 = ((len(d["word"]) + ord(d["letter"])) % 6) + 4  # 4..9
    n2 = ((len(d["word"]) * 2 + 3) % 6) + 5            # 5..10
    direction = f"Count the dots in Ten-Frame 1 and write the number. Color {n2} boxes in Ten-Frame 2. Then measure the {d['word'].lower()} using cubes!"
    parts = []

    def ten_frame(x, y, filled_count, fill_color):
        out = []
        cw, ch = 64, 64
        for idx in range(10):
            r = idx // 5
            c = idx % 5
            rx = x + c * cw
            ry = y + r * ch
            out.append(f'<rect x="{rx}" y="{ry}" width="{cw}" height="{ch}" fill="#FFFFFF" stroke="{C_FOREST}" stroke-width="2.4"/>')
            if idx < filled_count:
                out.append(f'<circle cx="{rx + cw/2}" cy="{ry + ch/2}" r="20" fill="{fill_color}" stroke="{C_INK}" stroke-width="2"/>')
        return "".join(out)

    # Ten-Frame 1: Count & Write
    parts.append(f'<rect x="44" y="232" width="728" height="190" rx="20" fill="{C_SAGE_BG}" stroke="{C_LINE}" stroke-width="2"/>')
    parts.append(txt(68, 264, "1. Count the Ten-Frame and write how many:", size=17, font=FONT_DISPLAY, weight="600", fill=C_INK))
    parts.append(ten_frame(68, 278, n1, room["accent"]))
    parts.append(txt(520, 318, "How many?", size=16, font=FONT_BODY, weight="700", fill=C_MUTED, anchor="middle"))
    parts.append(f'<rect x="462" y="330" width="116" height="76" rx="14" fill="#FFFFFF" stroke="{room["accent"]}" stroke-width="2.8"/>')
    parts.append(place_icon(d["icon"], 636, 286, 102))

    # Ten-Frame 2: Color to Show N2
    parts.append(f'<rect x="44" y="440" width="728" height="190" rx="20" fill="{room["tint"]}" stroke="{room["border"]}" stroke-width="2"/>')
    parts.append(txt(68, 472, f"2. Color {n2} boxes to show the number {n2}:", size=17, font=FONT_DISPLAY, weight="600", fill=C_INK))
    parts.append(ten_frame(68, 486, 0, room["accent"]))
    parts.append(f'<circle cx="520" cy="550" r="46" fill="#FFFFFF" stroke="{room["accent"]}" stroke-width="3"/>')
    parts.append(txt(520, 568, str(n2), size=50, font=FONT_DISPLAY, weight="600", fill=C_FOREST, anchor="middle"))
    parts.append(place_icon(d["icon2"], 636, 494, 102))

    # Bottom Measurement Strip
    parts.append(txt(44, 672, f"3. Measure It! How many cubes long is the {d['word'].lower()}?", size=18, font=FONT_DISPLAY, weight="600", fill=C_INK))
    parts.append(f'<rect x="44" y="690" width="728" height="184" rx="20" fill="#FFFFFF" stroke="{C_LINE}" stroke-width="2.2"/>')
    cubes = (len(d["word"]) % 3) + 4  # 4..6 cubes long
    parts.append(place_icon(d["icon"], 66, 712, 92))
    # Measurement bar
    bar_w = cubes * 54
    parts.append(f'<line x1="184" y1="734" x2="{184 + bar_w}" y2="734" stroke="{room["accent"]}" stroke-width="8" stroke-linecap="round"/>')
    parts.append(f'<line x1="184" y1="720" x2="184" y2="748" stroke="{C_INK}" stroke-width="3"/>')
    parts.append(f'<line x1="{184 + bar_w}" y1="720" x2="{184 + bar_w}" y2="748" stroke="{C_INK}" stroke-width="3"/>')
    # Cube ruler underneath
    for c in range(7):
        rx = 184 + c * 54
        parts.append(f'<rect x="{rx}" y="762" width="54" height="44" fill="{C_SAGE_BG if c < cubes else "#FFFFFF"}" stroke="{C_FOREST}" stroke-width="2"/>')
        parts.append(txt(rx + 27, 790, str(c + 1), size=16, font=FONT_BODY, weight="700", fill=C_MUTED, anchor="middle"))
    parts.append(txt(640, 756, "About", size=16, font=FONT_BODY, weight="700", fill=C_MUTED, anchor="middle"))
    parts.append(f'<rect x="596" y="768" width="88" height="58" rx="12" fill="{room["tint"]}" stroke="{room["accent"]}" stroke-width="2.5"/>')
    parts.append(txt(640, 848, "cubes long", size=15, font=FONT_BODY, weight="700", fill=C_INK, anchor="middle"))
    return direction, "".join(parts)


def body_c4_discovery(d: dict, room: dict, focus: str) -> tuple[str, str]:
    """C4 (Age 4 / Pre-K) DISCOVERY: First · Next · Then Story Retell."""
    direction = f"Draw what happens First, Next, and Then for “{focus}.” Dictate or trace one key word under each box!"
    parts = []
    steps = [("1. First", d["retell"][0], d["icon"]), ("2. Next", d["retell"][1], d["icon2"]), ("3. Then", d["retell"][2], d["icon3"])]
    for i, (badge, caption, ic_name) in enumerate(steps):
        bx = 44 + i * 248
        parts.append(f'<rect x="{bx}" y="236" width="232" height="516" rx="20" fill="#FFFFFF" stroke="{room["border"]}" stroke-width="2.4"/>')
        parts.append(f'<rect x="{bx + 14}" y="250" width="204" height="38" rx="12" fill="{room["tint"]}"/>')
        parts.append(txt(bx + 116, 275, badge, size=19, font=FONT_DISPLAY, weight="600", fill=room["accent"], anchor="middle"))
        # Subtle corner clue icon
        parts.append(place_icon(ic_name, bx + 168, 300, 48))
        # Large drawing space
        parts.append(f'<rect x="{bx + 14}" y="302" width="204" height="270" rx="14" fill="none" stroke="{C_LINE}" stroke-width="1.8" stroke-dasharray="6 5"/>')
        # Guided caption
        parts.append(wrap_svg_text(bx + 116, 600, caption, max_chars=22, line_h=20, size=14.5, font=FONT_BODY, weight="700", fill=C_INK, anchor="middle", max_lines=2))
        # Primary dictation line
        parts.append(primary_writing_lines(bx + 16, 668, 200, 52))
        if i < 2:
            ax = bx + 234
            parts.append(f'<path d="M{ax} 440 L{ax + 12} 440" stroke="{room["accent"]}" stroke-width="3.5" stroke-linecap="round"/>')

    # Bottom reflection prompt
    parts.append(f'<rect x="44" y="776" width="728" height="96" rx="18" fill="{C_SAGE_BG}" stroke="{C_LINE}" stroke-width="1.8"/>')
    parts.append(txt(68, 808, "My favorite part of this story:", size=16, font=FONT_DISPLAY, weight="600", fill=C_FOREST))
    parts.append(primary_writing_lines(68, 822, 680, 36))
    return direction, "".join(parts)


def body_c5_literacy(d: dict, room: dict, focus: str) -> tuple[str, str]:
    """C5 (Ages 5-6 / Kindergarten) LITERACY: CVC Blending + Mini-Passage Comprehension + Sentence Writing."""
    direction = "Tap each sound dot to blend the 3 CVC words. Read the mini-passage, answer both questions, and write one complete sentence!"
    parts = []
    # 1. CVC Blending Cards with sound dots
    parts.append(txt(44, 250, "1. Tap & Blend CVC Words:", size=17, font=FONT_DISPLAY, weight="600", fill=C_INK))
    for i, cvc in enumerate(d["cvc"][:3]):
        bx = 44 + i * 248
        parts.append(f'<rect x="{bx}" y="264" width="232" height="106" rx="18" fill="{room["tint"]}" stroke="{room["border"]}" stroke-width="2"/>')
        for k, ch in enumerate(cvc[:3]):
            cx = bx + 54 + k * 62
            parts.append(txt(cx, 322, ch, size=40, font=FONT_DISPLAY, weight="600", fill=C_FOREST, anchor="middle"))
            parts.append(f'<circle cx="{cx}" cy="348" r="7" fill="{room["accent"]}"/>')

    # 2. Mini-Passage Comprehension
    parts.append(txt(44, 404, "2. Read the Mini-Passage & Answer:", size=17, font=FONT_DISPLAY, weight="600", fill=C_INK))
    parts.append(f'<rect x="44" y="418" width="728" height="252" rx="20" fill="#FFFFFF" stroke="{C_LINE}" stroke-width="2.4"/>')
    parts.append(place_icon(d["icon"], 64, 444, 88))
    parts.append(wrap_svg_text(174, 466, d["passage"], max_chars=52, line_h=28, size=18.5, font=FONT_BODY, weight="700", fill=C_INK, max_lines=3))
    parts.append(f'<line x1="68" y1="546" x2="748" y2="546" stroke="{C_LINE}" stroke-width="1.6"/>')
    parts.append(txt(68, 576, f"A. {d['q1']}", size=15.5, font=FONT_DISPLAY, weight="600", fill=C_FOREST))
    parts.append(f'<line x1="68" y1="604" x2="748" y2="604" stroke="{C_GUIDE}" stroke-width="1.8"/>')
    parts.append(txt(68, 632, f"B. {d['q2']}", size=15.5, font=FONT_DISPLAY, weight="600", fill=C_FOREST))
    parts.append(f'<line x1="68" y1="658" x2="748" y2="658" stroke="{C_GUIDE}" stroke-width="1.8"/>')

    # 3. Sentence Writing
    parts.append(txt(44, 706, f"3. Write one sentence about {focus.lower()} (start with a capital, end with a period):", size=16.5, font=FONT_DISPLAY, weight="600", fill=C_INK))
    parts.append(primary_writing_lines(44, 726, 728, 56))
    parts.append(primary_writing_lines(44, 804, 728, 56))
    return direction, "".join(parts)


def body_c5_math(d: dict, room: dict, focus: str) -> tuple[str, str]:
    """C5 (Ages 5-6 / Kindergarten) MATH: Number Line 0-10 + Addition/Subtraction within 10 + Word Problem."""
    direction = "Use the 0–10 number line to solve each addition and subtraction problem. Then draw and solve the story problem below!"
    parts = []
    # Number Line 0..10 helper bar
    parts.append(f'<rect x="44" y="230" width="728" height="72" rx="16" fill="{C_SAGE_BG}" stroke="{C_LINE}" stroke-width="1.8"/>')
    parts.append(f'<line x1="78" y1="264" x2="738" y2="264" stroke="{C_FOREST}" stroke-width="3" stroke-linecap="round"/>')
    for num in range(11):
        nx = 78 + num * 66
        parts.append(f'<line x1="{nx}" y1="254" x2="{nx}" y2="274" stroke="{C_FOREST}" stroke-width="2.5"/>')
        parts.append(txt(nx, 293, str(num), size=15, font=FONT_DISPLAY, weight="600", fill=C_INK, anchor="middle"))

    # 4 Visual Equation Cards (2 Addition, 2 Subtraction within 10)
    base = (len(d["word"]) % 3) + 2  # 2..4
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
        by = 320 + row * 168
        parts.append(f'<rect x="{bx}" y="{by}" width="356" height="152" rx="18" fill="#FFFFFF" stroke="{room["border"]}" stroke-width="2.2"/>')
        # Small visual icon counters at top of card
        show_n = min(a, 6)
        for k in range(show_n):
            parts.append(place_icon(ic_name, bx + 20 + k * 40, by + 16, 36))
        if op == "+":
            for k in range(min(b, 3)):
                parts.append(place_icon(ic_name, bx + 20 + (show_n + k) * 40, by + 16, 36, outline=True))
        # Equation row
        parts.append(txt(bx + 128, by + 120, f"{a}  {op}  {b}  =", size=36, font=FONT_DISPLAY, weight="600", fill=C_FOREST, anchor="middle"))
        parts.append(f'<rect x="{bx + 240}" y="{by + 74}" width="88" height="62" rx="14" fill="{room["tint"]}" stroke="{room["accent"]}" stroke-width="2.5"/>')

    # Bottom Word Problem
    parts.append(f'<rect x="44" y="668" width="728" height="206" rx="20" fill="{room["tint"]}" stroke="{room["border"]}" stroke-width="2.2"/>')
    p_a, p_b = base + 1, 3
    w_pl = d["word"].lower() + "s"
    parts.append(txt(68, 700, f"Story Problem: You see {p_a} {w_pl} in the morning and {p_b} more after lunch.", size=17, font=FONT_DISPLAY, weight="600", fill=C_FOREST))
    parts.append(txt(68, 726, f"How many {w_pl} did you see in all? Draw a quick picture and write the equation:", size=15, font=FONT_BODY, weight="600", fill=C_MUTED))
    parts.append(f'<rect x="68" y="742" width="380" height="114" rx="14" fill="#FFFFFF" stroke="{C_LINE}" stroke-width="2" stroke-dasharray="6 5"/>')
    parts.append(txt(482, 796, "___  +  ___  =  ___", size=28, font=FONT_DISPLAY, weight="600", fill=C_INK))
    parts.append(txt(596, 838, f"{w_pl} in all", size=15, font=FONT_BODY, weight="700", fill=C_MUTED, anchor="middle"))
    return direction, "".join(parts)


def body_c5_discovery(d: dict, room: dict, focus: str) -> tuple[str, str]:
    """C5 (Ages 5-6 / Kindergarten) DISCOVERY: Label the Science Diagram + Discovery Journal."""
    direction = "Use the Word Bank to label 3 parts of the diagram. Then draw and write 2 sentences in your Discovery Journal!"
    parts = []
    # 1. Science Diagram + Word Bank
    parts.append(f'<rect x="44" y="232" width="728" height="278" rx="20" fill="#FFFFFF" stroke="{C_LINE}" stroke-width="2.2"/>')
    parts.append(f'<rect x="64" y="248" width="688" height="44" rx="12" fill="{room["tint"]}"/>')
    wb = "   ·   ".join(d["labels"])
    parts.append(txt(408, 276, f"Word Bank:    {wb}", size=17, font=FONT_DISPLAY, weight="600", fill=C_FOREST, anchor="middle"))
    parts.append(place_icon(d["icon"], 120, 308, 186))
    # 3 Callout lines + blank label lines
    ys = [334, 404, 474]
    for idx, ly in enumerate(ys):
        parts.append(f'<line x1="316" y1="{ly}" x2="412" y2="{ly}" stroke="{room["accent"]}" stroke-width="2.5" stroke-dasharray="5 4"/>')
        parts.append(f'<circle cx="316" cy="{ly}" r="5.5" fill="{room["accent"]}"/>')
        parts.append(f'<line x1="422" y1="{ly + 8}" x2="720" y2="{ly + 8}" stroke="{C_FOREST}" stroke-width="2.2"/>')
        parts.append(txt(422, ly - 4, f"Label {idx + 1}:", size=12, font=FONT_BODY, weight="700", fill=C_MUTED))

    # 2. Discovery Journal (Draw + 3 primary lines with sentence starter)
    parts.append(txt(44, 548, f"My Discovery Journal · {focus}", size=19, font=FONT_DISPLAY, weight="600", fill=C_INK))
    parts.append(f'<rect x="44" y="564" width="260" height="310" rx="18" fill="{C_SAGE_BG}" stroke="{room["border"]}" stroke-width="2"/>')
    parts.append(txt(174, 590, "Sketch what you observed:", size=13.5, font=FONT_BODY, weight="700", fill=C_MUTED, anchor="middle"))
    parts.append(f'<rect x="60" y="604" width="228" height="252" rx="12" fill="#FFFFFF" stroke="{C_LINE}" stroke-width="1.8"/>')

    # Writing lines on right
    parts.append(txt(328, 605, "I observed that", size=20, font=FONT_DISPLAY, weight="600", fill=C_FOREST))
    parts.append(primary_writing_lines(486, 566, 286, 44))
    parts.append(primary_writing_lines(328, 636, 444, 50))
    parts.append(primary_writing_lines(328, 712, 444, 50))
    parts.append(primary_writing_lines(328, 788, 444, 50))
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
) -> tuple[str, str]:
    """Build a complete US Letter 8.5x11" SVG worksheet and return (svg_markup, qr_payload)."""
    w_num = week_obj["week"]
    d_idx = day_num - 1
    focus = week_obj["focus"][d_idx]
    day_name = DAYS[d_idx]
    room = CLASSROOMS[classroom_id]
    subj_meta = SUBJECTS[subject]
    day_data = get_day_data(week_obj, d_idx)

    # QR Payload per Little Roots Paper-to-Portal Standard
    suffix = child_id.strip().upper() if child_id else "MASTER"
    qr_payload = f"LR|W{w_num}|D{day_num}|C{classroom_id}|{subject}|{suffix}"

    # Activity body + direction
    direction, body_svg = BODY_DISPATCH[(classroom_id, subject)](day_data, room, focus)

    # TN-ELDS standard + Tonight at Home prompt
    std_code, std_desc = TN_ELDS[classroom_id][subject]
    home_prompt = tonight_at_home(week_obj["theme"], focus, day_data["word"], classroom_id, subject)

    # Optional Personalized 09:00 AM Batch Avatar
    av_uri = avatar_data_uri(avatar) if child_id else None
    defs_svg = ""
    if av_uri:
        defs_svg = (
            '<defs><clipPath id="avatarClip"><circle cx="578" cy="134" r="24"/></clipPath></defs>'
        )

    # Header block (y: 32 .. 166)
    header_parts = [
        f'<rect x="44" y="32" width="596" height="134" rx="20" fill="{C_SAGE_BG}" stroke="{C_LINE}" stroke-width="1.8"/>',
        # Little Roots emblem
        f'<circle cx="76" cy="64" r="18" fill="{C_FOREST}"/>',
        place_icon("sprout", 62, 50, 28, outline=False),
        txt(104, 62, "LITTLE ROOTS EARLY LEARNING ACADEMY", size=11.5, font=FONT_BODY, weight="800", fill=C_FOREST, extra=' letter-spacing="1.2"'),
        txt(104, 78, f"Week {w_num} · {week_obj['theme']} · {day_name}", size=12.5, font=FONT_BODY, weight="700", fill=C_MUTED),
        # Classroom pill badge
        f'<rect x="434" y="46" width="192" height="28" rx="14" fill="{room["accent"]}"/>',
        txt(530, 65, f'{room["label"]} · {room["ages"]}', size=12.5, font=FONT_DISPLAY, weight="600", fill="#FFFFFF", anchor="middle"),
        # Subject & Day Focus Title
        txt(62, 114, f'{subj_meta["title"]}: {focus}', size=22, font=FONT_DISPLAY, weight="600", fill=C_INK),
    ]

    if child_id and child_name:
        header_parts.append(txt(62, 146, f"Student: {child_name}", size=16.5, font=FONT_DISPLAY, weight="600", fill=C_FOREST))
        header_parts.append(txt(310, 146, f"09:00 AM Batch · {child_id}", size=12.5, font=FONT_BODY, weight="700", fill=C_MUTED))
        if av_uri:
            header_parts.append(f'<circle cx="578" cy="134" r="26" fill="#FFFFFF" stroke="{room["accent"]}" stroke-width="2.5"/>')
            header_parts.append(f'<image href="{av_uri}" x="554" y="110" width="48" height="48" clip-path="url(#avatarClip)" preserveAspectRatio="xMidYMid slice"/>')
    else:
        header_parts.append(txt(62, 148, "Name:", size=15, font=FONT_DISPLAY, weight="600", fill=C_MUTED))
        header_parts.append(f'<line x1="118" y1="150" x2="462" y2="150" stroke="{C_FOREST}" stroke-width="2" stroke-dasharray="1 0"/>')
        header_parts.append(txt(486, 148, "Date: ____________", size=14, font=FONT_BODY, weight="700", fill=C_MUTED))

    # Right QR Card (x: 652 .. 772, y: 32 .. 166)
    qr_badge = "MASTER COPY" if not child_id else f"CHILD · {suffix}"
    qr_parts = [
        f'<rect x="652" y="32" width="120" height="134" rx="16" fill="#FFFFFF" stroke="{C_FOREST}" stroke-width="2"/>',
        render_qr_svg(qr_payload, 662, 37, 100),
        txt(712, 148, qr_badge, size=9.5, font=FONT_BODY, weight="800", fill=C_FOREST, anchor="middle", extra=' letter-spacing="0.6"'),
        txt(712, 160, f"W{w_num}·D{day_num}·C{classroom_id}·{subject[:3]}", size=8.5, font=FONT_MONO, weight="600", fill=C_MUTED, anchor="middle"),
    ]

    # Direction strip (y: 176 .. 218)
    dir_parts = [
        f'<rect x="44" y="176" width="728" height="42" rx="12" fill="{room["tint"]}" stroke="{room["border"]}" stroke-width="1.5"/>',
        f'<circle cx="68" cy="197" r="10" fill="{room["accent"]}"/>',
        '<polygon points="68,191 69.8,195 74,195.4 70.8,198.2 71.8,202.4 68,200.2 64.2,202.4 65.2,198.2 62,195.4 66.2,195" fill="#FFFFFF"/>',
        wrap_svg_text(88, 194, direction, max_chars=96, line_h=15, size=12.5, font=FONT_BODY, weight="700", fill=C_INK, max_lines=2),
    ]

    # Footer: Tonight at Home (y: 896 .. 978) + TN-ELDS & Scripture Bar (y: 988 .. 1024)
    footer_parts = [
        f'<rect x="44" y="896" width="728" height="82" rx="16" fill="{C_PARCHMENT}" stroke="{C_PARCH_BORDER}" stroke-width="1.8"/>',
        f'<rect x="58" y="908" width="174" height="24" rx="12" fill="{C_FOREST}"/>',
        txt(145, 924, "TONIGHT AT HOME · 2 MIN", size=10.5, font=FONT_BODY, weight="800", fill="#FFFFFF", anchor="middle", extra=' letter-spacing="0.5"'),
        wrap_svg_text(62, 950, home_prompt, max_chars=96, line_h=17, size=13, font=FONT_BODY, weight="600", fill=C_INK, max_lines=2),
        # Bottom standards & verse bar
        f'<line x1="44" y1="992" x2="772" y2="992" stroke="{C_LINE}" stroke-width="1.5"/>',
        txt(44, 1012, f"TN-ELDS {std_code}: {std_desc}", size=10.5, font=FONT_BODY, weight="700", fill=C_MUTED),
        txt(772, 1012, week_obj["verse"], size=10.5, font=FONT_BODY, weight="700", fill=C_FOREST, anchor="end"),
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


def build_weeks(weeks_range, out_dir: Path, clean_old: bool = True) -> dict:
    themes = json.loads(THEMES_PATH.read_text(encoding="utf-8"))
    manifest = {"standard": "Little Roots 5-Classroom QR Paper-to-Portal v2", "weeks": []}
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
                    svg, payload = render_worksheet_svg(week_obj, day_num, c_id, subj)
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
    ap = argparse.ArgumentParser(description="Little Roots 5-Classroom QR Worksheet Generator (v2)")
    ap.add_argument("range", nargs="?", default="1-7", help="Week range like 1-7 or single week 7")
    ap.add_argument("out", nargs="?", default=str(BASE_DIR / "worksheets"), help="Output worksheets directory")
    ap.add_argument("--child-id", help="Personalized 09:00 AM Batch Mode: child ID (e.g. K01)")
    ap.add_argument("--child-name", help="Personalized 09:00 AM Batch Mode: child display name")
    ap.add_argument("--avatar", help="Personalized 09:00 AM Batch Mode: avatar file in /workspace/lr-admin-portal/avatars/")
    ap.add_argument("--day", type=int, default=1, help="Day (1-5) for single personalized sheet")
    ap.add_argument("--classroom", type=int, default=1, help="Classroom (1-5) for single personalized sheet")
    ap.add_argument("--subject", default="LITERACY", choices=list(SUBJECTS.keys()), help="Subject for single personalized sheet")
    ap.add_argument("--single-out", help="Output SVG path for single personalized sheet")
    args = ap.parse_args()

    if args.child_id:
        themes = json.loads(THEMES_PATH.read_text(encoding="utf-8"))
        w_num = int(args.range.split("-")[0])
        svg, payload = render_worksheet_svg(
            themes[w_num - 1], args.day, args.classroom, args.subject,
            child_id=args.child_id, child_name=args.child_name or args.child_id, avatar=args.avatar,
        )
        out_path = Path(args.single_out or (BASE_DIR / "shots" / f"batch-w{w_num}-d{args.day}-c{args.classroom}-{args.child_id.lower()}.svg"))
        out_path.parent.mkdir(parents=True, exist_ok=True)
        out_path.write_text(svg, encoding="utf-8")
        print(f"Generated personalized batch sheet: {out_path} | QR={payload}")
        return

    parts = args.range.split("-")
    start_w = int(parts[0])
    end_w = int(parts[1]) if len(parts) > 1 else start_w
    manifest = build_weeks(range(start_w, end_w + 1), Path(args.out))
    print(f"Generated {manifest['total_sheets']} worksheets across Weeks {start_w}-{end_w} -> {args.out}")


if __name__ == "__main__":
    main()
