"""Storybook-grade warm botanical & nature vector illustrations (100x100 viewBox) for Little Roots v3.
Supports keepsake color mode (outline=False, bw=False), giant coloring outline mode (outline=True),
and toner-saving B&W print mode (bw=True).
"""

PALETTE_COLOR = {
    "forest": "#14532D",
    "forest_mid": "#266D42",
    "sage": "#6E9A5B",
    "sage_light": "#C1D9B4",
    "sage_deep": "#4A743B",
    "terracotta": "#C4704A",
    "terracotta_light": "#F2C6B0",
    "ochre": "#D49B2A",
    "ochre_light": "#FCEAB8",
    "ochre_mid": "#E9B949",
    "sky": "#5A90BF",
    "sky_light": "#CFE4F6",
    "soil": "#8B6244",
    "soil_light": "#DEC2A6",
    "berry": "#C95B5B",
    "berry_light": "#F6C8C8",
    "lavender": "#8B72B0",
    "lavender_light": "#E1D7F2",
    "blush": "#EFA69C",
    "shadow": "#DCE6D7",
    "ink": "#1D3628",
    "hi": "#FFFFFF",
}

PALETTE_BW = {
    "forest": "#1A1A1A",
    "forest_mid": "#333333",
    "sage": "#D6D6D6",
    "sage_light": "#EFEFEF",
    "sage_deep": "#555555",
    "terracotta": "#C8C8C8",
    "terracotta_light": "#F2F2F2",
    "ochre": "#BFBFBF",
    "ochre_light": "#F5F5F5",
    "ochre_mid": "#D8D8D8",
    "sky": "#CFCFCF",
    "sky_light": "#F3F3F3",
    "soil": "#5A5A5A",
    "soil_light": "#EAEAEA",
    "berry": "#BDBDBD",
    "berry_light": "#EFEFEF",
    "lavender": "#CCCCCC",
    "lavender_light": "#F2F2F2",
    "blush": "#D9D9D9",
    "shadow": "#EAEAEA",
    "ink": "#141414",
    "hi": "#FFFFFF",
}


