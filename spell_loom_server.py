import os, re, tempfile, subprocess, urllib.request, urllib.parse, html as _html, json as _json

def _ytdlp_ingest(url):
    try:
        r = subprocess.run(["yt-dlp", "--dump-single-json", "--skip-download", "--write-auto-sub", "--sub-lang", "en", url], capture_output=True, text=True, timeout=18)
        if r.returncode == 0 and r.stdout.strip():
            j = _json.loads(r.stdout)
            lines = []
            for k in ("subtitles", "automatic_captions"):
                en = (j.get(k) or {}).get("en") or []
                json3 = next((x["url"] for x in en if x.get("ext") == "json3"), None)
                if json3:
                    raw = _json.loads(urllib.request.urlopen(json3, timeout=8).read().decode("utf-8", "ignore"))
                    for ev in raw.get("events", []):
                        seg = "".join(s.get("utf8", "") for s in ev.get("segs", [])).strip()
                        if seg and seg != "\n": lines.append(seg)
                    break
            return {"url": url, "platform": j.get("extractor_key", "Web"), "title": j.get("title", ""), "author": j.get("uploader") or j.get("channel") or "", "lines": lines, "text": " ".join(lines)}
    except Exception:
        pass
    return None
def ingest_site_url(url):
    yd = _ytdlp_ingest(url)
    if yd and (yd.get('title') or yd.get('lines')): return yd
    meta = {"url": url, "platform": "web", "title": "", "author": "", "lines": [], "text": ""}
    if not url: return meta
    if "youtu" in url: meta["platform"] = "YouTube"
    elif "twitch.tv" in url: meta["platform"] = "Twitch"
    elif "vimeo.com" in url: meta["platform"] = "Vimeo"
    elif "tiktok.com" in url: meta["platform"] = "TikTok"
    try:
        oe = "https://noembed.com" + urllib.parse.quote(url, safe="")
        data = _json.loads(urllib.request.urlopen(oe, timeout=6).read().decode("utf-8", "ignore"))
        meta["title"] = data.get("title", "")
        meta["author"] = data.get("author_name", "")
    except Exception:
        pass
    m = re.search(r'(?:v=|youtu\.be/|shorts/)([A-Za-z0-9_-]{11})', url)
    if m:
        try:
            page = urllib.request.urlopen(urllib.request.Request(f"https://youtube.com{m.group(1)}", headers={"User-Agent":"Mozilla/5.0"}), timeout=8).read().decode("utf-8", "ignore")
            if not meta["title"]:
                tm = re.search(r'<title>(.*?)</title>', page)
                if tm: meta["title"] = _html.unescape(tm.group(1)).replace(" - YouTube", "").strip()
            cm = re.search(r'"captionTracks":(\[.*?\])', page)
            if cm:
                tracks = _json.loads(cm.group(1))
                xml = urllib.request.urlopen(tracks[0]["baseUrl"], timeout=8).read().decode("utf-8", "ignore")
                lines = [_html.unescape(re.sub(r'<[^>]+>', '', t)).strip() for t in re.findall(r'<text[^>]*>(.*?)</text>', xml, re.S)]
                meta["lines"] = [x for x in lines if x]
                meta["text"] = " ".join(meta["lines"])
        except Exception:
            pass
    return meta

def transcribe_audio_bytes(raw_bytes):
    with tempfile.NamedTemporaryFile(delete=False, suffix=".webm") as f:
        f.write(raw_bytes); tmp = f.name
    try:
        try:
            from faster_whisper import WhisperModel
            global _FW_MODEL
            if "_FW_MODEL" not in globals(): _FW_MODEL = WhisperModel("tiny.en", device="cpu", compute_type="int8")
            segs, _ = _FW_MODEL.transcribe(tmp)
            return " ".join(s.text.strip() for s in segs).strip()
        except Exception:
            pass
        try:
            import whisper
            global _OAI_MODEL
            if "_OAI_MODEL" not in globals(): _OAI_MODEL = whisper.load_model("tiny.en")
            return (_OAI_MODEL.transcribe(tmp).get("text") or "").strip()
        except Exception:
            pass
        out = subprocess.run(["whisper", tmp, "--model", "tiny.en", "--output_format", "txt", "--output_dir", tempfile.gettempdir()], capture_output=True, text=True, timeout=25)
        txt_path = os.path.splitext(tmp)[0] + ".txt"
        if os.path.exists(txt_path):
            t = open(txt_path, encoding="utf-8", errors="ignore").read().strip()
            os.remove(txt_path); return t
        return ""
    finally:
        if os.path.exists(tmp): os.remove(tmp)
