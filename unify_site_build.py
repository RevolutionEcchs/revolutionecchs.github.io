import glob, json, os, re

ROOT = r"D:\RevolutionEcchs_GitHub_Deploy"
NEW_NODES = [
    ("anthro_join.html", "ANTHRO-PC GATE"),
    ("norea_lantern_sim.html", "NOREA LANTERN"),
    ("public_commons_reader.html", "PUBLIC COMMONS"),
    ("starship_no_limits_bible.html", "STARSHIP BIBLE"),
]
for path in sorted(glob.glob(os.path.join(ROOT, "*.html"))):
    raw = open(path, "r", encoding="utf-8", errors="ignore").read()
    orig = raw
    raw = re.sub(r'<script[^>]+src=["\']technye_nav\.js["\'][^>]*></script>\s*', '', raw, flags=re.I)
    if "technye_skins.css" not in raw and "</head>" in raw.lower():
        raw = re.sub(r'</head>', '<link rel="stylesheet" href="technye_skins.css" />\n</head>', raw, count=1, flags=re.I)
    if "technye_shell.js" not in raw and "</body>" in raw.lower():
        raw = re.sub(r'</body>', '<script src="technye_shell.js"></script>\n</body>', raw, count=1, flags=re.I)
    if raw != orig:
        open(path, "w", encoding="utf-8").write(raw)
        print("UNIFIED:", os.path.basename(path))
