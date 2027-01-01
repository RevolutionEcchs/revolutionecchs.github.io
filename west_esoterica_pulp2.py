import os, re, json, time, urllib.request

BASE_DIR = r"D:\RevolutionEcchs\technye_corpus"
ITEMS = [
    ("pulps", 29848, "Astounding_Stories_Jun_1930", "813.08762", "Harry Bates (Ed.)"),
    ("pulps", 30059, "Astounding_Stories_Jul_1930", "813.08762", "Harry Bates (Ed.)"),
    ("pulps", 30166, "Astounding_Stories_Sep_1930", "813.08762", "Harry Bates (Ed.)"),
    ("pulps", 62, "A_Princess_of_Mars_Burroughs", "813.0876", "Edgar Rice Burroughs"),
    ("pulps", 123, "At_the_Earths_Core_Burroughs", "813.0876", "Edgar Rice Burroughs"),
    ("pulps", 765, "The_Moon_Pool_Abraham_Merritt", "813.0876", "Abraham Merritt"),
    ("west_phil", 8438, "Nicomachean_Ethics_Aristotle", "171.3", "Aristotle"),
    ("west_phil", 5827, "Problems_of_Philosophy_Russell", "100", "Bertrand Russell"),
    ("west_phil", 4280, "Critique_of_Pure_Reason_Kant", "193", "Immanuel Kant"),
    ("west_phil", 59, "Discourse_on_the_Method_Descartes", "194", "Rene Descartes"),
    ("west_phil", 3800, "Ethics_Baruch_Spinoza", "199.492", "Baruch Spinoza"),
    ("west_phil", 1998, "Thus_Spake_Zarathustra_Nietzsche", "193", "Friedrich Nietzsche"),
    ("west_phil", 4363, "Beyond_Good_and_Evil_Nietzsche", "193", "Friedrich Nietzsche"),
    ("west_phil", 10615, "Essay_Concerning_Human_Understanding_Locke", "121", "John Locke"),
    ("esoterica", 17305, "Hymns_of_Orpheus_Thomas_Taylor", "292.211", "Orpheus / Thomas Taylor"),
    ("esoterica", 17369, "Eleusinian_and_Bacchic_Mysteries_Taylor", "292.9", "Thomas Taylor"),
    ("esoterica", 5402, "The_Kybalion_Hermetic_Philosophy", "135.45", "Three Initiates"),
    ("esoterica", 14209, "The_Kabbalah_Unveiled_Mathers", "296.16", "S. L. MacGregor Mathers"),
    ("esoterica", 4853, "Comte_de_Gabalis_Rosicrucian", "135.43", "Abbe de Villars"),
    ("esoterica", 14484, "Transcendental_Magic_Eliphas_Levi", "133.43", "Eliphas Levi / A. E. Waite"),
    ("esoterica", 23027, "The_Secret_Doctrine_Vol1_Blavatsky", "299.934", "H. P. Blavatsky")
]

def strip_pg(raw):
    s = re.search(r"\*\*\*\s*START OF (?:THE|THIS) PROJECT GUTENBERG.*?\*\*\*", raw, re.I)
    e = re.search(r"\*\*\*\s*END OF (?:THE|THIS) PROJECT GUTENBERG.*?\*\*\*", raw, re.I)
    body = raw[s.end():e.start()] if (s and e) else raw
    return re.sub(r"\n{3,}", "\n\n", body).strip()
def pull_batch():
    headers = {"User-Agent": "InvisibleCollege-WestEsotericaHarvester/1.0"}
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