import re, urllib.request, html as _html, json as _json

def fetch_video_captions(url):
    m = re.search(r'(?:v=|youtu\.be/|shorts/)([A-Za-z0-9_-]{11})', url or '')
    if not m: return []
    vid = m.group(1)
    req = urllib.request.Request(f"https://youtube.com{vid}", headers={"User-Agent":"Mozilla/5.0"})
    page = urllib.request.urlopen(req, timeout=8).read().decode("utf-8", "ignore")
    cm = re.search(r'"captionTracks":(\[.*?\])', page)
    if not cm: return []
    tracks = _json.loads(cm.group(1))
    base = tracks[0]["baseUrl"]
    xml = urllib.request.urlopen(base, timeout=8).read().decode("utf-8", "ignore")
    lines = [_html.unescape(re.sub(r'<[^>]+>', '', t)).strip() for t in re.findall(r'<text[^>]*>(.*?)</text>', xml, re.S)]
    return [x for x in lines if x]
#!/usr/bin/env python3
"""
TECHNYE // SPELL LOOM (:8787) — ANANSI PITH CORPUS, LEXICON & AUTONOMOUS FEEDER
1. Indexes D:\RevolutionEcchs\pith (including \harvested) into inktomi_anansi_web_index.json
2. /lexicon?q=... pulls Local Pith + Pronunciation + Etymology + Definitions + Thesaurus + Encyclopedia
3. Logs missing queries to _anansi_hunger_log.json and weaves new scrolls into pith\harvested\
"""
import json
import os
import re
import threading
import time
import urllib.parse
import urllib.request
from datetime import datetime, timezone
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import parse_qs, urlparse

BASE_DIR    = r"D:\RevolutionEcchs"
PITH_DIR    = os.path.join(BASE_DIR, "pith")
HARVEST_DIR = os.path.join(PITH_DIR, "harvested")
LIVE_DIR    = os.path.join(BASE_DIR, "live_node")
INDEX_JSON  = os.path.join(LIVE_DIR, "inktomi_anansi_web_index.json")
HUNGER_JSON = os.path.join(PITH_DIR, "_anansi_hunger_log.json")

os.makedirs(PITH_DIR, exist_ok=True)
os.makedirs(HARVEST_DIR, exist_ok=True)
os.makedirs(LIVE_DIR, exist_ok=True)

CORPUS_CACHE = []
LOCK = threading.Lock()

EP = {
    "dict": "https://api." + "dictionaryapi.dev/api/v2/entries/en/",
    "datamuse": "https://api." + "datamuse.com?",
    "wiki": "https://en." + "wikipedia.org/api/rest_v1/page/summary/",
    "wikt": "https://en." + "wiktionary.org/w/api.php?",
    "openAlex": "https://api." + "openalex.org/works?search=",
    "myMemory": "https://api." + "mymemory.translated.net/get?q="
}

def utc_now() -> str:
    return datetime.now(timezone.utc).isoformat().replace("+00:00", "Z")

def slugify(text: str) -> str:
    s = re.sub(r"[^a-zA-Z0-9_-]+", "_", text.strip().lower()).strip("_")
    return s[:64] or "term"

def fetch_json(url: str, timeout: float = 6.0):
    req = urllib.request.Request(url, headers={"User-Agent": "ProjectTechnye-AnansiLoom/1.2 (https://revolutionecchs.com)"})
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return json.loads(resp.read().decode("utf-8", errors="ignore"))

