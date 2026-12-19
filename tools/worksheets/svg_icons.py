"""Crisp, joyful botanical & nature vector icons (100x100 viewBox) for Little Roots worksheets."""

PALETTE = {
    "forest": "#14532D",
    "forest_mid": "#216E3E",
    "sage": "#6E9A5B",
    "sage_light": "#B7D3A8",
    "sage_pale": "#EAF3E6",
    "terracotta": "#C4704A",
    "terracotta_light": "#F2C4AD",
    "ochre": "#D49B2A",
    "ochre_light": "#FCE8B2",
    "sky": "#5B93C4",
    "sky_light": "#CBE3F7",
    "soil": "#8E6343",
    "soil_light": "#D9B99B",
    "berry": "#C95B5B",
    "berry_light": "#F7C5C5",
    "lavender": "#8B72B0",
    "lavender_light": "#DFD4F0",
    "ink": "#1F3A2A",
    "white": "#FFFFFF",
}


def icon_svg(name: str, outline: bool = False) -> str:
    """Return SVG inner markup in a 100x100 coordinate box.
    When outline=True, fills become crisp white for coloring/dot-daubing."""
    P = PALETTE
    st = P["ink"]
    sw = "4.2" if outline else "3.2"

    def f(color: str) -> str:
        return "#FFFFFF" if outline else color

    icons = {
        "seed": (
            f'<path d="M50 14 C72 26 80 54 68 74 C60 86 40 86 32 74 C20 54 28 26 50 14Z" '
            f'fill="{f(P["ochre_light"])}" stroke="{st}" stroke-width="{sw}" stroke-linejoin="round"/>'
            f'<path d="M50 22 C44 44 44 62 50 78" fill="none" stroke="{st}" stroke-width="2.8" stroke-linecap="round"/>'
            f'<circle cx="42" cy="52" r="3" fill="{st}"/>'
            f'<circle cx="58" cy="52" r="3" fill="{st}"/>'
            f'<path d="M44 62 Q50 67 56 62" fill="none" stroke="{st}" stroke-width="2.6" stroke-linecap="round"/>'
        ),
        "sprout": (
            f'<path d="M26 84 Q50 74 74 84" fill="none" stroke="{f(P["soil"]) if not outline else st}" stroke-width="5" stroke-linecap="round"/>'
            f'<path d="M50 82 L50 38" fill="none" stroke="{st}" stroke-width="{sw}" stroke-linecap="round"/>'
            f'<path d="M50 56 C26 56 18 32 24 22 C40 22 50 36 50 56Z" fill="{f(P["sage_light"])}" stroke="{st}" stroke-width="{sw}" stroke-linejoin="round"/>'
            f'<path d="M50 48 C74 48 82 24 76 14 C60 14 50 28 50 48Z" fill="{f(P["sage"])}" stroke="{st}" stroke-width="{sw}" stroke-linejoin="round"/>'
        ),
        "root": (
            f'<line x1="16" y1="42" x2="84" y2="42" stroke="{st}" stroke-width="3" stroke-dasharray="6 4" stroke-linecap="round"/>'
            f'<path d="M50 42 L50 18" stroke="{st}" stroke-width="{sw}" stroke-linecap="round"/>'
            f'<path d="M50 26 C34 26 28 14 34 10 C44 10 50 18 50 26Z" fill="{f(P["sage_light"])}" stroke="{st}" stroke-width="3"/>'
            f'<path d="M50 24 C66 24 72 12 66 8 C56 8 50 16 50 24Z" fill="{f(P["sage"])}" stroke="{st}" stroke-width="3"/>'
            f'<path d="M50 42 Q48 64 50 88 M50 54 Q34 62 24 78 M50 58 Q66 66 76 80 M44 68 Q34 74 30 86 M56 70 Q64 76 68 88" '
            f'fill="none" stroke="{f(P["soil"]) if not outline else st}" stroke-width="3.6" stroke-linecap="round"/>'
        ),
        "watering_can": (
            f'<rect x="34" y="40" width="40" height="36" rx="8" fill="{f(P["sky_light"])}" stroke="{st}" stroke-width="{sw}"/>'
            f'<path d="M74 46 C88 46 88 68 74 68" fill="none" stroke="{st}" stroke-width="{sw}" stroke-linecap="round"/>'
            f'<path d="M34 58 L14 40 L20 34 L34 48" fill="{f(P["sky"])}" stroke="{st}" stroke-width="{sw}" stroke-linejoin="round"/>'
            f'<ellipse cx="15" cy="36" rx="5" ry="9" transform="rotate(-40 15 36)" fill="{f(P["ochre_light"])}" stroke="{st}" stroke-width="2.8"/>'
            f'<path d="M40 40 Q54 24 68 40" fill="none" stroke="{st}" stroke-width="{sw}" stroke-linecap="round"/>'
        ),
        "pot": (
            f'<polygon points="26,44 74,44 66,86 34,86" fill="{f(P["terracotta_light"])}" stroke="{st}" stroke-width="{sw}" stroke-linejoin="round"/>'
            f'<rect x="20" y="32" width="60" height="14" rx="5" fill="{f(P["terracotta"])}" stroke="{st}" stroke-width="{sw}"/>'
            f'<path d="M50 32 L50 14 M50 22 C36 22 34 10 42 10 C48 10 50 16 50 22Z M50 20 C64 20 66 8 58 8 C52 8 50 14 50 20Z" '
            f'fill="{f(P["sage_light"])}" stroke="{st}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>'
        ),
        "cloud": (
            f'<path d="M26 70 H74 C84 70 90 62 90 54 C90 46 84 40 76 39 C74 26 62 18 49 20 C38 22 31 30 29 39 '
            f'C20 40 12 47 12 56 C12 64 18 70 26 70Z" fill="{f(P["sky_light"])}" stroke="{st}" stroke-width="{sw}" stroke-linejoin="round"/>'
            f'<circle cx="42" cy="52" r="2.8" fill="{st}"/><circle cx="58" cy="52" r="2.8" fill="{st}"/>'
            f'<path d="M45 59 Q50 63 55 59" fill="none" stroke="{st}" stroke-width="2.5" stroke-linecap="round"/>'
        ),
        "drop": (
            f'<path d="M50 12 C68 38 78 52 78 64 C78 79 65 90 50 90 C35 90 22 79 22 64 C22 52 32 38 50 12Z" '
            f'fill="{f(P["sky_light"])}" stroke="{st}" stroke-width="{sw}" stroke-linejoin="round"/>'
            f'<path d="M36 62 C36 70 40 76 46 78" fill="none" stroke="{st}" stroke-width="2.6" stroke-linecap="round"/>'
        ),
        "puddle": (
            f'<path d="M14 64 C12 52 28 46 44 48 C56 42 78 44 86 56 C92 66 80 78 60 76 C44 82 18 78 14 64Z" '
            f'fill="{f(P["sky_light"])}" stroke="{st}" stroke-width="{sw}" stroke-linejoin="round"/>'
            f'<ellipse cx="48" cy="60" rx="16" ry="5" fill="none" stroke="{st}" stroke-width="2.4"/>'
            f'<path d="M42 32 L46 42 M58 28 L55 40" stroke="{st}" stroke-width="2.8" stroke-linecap="round"/>'
        ),
        "boot": (
            f'<path d="M36 18 H62 V58 L78 62 C86 64 88 78 78 82 H28 V70 L36 66 Z" '
            f'fill="{f(P["ochre_light"])}" stroke="{st}" stroke-width="{sw}" stroke-linejoin="round"/>'
            f'<line x1="36" y1="30" x2="62" y2="30" stroke="{st}" stroke-width="3"/>'
            f'<line x1="28" y1="74" x2="82" y2="74" stroke="{st}" stroke-width="3"/>'
        ),
        "rainbow": (
            f'<path d="M14 74 A36 36 0 0 1 86 74" fill="none" stroke="{f(P["berry"]) if not outline else st}" stroke-width="7" stroke-linecap="round"/>'
            f'<path d="M23 74 A27 27 0 0 1 77 74" fill="none" stroke="{f(P["ochre"]) if not outline else st}" stroke-width="7" stroke-linecap="round"/>'
            f'<path d="M32 74 A18 18 0 0 1 68 74" fill="none" stroke="{f(P["sage"]) if not outline else st}" stroke-width="7" stroke-linecap="round"/>'
            f'<path d="M41 74 A9 9 0 0 1 59 74" fill="none" stroke="{f(P["sky"]) if not outline else st}" stroke-width="6" stroke-linecap="round"/>'
        ),
        "bird": (
            f'<path d="M24 56 C24 36 42 26 60 32 C72 36 78 48 76 60 C74 74 58 80 42 78 C28 76 24 66 24 56Z" '
            f'fill="{f(P["sky_light"])}" stroke="{st}" stroke-width="{sw}" stroke-linejoin="round"/>'
            f'<polygon points="75,44 90,50 75,56" fill="{f(P["ochre"])}" stroke="{st}" stroke-width="2.8" stroke-linejoin="round"/>'
            f'<polygon points="24,52 10,44 14,62" fill="{f(P["sky"])}" stroke="{st}" stroke-width="2.8" stroke-linejoin="round"/>'
            f'<path d="M40 50 C52 46 60 56 54 66 C46 68 38 60 40 50Z" fill="{f(P["sky"])}" stroke="{st}" stroke-width="2.6"/>'
            f'<circle cx="64" cy="44" r="3.2" fill="{st}"/>'
            f'<path d="M46 78 L44 90 M58 78 L60 90" stroke="{st}" stroke-width="3" stroke-linecap="round"/>'
        ),
        "feather": (
            f'<path d="M20 82 C26 50 48 22 82 16 C76 48 54 72 20 82Z" fill="{f(P["terracotta_light"])}" stroke="{st}" stroke-width="{sw}" stroke-linejoin="round"/>'
            f'<path d="M14 88 Q46 54 78 20" fill="none" stroke="{st}" stroke-width="3" stroke-linecap="round"/>'
            f'<path d="M42 56 L36 42 M54 44 L48 30 M64 36 L66 48 M50 52 L56 64" stroke="{st}" stroke-width="2.4" stroke-linecap="round"/>'
        ),
        "nest": (
            f'<path d="M16 54 C16 76 32 86 50 86 C68 86 84 76 84 54 Z" fill="{f(P["soil_light"])}" stroke="{st}" stroke-width="{sw}" stroke-linejoin="round"/>'
            f'<ellipse cx="50" cy="54" rx="34" ry="11" fill="{f(P["soil"])}" stroke="{st}" stroke-width="{sw}"/>'
            f'<ellipse cx="39" cy="48" rx="9" ry="12" fill="{f(P["sky_light"])}" stroke="{st}" stroke-width="2.8"/>'
            f'<ellipse cx="58" cy="47" rx="9" ry="12" fill="{f(P["ochre_light"])}" stroke="{st}" stroke-width="2.8"/>'
            f'<path d="M24 66 Q50 76 76 66 M30 74 Q50 82 70 74" fill="none" stroke="{st}" stroke-width="2.4" stroke-linecap="round"/>'
        ),
        "egg": (
            f'<path d="M50 14 C68 14 78 44 76 64 C74 80 64 88 50 88 C36 88 26 80 24 64 C22 44 32 14 50 14Z" '
            f'fill="{f(P["ochre_light"])}" stroke="{st}" stroke-width="{sw}"/>'
            f'<circle cx="42" cy="42" r="4" fill="{f(P["terracotta"])}" stroke="{st}" stroke-width="1.8"/>'
            f'<circle cx="58" cy="56" r="5" fill="{f(P["sage_light"])}" stroke="{st}" stroke-width="1.8"/>'
            f'<circle cx="40" cy="68" r="3.5" fill="{f(P["sky_light"])}" stroke="{st}" stroke-width="1.8"/>'
        ),
        "music_note": (
            f'<path d="M40 72 V24 L76 16 V64" fill="none" stroke="{st}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>'
            f'<ellipse cx="32" cy="74" rx="11" ry="8" transform="rotate(-18 32 74)" fill="{f(P["ochre_light"])}" stroke="{st}" stroke-width="{sw}"/>'
            f'<ellipse cx="68" cy="66" rx="11" ry="8" transform="rotate(-18 68 66)" fill="{f(P["ochre_light"])}" stroke="{st}" stroke-width="{sw}"/>'
        ),
        "palm": (
            f'<path d="M50 88 Q50 50 50 16" stroke="{st}" stroke-width="4" stroke-linecap="round"/>'
            f'<path d="M50 72 Q22 66 18 52 Q36 52 50 64Z M50 54 Q20 44 20 30 Q38 34 50 48Z M50 38 Q28 24 34 14 Q46 22 50 34Z" '
            f'fill="{f(P["sage_light"])}" stroke="{st}" stroke-width="2.8" stroke-linejoin="round"/>'
            f'<path d="M50 72 Q78 66 82 52 Q64 52 50 64Z M50 54 Q80 44 80 30 Q62 34 50 48Z M50 38 Q72 24 66 14 Q54 22 50 34Z" '
            f'fill="{f(P["sage"])}" stroke="{st}" stroke-width="2.8" stroke-linejoin="round"/>'
        ),
        "heart": (
            f'<path d="M50 84 C20 62 14 44 18 30 C22 18 38 16 50 30 C62 16 78 18 82 30 C86 44 80 62 50 84Z" '
            f'fill="{f(P["berry_light"])}" stroke="{st}" stroke-width="{sw}" stroke-linejoin="round"/>'
        ),
        "cross": (
            f'<path d="M42 14 H58 V36 H80 V52 H58 V88 H42 V52 H20 V36 H42 Z" '
            f'fill="{f(P["ochre_light"])}" stroke="{st}" stroke-width="{sw}" stroke-linejoin="round"/>'
        ),
        "flower": (
            f'<circle cx="50" cy="26" r="14" fill="{f(P["terracotta_light"])}" stroke="{st}" stroke-width="3"/>'
            f'<circle cx="72" cy="44" r="14" fill="{f(P["terracotta_light"])}" stroke="{st}" stroke-width="3"/>'
            f'<circle cx="64" cy="70" r="14" fill="{f(P["terracotta_light"])}" stroke="{st}" stroke-width="3"/>'
            f'<circle cx="36" cy="70" r="14" fill="{f(P["terracotta_light"])}" stroke="{st}" stroke-width="3"/>'
            f'<circle cx="28" cy="44" r="14" fill="{f(P["terracotta_light"])}" stroke="{st}" stroke-width="3"/>'
            f'<circle cx="50" cy="50" r="14" fill="{f(P["ochre_light"])}" stroke="{st}" stroke-width="3"/>'
        ),
        "sunrise": (
            f'<path d="M12 72 H88" stroke="{st}" stroke-width="3.6" stroke-linecap="round"/>'
            f'<path d="M26 72 A24 24 0 0 1 74 72 Z" fill="{f(P["ochre_light"])}" stroke="{st}" stroke-width="{sw}"/>'
            f'<path d="M50 20 V34 M24 32 L32 42 M76 32 L68 42 M14 54 L24 58 M86 54 L76 58" '
            f'stroke="{f(P["ochre"]) if not outline else st}" stroke-width="3.6" stroke-linecap="round"/>'
        ),
        "ladybug": (
            f'<circle cx="50" cy="28" r="14" fill="{f(P["ink"]) if not outline else "#FFFFFF"}" stroke="{st}" stroke-width="{sw}"/>'
            f'<ellipse cx="50" cy="58" rx="28" ry="26" fill="{f(P["berry_light"])}" stroke="{st}" stroke-width="{sw}"/>'
            f'<line x1="50" y1="32" x2="50" y2="84" stroke="{st}" stroke-width="3"/>'
            f'<circle cx="38" cy="50" r="4.5" fill="{st}"/><circle cx="62" cy="50" r="4.5" fill="{st}"/>'
            f'<circle cx="36" cy="68" r="4.5" fill="{st}"/><circle cx="64" cy="68" r="4.5" fill="{st}"/>'
            f'<path d="M42 16 L36 8 M58 16 L64 8 M22 48 L12 44 M22 64 L12 68 M78 48 L88 44 M78 64 L88 68" '
            f'stroke="{st}" stroke-width="3" stroke-linecap="round"/>'
        ),
        "ant": (
            f'<circle cx="28" cy="52" r="13" fill="{f(P["soil_light"])}" stroke="{st}" stroke-width="{sw}"/>'
            f'<circle cx="50" cy="54" r="11" fill="{f(P["soil_light"])}" stroke="{st}" stroke-width="{sw}"/>'
            f'<ellipse cx="74" cy="56" rx="15" ry="12" fill="{f(P["soil_light"])}" stroke="{st}" stroke-width="{sw}"/>'
            f'<circle cx="24" cy="48" r="2.6" fill="{st}"/>'
            f'<path d="M22 40 L14 28 M30 39 L26 26 M44 64 L36 80 M50 65 L50 82 M56 64 L64 80" '
            f'stroke="{st}" stroke-width="3" stroke-linecap="round"/>'
        ),
        "beetle": (
            f'<ellipse cx="50" cy="56" rx="22" ry="28" fill="{f(P["sage_light"])}" stroke="{st}" stroke-width="{sw}"/>'
            f'<path d="M36 32 Q50 20 64 32" fill="{f(P["sage"])}" stroke="{st}" stroke-width="{sw}"/>'
            f'<line x1="50" y1="32" x2="50" y2="84" stroke="{st}" stroke-width="2.8"/>'
            f'<path d="M42 22 L34 10 M58 22 L66 10 M28 44 L14 38 M28 58 L14 58 M28 72 L16 80 '
            f'M72 44 L86 38 M72 58 L86 58 M72 72 L84 80" stroke="{st}" stroke-width="3" stroke-linecap="round"/>'
        ),
        "leaf": (
            f'<path d="M20 78 C20 36 46 16 82 18 C80 54 60 80 20 78Z" fill="{f(P["sage_light"])}" stroke="{st}" stroke-width="{sw}" stroke-linejoin="round"/>'
            f'<path d="M16 82 Q48 52 76 24 M42 56 L36 40 M56 44 L48 30 M50 50 L64 56" fill="none" stroke="{st}" stroke-width="2.8" stroke-linecap="round"/>'
        ),
        "rock": (
            f'<path d="M18 74 C14 56 26 32 48 28 C68 24 84 40 86 60 C88 74 74 82 52 82 C32 82 20 82 18 74Z" '
            f'fill="{f(P["soil_light"])}" stroke="{st}" stroke-width="{sw}" stroke-linejoin="round"/>'
            f'<path d="M32 46 Q46 40 58 46 M62 62 Q70 60 74 66" fill="none" stroke="{st}" stroke-width="2.6" stroke-linecap="round"/>'
        ),
        "worm": (
            f'<path d="M18 68 C26 42 42 42 50 58 C58 74 74 74 82 48" fill="none" stroke="{st}" stroke-width="18" stroke-linecap="round"/>'
            f'<path d="M18 68 C26 42 42 42 50 58 C58 74 74 74 82 48" fill="none" stroke="{f(P["terracotta_light"])}" stroke-width="11" stroke-linecap="round"/>'
            f'<circle cx="80" cy="46" r="2.2" fill="{st}"/>'
        ),
        "house": (
            f'<polygon points="50,14 86,46 14,46" fill="{f(P["terracotta_light"])}" stroke="{st}" stroke-width="{sw}" stroke-linejoin="round"/>'
            f'<rect x="24" y="46" width="52" height="38" rx="3" fill="{f(P["ochre_light"])}" stroke="{st}" stroke-width="{sw}"/>'
            f'<rect x="42" y="60" width="16" height="24" rx="2" fill="{f(P["soil_light"])}" stroke="{st}" stroke-width="2.8"/>'
        ),
        "shovel": (
            f'<path d="M36 16 H64 V28 H54 V52 H46 V28 H36 Z" fill="{f(P["ochre_light"])}" stroke="{st}" stroke-width="3" stroke-linejoin="round"/>'
            f'<path d="M34 52 H66 L62 74 C60 84 56 88 50 88 C44 88 40 84 38 74 Z" fill="{f(P["sky_light"])}" stroke="{st}" stroke-width="{sw}" stroke-linejoin="round"/>'
        ),
        "caterpillar": (
            f'<circle cx="24" cy="60" r="12" fill="{f(P["sage_light"])}" stroke="{st}" stroke-width="{sw}"/>'
            f'<circle cx="42" cy="54" r="12" fill="{f(P["sage"])}" stroke="{st}" stroke-width="{sw}"/>'
            f'<circle cx="60" cy="60" r="12" fill="{f(P["sage_light"])}" stroke="{st}" stroke-width="{sw}"/>'
            f'<circle cx="76" cy="50" r="13" fill="{f(P["ochre_light"])}" stroke="{st}" stroke-width="{sw}"/>'
            f'<circle cx="79" cy="46" r="2.6" fill="{st}"/>'
            f'<path d="M72 38 L68 26 M80 37 L86 26" stroke="{st}" stroke-width="2.8" stroke-linecap="round"/>'
        ),
        "cocoon": (
            f'<path d="M16 24 Q50 18 84 26" fill="none" stroke="{st}" stroke-width="4" stroke-linecap="round"/>'
            f'<path d="M50 22 V32" stroke="{st}" stroke-width="3"/>'
            f'<path d="M50 32 C66 36 72 56 64 74 C58 84 42 84 36 74 C28 56 34 36 50 32Z" '
            f'fill="{f(P["sage_light"])}" stroke="{st}" stroke-width="{sw}"/>'
            f'<path d="M36 50 Q50 56 64 50 M38 64 Q50 70 62 64" fill="none" stroke="{st}" stroke-width="2.4"/>'
        ),
        "butterfly": (
            f'<path d="M50 48 C34 22 12 22 16 44 C18 54 32 58 46 54 Z" fill="{f(P["ochre_light"])}" stroke="{st}" stroke-width="{sw}" stroke-linejoin="round"/>'
            f'<path d="M50 48 C66 22 88 22 84 44 C82 54 68 58 54 54 Z" fill="{f(P["ochre_light"])}" stroke="{st}" stroke-width="{sw}" stroke-linejoin="round"/>'
            f'<path d="M48 56 C30 58 20 74 30 82 C40 88 48 74 48 56 Z" fill="{f(P["lavender_light"])}" stroke="{st}" stroke-width="{sw}" stroke-linejoin="round"/>'
            f'<path d="M52 56 C70 58 80 74 70 82 C60 88 52 74 52 56 Z" fill="{f(P["lavender_light"])}" stroke="{st}" stroke-width="{sw}" stroke-linejoin="round"/>'
            f'<ellipse cx="50" cy="54" rx="5" ry="20" fill="{f(P["soil"])}" stroke="{st}" stroke-width="3"/>'
            f'<path d="M48 34 Q42 20 36 20 M52 34 Q58 20 64 20" fill="none" stroke="{st}" stroke-width="2.6" stroke-linecap="round"/>'
        ),
        "sun": (
            f'<circle cx="50" cy="50" r="22" fill="{f(P["ochre_light"])}" stroke="{st}" stroke-width="{sw}"/>'
            f'<path d="M50 12 V22 M50 78 V88 M12 50 H22 M78 50 H88 M23 23 L30 30 M70 70 L77 77 M77 23 L70 30 M30 70 L23 77" '
            f'stroke="{f(P["ochre"]) if not outline else st}" stroke-width="4" stroke-linecap="round"/>'
        ),
        "star": (
            f'<polygon points="50,12 61,38 88,38 66,55 74,84 50,67 26,84 34,55 12,38 39,38" '
            f'fill="{f(P["ochre_light"])}" stroke="{st}" stroke-width="{sw}" stroke-linejoin="round"/>'
        ),
    }

    return icons.get(name, icons["sprout"])


def place_icon(name: str, x: float, y: float, size: float, outline: bool = False) -> str:
    return f'<g transform="translate({x:.1f},{y:.1f}) scale({size/100:.4f})">{icon_svg(name, outline=outline)}</g>'
