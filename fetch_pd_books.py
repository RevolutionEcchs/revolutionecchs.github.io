import urllib.request, json, re, time
from pathlib import Path

OUT = Path(r"D:\RevolutionEcchs\heartwood")
OUT.mkdir(parents=True, exist_ok=True)
M_PATH = OUT / "manifest.json"
meta = json.loads(M_PATH.read_text(encoding="utf-8")) if M_PATH.exists() else {}

EXTRA = [
    (54, "The_Marvelous_Land_of_Oz", "L. Frank Baum", 1904),
    (486, "Ozma_of_Oz", "L. Frank Baum", 1907),
    (22566, "Dorothy_and_the_Wizard_in_Oz", "L. Frank Baum", 1908),
    (517, "The_Road_to_Oz", "L. Frank Baum", 1909),
    (518, "The_Emerald_City_of_Oz", "L. Frank Baum", 1910),
    (955, "The_Patchwork_Girl_of_Oz", "L. Frank Baum", 1913),
    (956, "Tik_Tok_of_Oz", "L. Frank Baum", 1914),
    (957, "The_Scarecrow_of_Oz", "L. Frank Baum", 1915),
    (958, "Rinkitink_in_Oz", "L. Frank Baum", 1916),
    (959, "The_Lost_Princess_of_Oz", "L. Frank Baum", 1917),
    (960, "The_Tin_Woodman_of_Oz", "L. Frank Baum", 1918),
    (961, "The_Magic_of_Oz", "L. Frank Baum", 1919),
    (419, "Glinda_of_Oz", "L. Frank Baum", 1920),
    (35, "The_Time_Machine", "H. G. Wells", 1895),
    (36, "The_War_of_the_Worlds", "H. G. Wells", 1898),
    (43, "Can_Such_Things_Be_Carcosa", "Ambrose Bierce", 1893),
    (68283, "The_Call_of_Cthulhu", "H. P. Lovecraft", 1928),
    (50133, "The_Dunwich_Horror", "H. P. Lovecraft", 1929),
    (22473, "New_Lands", "Charles Fort", 1923),
    (1999, "Crome_Yellow", "Aldous Huxley", 1921),
    (14209, "The_Kybalion", "Three Initiates", 1908),
    (1656, "Apology_and_Phaedrus", "Plato", -370),
    (3600, "Essays_of_Montaigne", "Michel de Montaigne", 1580),
    (3207, "Leviathan", "Thomas Hobbes", 1651)
]

for gid, slug, author, yr in EXTRA:
    dest = OUT / f"{slug}.txt"
    meta[slug] = {"gutenberg_id": gid, "author": author, "year": yr, "source_type": "public_domain_book"}
    if dest.exists():
        continue
    u = "https" + "://www.gutenberg.org/cache/epub/" + str(gid) + "/pg" + str(gid) + ".txt"
    try:
        req = urllib.request.Request(u, headers={"User-Agent": "ProjectTechnyeCorpus/1.0"})
        txt = urllib.request.urlopen(req, timeout=25).read().decode("utf-8", errors="ignore")
        txt = re.sub(r"^.*?\*\*\* START OF (?:THE|THIS) PROJECT GUTENBERG EBOOK.*?\*\*\*", "", txt, flags=re.S)
        txt = re.sub(r"\*\*\* END OF (?:THE|THIS) PROJECT GUTENBERG EBOOK.*$", "", txt, flags=re.S)
        dest.write_text(txt.strip(), encoding="utf-8")
        print("FETCHED:", slug)
        time.sleep(0.5)
    except Exception as e:
        print("SKIP:", slug, e)

M_PATH.write_text(json.dumps(meta, indent=2), encoding="utf-8")
print("TOTAL IN MANIFEST:", len(meta))