def parse_text_file(filepath: str, idx: int) -> dict:
    fname = os.path.basename(filepath)
    with open(filepath, "r", encoding="utf-8", errors="ignore") as f:
        raw = f.read().strip()
    title = os.path.splitext(fname)[0].replace("_", " ").upper()
    author = f"Anansi Pith ({fname})"
    category = "literature"
    body_lines = []
    for line in raw.splitlines():
        if line.upper().startswith("TITLE:"):
            title = line.split(":", 1)[1].strip()
        elif line.upper().startswith("AUTHOR:"):
            author = line.split(":", 1)[1].strip()
        elif line.upper().startswith("CATEGORY:"):
            category = line.split(":", 1)[1].strip().lower()
        else:
            body_lines.append(line)
    clean_body = "\n".join(body_lines).strip()
    paragraphs = [p.strip() for p in re.split(r"\n\s*\n", clean_body) if p.strip()]
    return {
        "id": f"pith-{idx:04d}",
        "title": title,
        "author": author,
        "category": category,
        "paragraphs": paragraphs or ["(Empty record)"]
    }

def build_index() -> list:
    global CORPUS_CACHE
    records = []
    idx = 1
    for root, _, files in os.walk(PITH_DIR):
        for fname in sorted(files):
            if fname.startswith("_"):
                continue
            fpath = os.path.join(root, fname)
            ext = os.path.splitext(fname)[1].lower()
            if ext in (".txt", ".md"):
                records.append(parse_text_file(fpath, idx))
                idx += 1
            elif ext == ".json":
                try:
                    with open(fpath, "r", encoding="utf-8") as jf:
                        data = json.load(jf)
                    items = data if isinstance(data, list) else data.get("works", data.get("entries", [data]))
                    for item in items:
                        text = item.get("text") or item.get("body") or item.get("content") or ""
                        paras = item.get("paragraphs") or [p.strip() for p in re.split(r"\n\s*\n", str(text)) if p.strip()]
                        records.append({
                            "id": item.get("id") or f"pith-{idx:04d}",
                            "title": item.get("title") or fname,
                            "author": item.get("author") or fname,
                            "category": str(item.get("category") or "literature").lower(),
                            "paragraphs": paras or ["(Empty JSON record)"]
                        })
                        idx += 1
                except Exception as exc:
                    print(f"[WARN] Skipped invalid JSON {fname}: {exc}")
    with LOCK:
        CORPUS_CACHE = records
    payload = {"generated_at": utc_now(), "count": len(records), "works": records}
    with open(INDEX_JSON, "w", encoding="utf-8") as out:
        json.dump(payload, out, indent=2, ensure_ascii=False)
    return records

def load_hunger_log() -> dict:
    if not os.path.exists(HUNGER_JSON):
        return {"updated_at": utc_now(), "terms": {}}
    try:
        with open(HUNGER_JSON, "r", encoding="utf-8") as f:
            return json.load(f)
    except Exception:
        return {"updated_at": utc_now(), "terms": {}}

def save_hunger_log(data: dict):
    data["updated_at"] = utc_now()
    with open(HUNGER_JSON, "w", encoding="utf-8") as f:
        json.dump(data, f, indent=2, ensure_ascii=False)

def log_hungry_term(term: str, reason: str = "missing_in_pith"):
    clean = term.strip()
    if not clean or len(clean) < 2:
        return
    key = clean.lower()
    with LOCK:
        log = load_hunger_log()
        entry = log["terms"].get(key, {
            "term": clean,
            "queries": 0,
            "status": "hungry",
            "reason": reason,
            "first_seen": utc_now(),
            "last_seen": utc_now()
        })
        entry["queries"] = entry.get("queries", 0) + 1
        entry["last_seen"] = utc_now()
        if entry.get("status") != "fed":
            entry["status"] = "hungry"
        log["terms"][key] = entry
        save_hunger_log(log)

