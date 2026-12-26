import json, os
ROOT = r"D:\RevolutionEcchs_GitHub_Deploy"
shell_p = os.path.join(ROOT, "technye_shell.js")
s = open(shell_p, "r", encoding="utf-8").read()
anchor = '{ href: "norea_feed_translator_desk.html", label: "FEED + 26-LANG TRANSLATOR" }'
add = anchor + ',\n    { href: "anthro_join.html", label: "ANTHRO-PC GATE" },\n    { href: "norea_lantern_sim.html", label: "NOREA LANTERN" },\n    { href: "public_commons_reader.html", label: "PUBLIC COMMONS" },\n    { href: "starship_no_limits_bible.html", label: "STARSHIP BIBLE" }'
if "anthro_join.html" not in s and anchor in s:
    open(shell_p, "w", encoding="utf-8").write(s.replace(anchor, add, 1))
    print("UPDATED: technye_shell.js")