def icon_svg(name: str, outline: bool = False, bw: bool = False) -> str:
    """Return storybook SVG markup in a 100x100 coordinate box."""
    P = PALETTE_BW if bw else PALETTE_COLOR
    st = P["ink"]
    sw = "3.8" if outline else "2.9"

    def f(color: str) -> str:
        return "#FFFFFF" if outline else color

    def sh(cx=50, cy=90, rx=28, ry=5.5) -> str:
        if outline or bw:
            return ""
        return f'<ellipse cx="{cx}" cy="{cy}" rx="{rx}" ry="{ry}" fill="{P["shadow"]}" opacity="0.72"/>'

    def hi(d: str) -> str:
        if outline:
            return ""
        return f'<path d="{d}" fill="none" stroke="{P["hi"]}" stroke-width="2.4" stroke-linecap="round" opacity="0.65"/>'

    def cheeks(x1: float, x2: float, y: float) -> str:
        if outline or bw:
            return ""
        return f'<circle cx="{x1}" cy="{y}" r="3.6" fill="{P["blush"]}" opacity="0.55"/><circle cx="{x2}" cy="{y}" r="3.6" fill="{P["blush"]}" opacity="0.55"/>'

    icons = {
        "seed": (
            sh(50, 88, 22, 5)
            + f'<path d="M50 13 C71 25 79 52 67 73 C60 85 40 85 33 73 C21 52 29 25 50 13Z" '
            f'fill="{f(P["ochre_light"])}" stroke="{st}" stroke-width="{sw}" stroke-linejoin="round"/>'
            + ("" if outline else f'<path d="M50 15 C68 27 74 52 64 71 C59 80 54 82 50 82 Z" fill="{P["ochre_mid"]}" opacity="0.28"/>')
            + f'<path d="M50 20 C45 42 45 60 50 78" fill="none" stroke="{st}" stroke-width="2.2" stroke-linecap="round" opacity="0.65"/>'
            + hi("M38 30 C32 42 32 54 36 64")
            + cheeks(36, 64, 59)
            + f'<circle cx="42" cy="52" r="2.8" fill="{st}"/><circle cx="58" cy="52" r="2.8" fill="{st}"/>'
            + f'<path d="M44 61 Q50 66 56 61" fill="none" stroke="{st}" stroke-width="2.4" stroke-linecap="round"/>'
        ),
        "sprout": (
            sh(50, 88, 30, 5.5)
            + f'<path d="M24 84 Q50 73 76 84" fill="{f(P["soil_light"])}" stroke="{st}" stroke-width="{sw}" stroke-linecap="round" stroke-linejoin="round"/>'
            + f'<path d="M50 81 C50 64 49 52 50 38" fill="none" stroke="{st}" stroke-width="{sw}" stroke-linecap="round"/>'
            + f'<path d="M50 57 C25 57 16 34 24 22 C40 21 50 36 50 57Z" fill="{f(P["sage_light"])}" stroke="{st}" stroke-width="{sw}" stroke-linejoin="round"/>'
            + f'<path d="M50 55 Q36 42 27 29" fill="none" stroke="{st}" stroke-width="1.9" stroke-linecap="round" opacity="0.55"/>'
            + f'<path d="M50 48 C75 48 84 25 76 13 C60 12 50 27 50 48Z" fill="{f(P["sage"])}" stroke="{st}" stroke-width="{sw}" stroke-linejoin="round"/>'
            + f'<path d="M50 46 Q64 33 73 20" fill="none" stroke="{st}" stroke-width="1.9" stroke-linecap="round" opacity="0.55"/>'
            + hi("M32 30 Q38 30 43 37")
        ),
        "root": (
            f'<path d="M14 43 Q50 39 86 43" fill="none" stroke="{st}" stroke-width="2.6" stroke-dasharray="6 4" stroke-linecap="round"/>'
            + f'<path d="M50 42 L50 18" stroke="{st}" stroke-width="{sw}" stroke-linecap="round"/>'
            + f'<path d="M50 27 C33 27 27 15 34 10 C44 10 50 18 50 27Z" fill="{f(P["sage_light"])}" stroke="{st}" stroke-width="2.6"/>'
            + f'<path d="M50 24 C67 24 73 12 66 7 C56 7 50 15 50 24Z" fill="{f(P["sage"])}" stroke="{st}" stroke-width="2.6"/>'
            + f'<path d="M50 42 Q47 64 50 88 M50 52 Q34 62 23 78 M50 56 Q66 66 77 80 M44 68 Q34 75 29 87 M56 70 Q65 77 70 88" '
            f'fill="none" stroke="{st if outline else P["soil"]}" stroke-width="3.2" stroke-linecap="round"/>'
        ),
        "watering_can": (
            sh(54, 86, 26, 5)
            + f'<path d="M35 42 C35 39 38 38 42 38 H68 C72 38 75 41 75 45 V72 C75 77 71 80 66 80 H42 C37 80 35 76 35 72 Z" '
            f'fill="{f(P["sky_light"])}" stroke="{st}" stroke-width="{sw}"/>'
            + hi("M42 46 V68")
            + f'<path d="M75 47 C89 47 89 70 75 70" fill="none" stroke="{st}" stroke-width="{sw}" stroke-linecap="round"/>'
            + f'<path d="M35 60 L15 41 L21 35 L35 49" fill="{f(P["sky"])}" stroke="{st}" stroke-width="{sw}" stroke-linejoin="round"/>'
            + f'<ellipse cx="15" cy="36" rx="5.5" ry="9.5" transform="rotate(-40 15 36)" fill="{f(P["ochre_light"])}" stroke="{st}" stroke-width="2.6"/>'
            + f'<path d="M40 38 Q55 21 70 38" fill="none" stroke="{st}" stroke-width="{sw}" stroke-linecap="round"/>'
        ),
        "pot": (
            sh(50, 89, 24, 5)
            + f'<polygon points="27,45 73,45 65,86 35,86" fill="{f(P["terracotta_light"])}" stroke="{st}" stroke-width="{sw}" stroke-linejoin="round"/>'
            + ("" if outline else f'<polygon points="56,45 73,45 65,86 52,86" fill="{P["terracotta"]}" opacity="0.22"/>')
            + f'<rect x="21" y="33" width="58" height="13" rx="5" fill="{f(P["terracotta"])}" stroke="{st}" stroke-width="{sw}"/>'
            + hi("M33 52 L38 78")
            + f'<path d="M50 33 L50 14" stroke="{st}" stroke-width="2.8" stroke-linecap="round"/>'
            + f'<path d="M50 23 C35 23 32 11 41 10 C48 10 50 17 50 23Z" fill="{f(P["sage_light"])}" stroke="{st}" stroke-width="2.6" stroke-linejoin="round"/>'
            + f'<path d="M50 21 C65 21 68 9 59 8 C52 8 50 15 50 21Z" fill="{f(P["sage"])}" stroke="{st}" stroke-width="2.6" stroke-linejoin="round"/>'
        ),
        "cloud": (
            sh(50, 80, 32, 5)
            + f'<path d="M26 70 H74 C84 70 90 62 90 54 C90 46 84 40 76 39 C74 26 62 18 49 20 C38 22 31 30 29 39 '
            f'C20 40 12 47 12 56 C12 64 18 70 26 70Z" fill="{f(P["sky_light"])}" stroke="{st}" stroke-width="{sw}" stroke-linejoin="round"/>'
            + hi("M34 33 C39 26 48 24 56 25")
            + cheeks(34, 66, 57)
            + f'<circle cx="42" cy="51" r="2.6" fill="{st}"/><circle cx="58" cy="51" r="2.6" fill="{st}"/>'
            + f'<path d="M45 58 Q50 62 55 58" fill="none" stroke="{st}" stroke-width="2.3" stroke-linecap="round"/>'
        ),
        "drop": (
            sh(50, 92, 20, 4.5)
            + f'<path d="M50 12 C67 37 77 51 77 64 C77 79 65 89 50 89 C35 89 23 79 23 64 C23 51 33 37 50 12Z" '
            f'fill="{f(P["sky_light"])}" stroke="{st}" stroke-width="{sw}" stroke-linejoin="round"/>'
            + hi("M35 58 C34 68 38 75 45 79")
        ),
        "puddle": (
            f'<path d="M14 64 C12 52 28 46 44 48 C56 42 78 44 86 56 C92 66 80 78 60 76 C44 82 18 78 14 64Z" '
            f'fill="{f(P["sky_light"])}" stroke="{st}" stroke-width="{sw}" stroke-linejoin="round"/>'
            + f'<ellipse cx="49" cy="60" rx="18" ry="5.5" fill="none" stroke="{st}" stroke-width="2" opacity="0.6"/>'
            + f'<path d="M42 30 L46 41 M58 26 L55 39 M50 22 L50 35" stroke="{st}" stroke-width="2.5" stroke-linecap="round"/>'
        ),
        "boot": (
            sh(54, 86, 28, 5)
            + f'<path d="M36 18 H62 V58 L78 62 C86 64 88 78 78 82 H28 V70 L36 66 Z" '
            f'fill="{f(P["ochre_light"])}" stroke="{st}" stroke-width="{sw}" stroke-linejoin="round"/>'
            + f'<line x1="36" y1="30" x2="62" y2="30" stroke="{st}" stroke-width="2.6"/>'
            + f'<line x1="28" y1="74" x2="82" y2="74" stroke="{st}" stroke-width="2.6"/>'
            + hi("M42 36 V60")
        ),
        "rainbow": (
            f'<path d="M14 74 A36 36 0 0 1 86 74" fill="none" stroke="{st if outline else P["berry"]}" stroke-width="7.5" stroke-linecap="round"/>'
            + f'<path d="M23 74 A27 27 0 0 1 77 74" fill="none" stroke="{st if outline else P["ochre"]}" stroke-width="7.5" stroke-linecap="round"/>'
            + f'<path d="M32 74 A18 18 0 0 1 68 74" fill="none" stroke="{st if outline else P["sage"]}" stroke-width="7.5" stroke-linecap="round"/>'
            + f'<path d="M41 74 A9 9 0 0 1 59 74" fill="none" stroke="{st if outline else P["sky"]}" stroke-width="6.5" stroke-linecap="round"/>'
        ),
        "bird": (
            sh(52, 91, 24, 4.5)
            + f'<path d="M24 56 C24 36 42 26 60 32 C72 36 78 48 76 60 C74 74 58 80 42 78 C28 76 24 66 24 56Z" '
            f'fill="{f(P["sky_light"])}" stroke="{st}" stroke-width="{sw}" stroke-linejoin="round"/>'
            + f'<polygon points="75,44 90,50 75,56" fill="{f(P["ochre"])}" stroke="{st}" stroke-width="2.6" stroke-linejoin="round"/>'
            + f'<polygon points="24,52 10,44 14,62" fill="{f(P["sky"])}" stroke="{st}" stroke-width="2.6" stroke-linejoin="round"/>'
            + f'<path d="M39 50 C52 46 60 56 54 66 C45 68 37 60 39 50Z" fill="{f(P["sky"])}" stroke="{st}" stroke-width="2.4"/>'
            + hi("M38 36 C46 32 54 33 60 36")
            + cheeks(66, 66, 51)
            + f'<circle cx="64" cy="44" r="3" fill="{st}"/>'
            + f'<path d="M46 78 L44 89 M58 78 L60 89" stroke="{st}" stroke-width="2.8" stroke-linecap="round"/>'
        ),
        "feather": (
            f'<path d="M20 82 C26 50 48 22 82 16 C76 48 54 72 20 82Z" fill="{f(P["terracotta_light"])}" stroke="{st}" stroke-width="{sw}" stroke-linejoin="round"/>'
            + f'<path d="M14 88 Q46 54 78 20" fill="none" stroke="{st}" stroke-width="2.8" stroke-linecap="round"/>'
            + f'<path d="M42 56 L36 42 M54 44 L48 30 M64 36 L66 48 M50 52 L56 64" stroke="{st}" stroke-width="2.1" stroke-linecap="round" opacity="0.7"/>'
        ),
        "nest": (
            sh(50, 89, 30, 5)
            + f'<path d="M16 54 C16 76 32 86 50 86 C68 86 84 76 84 54 Z" fill="{f(P["soil_light"])}" stroke="{st}" stroke-width="{sw}" stroke-linejoin="round"/>'
            + f'<ellipse cx="50" cy="54" rx="34" ry="11" fill="{f(P["soil"])}" stroke="{st}" stroke-width="{sw}"/>'
            + f'<ellipse cx="39" cy="47" rx="9.5" ry="12.5" fill="{f(P["sky_light"])}" stroke="{st}" stroke-width="2.6"/>'
            + f'<ellipse cx="59" cy="46" rx="9.5" ry="12.5" fill="{f(P["ochre_light"])}" stroke="{st}" stroke-width="2.6"/>'
            + f'<path d="M24 66 Q50 76 76 66 M30 74 Q50 82 70 74" fill="none" stroke="{st}" stroke-width="2.2" stroke-linecap="round" opacity="0.7"/>'
        ),
        "egg": (
            sh(50, 91, 20, 4.5)
            + f'<path d="M50 14 C68 14 78 44 76 64 C74 80 64 88 50 88 C36 88 26 80 24 64 C22 44 32 14 50 14Z" '
            f'fill="{f(P["ochre_light"])}" stroke="{st}" stroke-width="{sw}"/>'
            + hi("M34 36 C31 46 31 58 34 66")
            + f'<circle cx="42" cy="42" r="4" fill="{f(P["terracotta_light"])}" stroke="{st}" stroke-width="1.8"/>'
            + f'<circle cx="58" cy="56" r="5" fill="{f(P["sage_light"])}" stroke="{st}" stroke-width="1.8"/>'
            + f'<circle cx="42" cy="69" r="3.5" fill="{f(P["sky_light"])}" stroke="{st}" stroke-width="1.8"/>'
        ),
        "music_note": (
            f'<path d="M40 72 V24 L76 16 V64" fill="none" stroke="{st}" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/>'
            + f'<ellipse cx="32" cy="74" rx="11" ry="8" transform="rotate(-18 32 74)" fill="{f(P["ochre_light"])}" stroke="{st}" stroke-width="{sw}"/>'
            + f'<ellipse cx="68" cy="66" rx="11" ry="8" transform="rotate(-18 68 66)" fill="{f(P["ochre_light"])}" stroke="{st}" stroke-width="{sw}"/>'
        ),
        "palm": (
            sh(50, 90, 22, 4.5)
            + f'<path d="M50 88 Q50 50 50 16" stroke="{st}" stroke-width="3.6" stroke-linecap="round"/>'
            + f'<path d="M50 72 Q22 66 18 52 Q36 52 50 64Z M50 54 Q20 44 20 30 Q38 34 50 48Z M50 38 Q28 24 34 14 Q46 22 50 34Z" '
            f'fill="{f(P["sage_light"])}" stroke="{st}" stroke-width="2.5" stroke-linejoin="round"/>'
            + f'<path d="M50 72 Q78 66 82 52 Q64 52 50 64Z M50 54 Q80 44 80 30 Q62 34 50 48Z M50 38 Q72 24 66 14 Q54 22 50 34Z" '
            f'fill="{f(P["sage"])}" stroke="{st}" stroke-width="2.5" stroke-linejoin="round"/>'
        ),
        "heart": (
            sh(50, 88, 20, 4.5)
            + f'<path d="M50 84 C20 62 14 44 18 30 C22 18 38 16 50 30 C62 16 78 18 82 30 C86 44 80 62 50 84Z" '
            f'fill="{f(P["berry_light"])}" stroke="{st}" stroke-width="{sw}" stroke-linejoin="round"/>'
            + hi("M28 32 C25 38 26 45 30 51")
        ),
        "cross": (
            sh(50, 91, 20, 4.5)
            + f'<path d="M42 14 H58 V36 H80 V52 H58 V88 H42 V52 H20 V36 H42 Z" '
            f'fill="{f(P["ochre_light"])}" stroke="{st}" stroke-width="{sw}" stroke-linejoin="round"/>'
        ),
        "flower": (
            sh(50, 89, 24, 5)
            + f'<circle cx="50" cy="26" r="14" fill="{f(P["terracotta_light"])}" stroke="{st}" stroke-width="2.8"/>'
            + f'<circle cx="72" cy="44" r="14" fill="{f(P["terracotta_light"])}" stroke="{st}" stroke-width="2.8"/>'
            + f'<circle cx="64" cy="70" r="14" fill="{f(P["terracotta_light"])}" stroke="{st}" stroke-width="2.8"/>'
            + f'<circle cx="36" cy="70" r="14" fill="{f(P["terracotta_light"])}" stroke="{st}" stroke-width="2.8"/>'
            + f'<circle cx="28" cy="44" r="14" fill="{f(P["terracotta_light"])}" stroke="{st}" stroke-width="2.8"/>'
            + f'<circle cx="50" cy="50" r="14" fill="{f(P["ochre_light"])}" stroke="{st}" stroke-width="2.8"/>'
            + f'<circle cx="45" cy="47" r="2" fill="{st}"/><circle cx="55" cy="47" r="2" fill="{st}"/>'
            + f'<path d="M46 54 Q50 57 54 54" fill="none" stroke="{st}" stroke-width="2" stroke-linecap="round"/>'
        ),
        "sunrise": (
            f'<path d="M12 72 H88" stroke="{st}" stroke-width="3.2" stroke-linecap="round"/>'
            + f'<path d="M26 72 A24 24 0 0 1 74 72 Z" fill="{f(P["ochre_light"])}" stroke="{st}" stroke-width="{sw}"/>'
            + f'<path d="M50 20 V34 M24 32 L32 42 M76 32 L68 42 M14 54 L24 58 M86 54 L76 58" '
            f'stroke="{st if outline else P["ochre"]}" stroke-width="3.2" stroke-linecap="round"/>'
        ),
        "ladybug": (
            sh(50, 88, 26, 5)
            + f'<circle cx="50" cy="28" r="13.5" fill="{f(P["ink"])}" stroke="{st}" stroke-width="{sw}"/>'
            + f'<ellipse cx="50" cy="58" rx="28" ry="26" fill="{f(P["berry_light"])}" stroke="{st}" stroke-width="{sw}"/>'
            + f'<line x1="50" y1="32" x2="50" y2="84" stroke="{st}" stroke-width="2.8"/>'
            + hi("M30 46 C28 54 29 64 34 72")
            + f'<circle cx="38" cy="50" r="4.2" fill="{st}"/><circle cx="62" cy="50" r="4.2" fill="{st}"/>'
            + f'<circle cx="36" cy="68" r="4.2" fill="{st}"/><circle cx="64" cy="68" r="4.2" fill="{st}"/>'
            + f'<path d="M42 16 L36 8 M58 16 L64 8 M22 48 L12 44 M22 64 L12 68 M78 48 L88 44 M78 64 L88 68" '
            f'stroke="{st}" stroke-width="2.8" stroke-linecap="round"/>'
        ),
        "ant": (
            sh(52, 84, 30, 5)
            + f'<circle cx="28" cy="52" r="13" fill="{f(P["soil_light"])}" stroke="{st}" stroke-width="{sw}"/>'
            + f'<circle cx="50" cy="54" r="11" fill="{f(P["soil_light"])}" stroke="{st}" stroke-width="{sw}"/>'
            + f'<ellipse cx="74" cy="56" rx="15" ry="12" fill="{f(P["soil_light"])}" stroke="{st}" stroke-width="{sw}"/>'
            + f'<circle cx="24" cy="48" r="2.5" fill="{st}"/>'
            + f'<path d="M22 40 L14 28 M30 39 L26 26 M44 64 L36 80 M50 65 L50 82 M56 64 L64 80" '
            f'stroke="{st}" stroke-width="2.8" stroke-linecap="round"/>'
        ),
        "beetle": (
            sh(50, 88, 24, 5)
            + f'<ellipse cx="50" cy="56" rx="22" ry="28" fill="{f(P["sage_light"])}" stroke="{st}" stroke-width="{sw}"/>'
            + f'<path d="M36 32 Q50 20 64 32" fill="{f(P["sage"])}" stroke="{st}" stroke-width="{sw}"/>'
            + f'<line x1="50" y1="32" x2="50" y2="84" stroke="{st}" stroke-width="2.6"/>'
            + hi("M36 46 C34 54 35 66 40 74")
            + f'<path d="M42 22 L34 10 M58 22 L66 10 M28 44 L14 38 M28 58 L14 58 M28 72 L16 80 '
            f'M72 44 L86 38 M72 58 L86 58 M72 72 L84 80" stroke="{st}" stroke-width="2.8" stroke-linecap="round"/>'
        ),
        "leaf": (
            sh(50, 84, 28, 5)
            + f'<path d="M20 78 C20 36 46 16 82 18 C80 54 60 80 20 78Z" fill="{f(P["sage_light"])}" stroke="{st}" stroke-width="{sw}" stroke-linejoin="round"/>'
            + ("" if outline else f'<path d="M20 78 Q50 50 82 18 C80 54 60 80 20 78Z" fill="{P["sage"]}" opacity="0.25"/>')
            + f'<path d="M16 82 Q48 52 76 24 M42 56 L36 40 M56 44 L48 30 M50 50 L64 56" fill="none" stroke="{st}" stroke-width="2.4" stroke-linecap="round"/>'
        ),
        "rock": (
            sh(52, 86, 32, 5.5)
            + f'<path d="M18 74 C14 56 26 32 48 28 C68 24 84 40 86 60 C88 74 74 82 52 82 C32 82 20 82 18 74Z" '
            f'fill="{f(P["soil_light"])}" stroke="{st}" stroke-width="{sw}" stroke-linejoin="round"/>'
            + hi("M32 42 Q46 35 60 39")
            + f'<path d="M60 62 Q68 60 74 66" fill="none" stroke="{st}" stroke-width="2.2" stroke-linecap="round" opacity="0.6"/>'
        ),
        "worm": (
            sh(50, 80, 32, 5)
            + f'<path d="M18 68 C26 42 42 42 50 58 C58 74 74 74 82 48" fill="none" stroke="{st}" stroke-width="17" stroke-linecap="round"/>'
            + f'<path d="M18 68 C26 42 42 42 50 58 C58 74 74 74 82 48" fill="none" stroke="{f(P["terracotta_light"])}" stroke-width="11" stroke-linecap="round"/>'
            + f'<circle cx="80" cy="46" r="2.2" fill="{st}"/>'
        ),
        "house": (
            sh(50, 88, 30, 5)
            + f'<polygon points="50,14 86,46 14,46" fill="{f(P["terracotta_light"])}" stroke="{st}" stroke-width="{sw}" stroke-linejoin="round"/>'
            + f'<rect x="24" y="46" width="52" height="38" rx="3" fill="{f(P["ochre_light"])}" stroke="{st}" stroke-width="{sw}"/>'
            + f'<rect x="42" y="60" width="16" height="24" rx="2" fill="{f(P["soil_light"])}" stroke="{st}" stroke-width="2.6"/>'
        ),
        "shovel": (
            sh(50, 91, 18, 4.5)
            + f'<path d="M36 16 H64 V28 H54 V52 H46 V28 H36 Z" fill="{f(P["ochre_light"])}" stroke="{st}" stroke-width="2.8" stroke-linejoin="round"/>'
            + f'<path d="M34 52 H66 L62 74 C60 84 56 88 50 88 C44 88 40 84 38 74 Z" fill="{f(P["sky_light"])}" stroke="{st}" stroke-width="{sw}" stroke-linejoin="round"/>'
            + hi("M42 58 L44 74")
        ),
        "caterpillar": (
            sh(50, 77, 34, 5)
            + f'<circle cx="24" cy="60" r="12" fill="{f(P["sage_light"])}" stroke="{st}" stroke-width="{sw}"/>'
            + f'<circle cx="42" cy="54" r="12" fill="{f(P["sage"])}" stroke="{st}" stroke-width="{sw}"/>'
            + f'<circle cx="60" cy="60" r="12" fill="{f(P["sage_light"])}" stroke="{st}" stroke-width="{sw}"/>'
            + f'<circle cx="76" cy="50" r="13" fill="{f(P["ochre_light"])}" stroke="{st}" stroke-width="{sw}"/>'
            + cheeks(72, 82, 54)
            + f'<circle cx="79" cy="46" r="2.6" fill="{st}"/>'
            + f'<path d="M72 38 L68 26 M80 37 L86 26" stroke="{st}" stroke-width="2.6" stroke-linecap="round"/>'
        ),
        "cocoon": (
            f'<path d="M16 24 Q50 18 84 26" fill="none" stroke="{st}" stroke-width="3.6" stroke-linecap="round"/>'
            + f'<path d="M50 22 V32" stroke="{st}" stroke-width="2.8"/>'
            + f'<path d="M50 32 C66 36 72 56 64 74 C58 84 42 84 36 74 C28 56 34 36 50 32Z" '
            f'fill="{f(P["sage_light"])}" stroke="{st}" stroke-width="{sw}"/>'
            + hi("M38 44 C36 54 37 64 41 72")
            + f'<path d="M36 50 Q50 56 64 50 M38 64 Q50 70 62 64" fill="none" stroke="{st}" stroke-width="2.1" opacity="0.65"/>'
        ),
        "butterfly": (
            sh(50, 88, 24, 4.5)
            + f'<path d="M50 48 C34 22 12 22 16 44 C18 54 32 58 46 54 Z" fill="{f(P["ochre_light"])}" stroke="{st}" stroke-width="{sw}" stroke-linejoin="round"/>'
            + f'<path d="M50 48 C66 22 88 22 84 44 C82 54 68 58 54 54 Z" fill="{f(P["ochre_light"])}" stroke="{st}" stroke-width="{sw}" stroke-linejoin="round"/>'
            + f'<path d="M48 56 C30 58 20 74 30 82 C40 88 48 74 48 56 Z" fill="{f(P["lavender_light"])}" stroke="{st}" stroke-width="{sw}" stroke-linejoin="round"/>'
            + f'<path d="M52 56 C70 58 80 74 70 82 C60 88 52 74 52 56 Z" fill="{f(P["lavender_light"])}" stroke="{st}" stroke-width="{sw}" stroke-linejoin="round"/>'
            + f'<circle cx="29" cy="41" r="4.5" fill="{f(P["terracotta_light"])}" stroke="{st}" stroke-width="1.8"/>'
            + f'<circle cx="71" cy="41" r="4.5" fill="{f(P["terracotta_light"])}" stroke="{st}" stroke-width="1.8"/>'
            + f'<ellipse cx="50" cy="54" rx="5" ry="20" fill="{f(P["soil"])}" stroke="{st}" stroke-width="2.8"/>'
            + f'<path d="M48 34 Q42 20 36 20 M52 34 Q58 20 64 20" fill="none" stroke="{st}" stroke-width="2.4" stroke-linecap="round"/>'
        ),
        "sun": (
            f'<circle cx="50" cy="50" r="22" fill="{f(P["ochre_light"])}" stroke="{st}" stroke-width="{sw}"/>'
            + hi("M38 38 C42 33 50 32 56 34")
            + f'<path d="M50 12 V22 M50 78 V88 M12 50 H22 M78 50 H88 M23 23 L30 30 M70 70 L77 77 M77 23 L70 30 M30 70 L23 77" '
            f'stroke="{st if outline else P["ochre"]}" stroke-width="3.6" stroke-linecap="round"/>'
        ),
        "star": (
            sh(50, 88, 20, 4.5)
            + f'<polygon points="50,12 61,38 88,38 66,55 74,84 50,67 26,84 34,55 12,38 39,38" '
            f'fill="{f(P["ochre_light"])}" stroke="{st}" stroke-width="{sw}" stroke-linejoin="round"/>'
        ),
    }

    return icons.get(name, icons["sprout"])


def place_icon(name: str, x: float, y: float, size: float, outline: bool = False, bw: bool = False) -> str:
    return f'<g transform="translate({x:.1f},{y:.1f}) scale({size/100:.4f})">{icon_svg(name, outline=outline, bw=bw)}</g>'