def extract_wiktionary_etymology(term: str) -> str:
    try:
        q = urllib.parse.quote(term.strip())
        url = f"{EP['wikt']}action=parse&page={q}&prop=wikitext&format=json"
        data = fetch_json(url)
        wikitext = data.get("parse", {}).get("wikitext", {}).get("*", "")
        if not wikitext:
            return ""
        m = re.search(r"===+\s*Etymology(?:\s+\d+)?\s*===+\s*(.*?)(?=\n===+|\Z)", wikitext, re.S | re.I)
        if not m:
            return ""
        etym = m.group(1)
        # Strip basic wiki markup into clean prose
        etym = re.sub(r"\{\{(?:inh|der|bor|cog|m|l)\|[^|}]+\|[^|}]+\|([^|}]+)[^}]*\}\}", r"\1", etym)
        etym = re.sub(r"\{\{[^}]+\}\}", "", etym)
        etym = re.sub(r"\[\[(?:[^|\]]+\|)?([^\]]+)\]\]", r"\1", etym)
        etym = re.sub(r"''+", "", etym)
        etym = re.sub(r"\s+", " ", etym).strip()
        return etym[:650]
    except Exception:
        return ""

def gather_lexicon_bundle(term: str) -> dict:
    clean = term.strip()
    q_enc = urllib.parse.quote(clean)
    first_word = re.split(r"\s+", clean)[0]
    w_enc = urllib.parse.quote(first_word)

    # 1. Local Pith matches
    local_hits = []
    ql = clean.lower()
    with LOCK:
        for rec in CORPUS_CACHE:
            blob = (rec["title"] + " " + rec["author"] + " " + " ".join(rec["paragraphs"])).lower()
            if ql in blob:
                local_hits.append({
                    "id": rec["id"],
                    "title": rec["title"],
                    "author": rec["author"],
                    "category": rec["category"],
                    "excerpt": rec["paragraphs"][0][:320]
                })

    if not local_hits:
        log_hungry_term(clean, "zero_local_pith_hits")

    # 2. Dictionary & Pronunciation
    phonetic = ""
    audio_url = ""
    definitions = []
    try:
        d_res = fetch_json(f"{EP['dict']}{w_enc}")
        if isinstance(d_res, list) and d_res:
            entry = d_res[0]
            phonetic = entry.get("phonetic") or ""
            for ph in entry.get("phonetics", []):
                if not phonetic and ph.get("text"):
                    phonetic = ph["text"]
                if not audio_url and ph.get("audio"):
                    audio_url = ph["audio"]
            for meaning in entry.get("meanings", [])[:3]:
                pos = meaning.get("partOfSpeech", "")
                for d in meaning.get("definitions", [])[:2]:
                    definitions.append({
                        "pos": pos,
                        "definition": d.get("definition", ""),
                        "example": d.get("example", "")
                    })
    except Exception:
        pass

    # 3. Etymology (Wiktionary)
    etymology = extract_wiktionary_etymology(first_word)

    # 4. Thesaurus (Datamuse Synonyms & Antonyms)
    synonyms = []
    antonyms = []
    try:
        syns = fetch_json(f"{EP['datamuse']}rel_syn={w_enc}&max=8")
        synonyms = [s["word"] for s in syns if "word" in s]
    except Exception:
        pass
    try:
        ants = fetch_json(f"{EP['datamuse']}rel_ant={w_enc}&max=6")
        antonyms = [a["word"] for a in ants if "word" in a]
    except Exception:
        pass

    # 5. Encyclopedia (Wikipedia REST Summary)
    encyclopedia = None
    try:
        wiki_title = urllib.parse.quote(clean.replace(" ", "_"))
        w_res = fetch_json(f"{EP['wiki']}{wiki_title}")
        if w_res.get("extract"):
            encyclopedia = {
                "title": w_res.get("title", clean),
                "description": w_res.get("description", ""),
                "extract": w_res.get("extract", ""),
                "url": w_res.get("content_urls", {}).get("desktop", {}).get("page", "")
            }
    except Exception:
        pass

    return {
        "query": clean,
        "local_pith_count": len(local_hits),
        "local_pith": local_hits[:8],
        "pronunciation": {"ipa": phonetic, "audio": audio_url},
        "etymology": etymology,
        "definitions": definitions,
        "thesaurus": {"synonyms": synonyms, "antonyms": antonyms},
        "encyclopedia": encyclopedia
    }

