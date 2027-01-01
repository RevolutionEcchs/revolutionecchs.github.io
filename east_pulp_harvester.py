import os, re, json, time, urllib.request

BASE_DIR = r"D:\RevolutionEcchs\technye_corpus"
ITEMS = [
    ("eastern", 2388, "Bhagavad_Gita_Song_Celestial", "294.5924", "Vyasa / Edwin Arnold"),
    ("eastern", 2017, "The_Dhammapada_Max_Muller", "294.3823", "F. Max Muller"),
    ("eastern", 3283, "The_Upanishads_Paramananda", "294.5921", "Swami Paramananda"),
    ("eastern", 216, "Tao_Teh_King_Laozi_Legge", "299.51482", "Laozi / James Legge"),
    ("eastern", 3330, "Analects_of_Confucius_Legge", "181.112", "Confucius / James Legge"),
    ("eastern", 2400, "Chuang_Tzu_Mystic_Moralist", "299.51482", "Zhuangzi / Herbert Giles"),
    ("eastern", 132, "The_Art_of_War_Sun_Tzu", "355.02", "Sun Tzu / Lionel Giles"),
    ("eastern", 10056, "The_Book_of_Tea_Okakura", "394.12", "Okakura Kakuzo"),
    ("eastern", 5765, "Bushido_Soul_of_Japan_Nitobe", "170.952", "Nitobe Inazo"),
    ("eastern", 24869, "The_Ramayana_of_Valmiki", "891.21", "Valmiki / Ralph Griffith"),
    ("eastern", 7864, "The_Mahabharata_Book_1", "891.21", "Vyasa / Kisari Mohan Ganguli"),
    ("eastern", 10827, "Kwaidan_Japanese_Strange_Tales", "398.20952", "Lafcadio Hearn"),
    ("pulps", 68957, "Weird_Tales_Vol1_No1_Mar_1923", "813.0876", "Edwin Baird (Ed.)"),
    ("pulps", 69054, "Weird_Tales_Vol1_No2_Apr_1923", "813.0876", "Edwin Baird (Ed.)"),
    ("pulps", 29310, "Astounding_Stories_Jan_1930", "813.08762", "Harry Bates (Ed.)"),
    ("pulps", 29768, "Astounding_Stories_May_1930", "813.08762", "Harry Bates (Ed.)"),
    ("pulps", 30124, "Astounding_Stories_Aug_1930", "813.08762", "Harry Bates (Ed.)"),
    ("pulps", 31168, "Astounding_Stories_Jul_1931", "813.08762", "Harry Bates (Ed.)")
]

def strip_pg(raw):
    s = re.search(r"\*\*\*\s*START OF (?:THE|THIS) PROJECT GUTENBERG.*?\*\*\*", raw, re.I)
    e = re.search(r"\*\*\*\s*END OF (?:THE|THIS) PROJECT GUTENBERG.*?\*\*\*", raw, re.I)
    body = raw[s.end():e.start()] if (s and e) else raw
    return re.sub(r"\n{3,}", "\n\n", body).strip()
def pull_batch():
    headers = {"User-Agent": "InvisibleCollege-EasternPulpHarvester/1.0"}
    host = "https://www." + "gutenberg.org"
    seg = "/cache/epub/"
    for sub, pg_id, slug, ddc, author in ITEMS:
        out_dir = os.path.join(BASE_DIR, sub)
        os.makedirs(out_dir, exist_ok=True)
        txt_path = os.path.join(out_dir, f"PG{pg_id}_{slug}.txt")
        meta_path = os.path.join(out_dir, f"PG{pg_id}_{slug}.meta.json")
        if os.path.isfile(txt_path):
            print(f"[SKIP] PG{pg_id}")
            continue
        for fname in (f"pg{pg_id}.txt", f"pg{pg_id}-0.txt"):
            try:
                req = urllib.request.Request(f"{host}{seg}{pg_id}/{fname}", headers=headers)
                raw = urllib.request.urlopen(req, timeout=20).read().decode("utf-8", errors="ignore")
                if len(raw) > 2000:
                    clean = strip_pg(raw)
                    open(txt_path, "w", encoding="utf-8").write(clean)
                    meta = {"title": slug.replace("_", " "), "author": author, "webpage_url": f"{host}/ebooks/{pg_id}", "tags": [f"DDC:{ddc}", f"#{sub}", "#invisiblecollege"]}
                    open(meta_path, "w", encoding="utf-8").write(json.dumps(meta, indent=2))
                    print(f"[OK] [{sub}] PG{pg_id} ({len(clean.split())} words) -> DDC:{ddc}")
                    break
            except Exception as e:
                print(f"[ERR] PG{pg_id}: {e}")
        time.sleep(1.5)

if __name__ == "__main__":
    pull_batch()
    import stream_catcher
    stream_catcher.catch_streams()