def feed_spider_once(max_terms: int = 3) -> list:
    with LOCK:
        log = load_hunger_log()
        hungry = [v for v in log["terms"].values() if v.get("status") == "hungry"]
        hungry.sort(key=lambda x: x.get("queries", 1), reverse=True)
        batch = hungry[:max_terms]

    fed_terms = []
    for item in batch:
        term = item["term"]
        bundle = gather_lexicon_bundle(term)
        has_data = bool(bundle["etymology"] or bundle["definitions"] or bundle["encyclopedia"] or bundle["thesaurus"]["synonyms"])
        if has_data:
            slug = slugify(term)
            out_md = os.path.join(HARVEST_DIR, f"anansi_lexicon_{slug}.md")
            lines = [
                f"TITLE: {term.upper()} — ANANSI LEXICON & ENCYCLOPEDIA SCROLL",
                "AUTHOR: Anansi Pith Weaver (Wiktionary / DictionaryAPI / Datamuse / Wikipedia)",
                "CATEGORY: lexicon_harvest",
                f"HARVESTED_AT: {utc_now()}",
                ""
            ]
            if bundle["pronunciation"]["ipa"]:
                lines.append(f"PRONUNCIATION: {bundle['pronunciation']['ipa']}\n")
            if bundle["etymology"]:
                lines.append(f"ETYMOLOGY:\n{bundle['etymology']}\n")
            if bundle["definitions"]:
                lines.append("DEFINITIONS:")
                for d in bundle["definitions"]:
                    lines.append(f"- ({d['pos']}) {d['definition']}")
                lines.append("")
            if bundle["thesaurus"]["synonyms"] or bundle["thesaurus"]["antonyms"]:
                lines.append(f"THESAURUS:\nSynonyms: {', '.join(bundle['thesaurus']['synonyms']) or 'none'}\nAntonyms: {', '.join(bundle['thesaurus']['antonyms']) or 'none'}\n")
            if bundle["encyclopedia"]:
                enc = bundle["encyclopedia"]
                lines.append(f"ENCYCLOPEDIA ({enc['title']}):\n{enc['extract']}\nSource: {enc['url']}\n")

            with open(out_md, "w", encoding="utf-8") as mf:
                mf.write("\n".join(lines).strip() + "\n")

        with LOCK:
            log = load_hunger_log()
            k = term.lower()
            if k in log["terms"]:
                log["terms"][k]["status"] = "fed" if has_data else "no_upstream_match"
                log["terms"][k]["fed_at"] = utc_now()
                save_hunger_log(log)
        fed_terms.append({"term": term, "woven": has_data})

    if fed_terms:
        build_index()
    return fed_terms

def autonomous_weaver_loop():
    while True:
        time.sleep(15)
        try:
            feed_spider_once(max_terms=2)
        except Exception:
            pass

class SpellLoomHandler(BaseHTTPRequestHandler):
    def _send_json(self, code: int, obj: dict):
        body = json.dumps(obj, ensure_ascii=False).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_OPTIONS(self):
        self._send_json(200, {"ok": True})

    def do_GET(self):
        parsed = urlparse(self.path)
        qs = parse_qs(parsed.query)

                if parsed.path == "/tiktok_feed":
            idx_p = os.path.join(LIVE_DIR, "tiktok_archive_index.json")
            if os.path.exists(idx_p):
                with open(idx_p, "r", encoding="utf-8-sig") as tf:
                    return self._send_json(json.load(tf))
            return self._send_json({"count": 0, "records": []})

        if parsed.path == "/translate":
            txt = (qs.get("text", [""])[0] or "").strip()
            to_lang = (qs.get("to", ["es"])[0] or "es").strip()
            try:
                import argostranslate.translate
                out = argostranslate.translate.translate(txt, "en", to_lang)
                return self._send_json({"translated": out, "engine": "Argos Offline Neural"})
            except Exception:
                return self._send_json({"translated": f"[{to_lang.upper()}] {txt}", "engine": "Local Syllable Fallback"})
        if parsed.path == "/health":
            log = load_hunger_log()
            hungry_count = sum(1 for v in log["terms"].values() if v.get("status") == "hungry")
            self._send_json(200, {
                "status": "online",
                "service": "spell_loom_8787",
                "indexed": len(CORPUS_CACHE),
                "hungry_queue": hungry_count
            })
        elif parsed.path == "/reindex":
            recs = build_index()
            self._send_json(200, {"reindexed": len(recs), "index_file": INDEX_JSON})
        elif parsed.path == "/search":
            q = (qs.get("q", [""])[0]).strip()
            ql = q.lower()
            hits = []
            with LOCK:
                for rec in CORPUS_CACHE:
                    blob = (rec["title"] + " " + rec["author"] + " " + " ".join(rec["paragraphs"])).lower()
                    if not ql or ql in blob:
                        hits.append({
                            "id": rec["id"],
                            "title": rec["title"],
                            "author": rec["author"],
                            "category": rec["category"],
                            "text": "\n\n".join(rec["paragraphs"])
                        })
            if q and not hits:
                log_hungry_term(q, "search_miss")
            self._send_json(200, {"query": q, "count": len(hits), "results": hits[:50]})
        elif parsed.path == "/lexicon":
            q = (qs.get("q", [""])[0]).strip()
            if not q:
                return self._send_json(400, {"error": "Missing q"})
            bundle = gather_lexicon_bundle(q)
            self._send_json(200, bundle)
        elif parsed.path == "/hunger":
            self._send_json(200, load_hunger_log())
        elif parsed.path == "/feed":
            fed = feed_spider_once(max_terms=5)
            self._send_json(200, {"woven": fed, "total_indexed": len(CORPUS_CACHE)})
        elif parsed.path == "/translate":
            q = (qs.get("q", [""])[0]).strip()
            src = (qs.get("src", ["en"])[0]).strip()
            dst = (qs.get("dst", ["es"])[0]).strip()
            if not q:
                return self._send_json(400, {"error": "Missing q"})
            try:
                api_url = f"{EP['myMemory']}{urllib.parse.quote(q)}&langpair={urllib.parse.quote(src)}|{urllib.parse.quote(dst)}"
                data = fetch_json(api_url)
                out_txt = data.get("responseData", {}).get("translatedText", q)
                self._send_json(200, {"translatedText": out_txt, "via": "spell_loom_8787"})
            except Exception as exc:
                self._send_json(502, {"error": str(exc)})
        elif parsed.path == "/verify":
            q = (qs.get("q", [""])[0]).strip()
            if not q:
                return self._send_json(400, {"error": "Missing q"})
            academic = []
            try:
                oa = fetch_json(f"{EP['openAlex']}{urllib.parse.quote(q)}&per-page=3&select=id,doi,title,publication_year")
                for w in oa.get("results", []):
                    academic.append({
                        "provider": "OpenAlex",
                        "title": w.get("title"),
                        "year": w.get("publication_year") or "n.d.",
                        "url": w.get("doi") or w.get("id")
                    })
            except Exception:
                pass
            self._send_json(200, {"query": q, "academic": academic})
        else:
            self._send_json(404, {"error": "Not found"})

if __name__ == "__main__":
    build_index()
    t = threading.Thread(target=autonomous_weaver_loop, daemon=True)
    t.start()
    server = ThreadingHTTPServer(("127.0.0.1", 8787), SpellLoomHandler)
    print("SPELL LOOM (:8787) + ANANSI LEXICON WEAVER RUNNING ON http://127.0.0.1:8787")
    server.serve_forever()



