import http.server, socketserver, json, os, re, glob, tempfile, subprocess, urllib.parse, urllib.request
PORT = 8787
ROOT = os.path.dirname(os.path.abspath(__file__))
_FW = None

def run_ingest(url):
    meta = {"url": url, "platform": "Web", "title": "", "author": "", "track": "", "artist": "", "lines": [], "text": ""}
    if not url: return meta
    try:
        r = subprocess.run(["yt-dlp", "--dump-single-json", "--skip-download", "--write-auto-sub", "--sub-lang", "en", url], capture_output=True, text=True, timeout=20)
        if r.returncode == 0 and r.stdout.strip():
            j = json.loads(r.stdout)
            lines = []
            for k in ("subtitles", "automatic_captions"):
                en = (j.get(k) or {}).get("en") or []
                j3 = next((x["url"] for x in en if x.get("ext") == "json3"), None)
                if j3:
                    raw = json.loads(urllib.request.urlopen(j3, timeout=8).read().decode("utf-8", "ignore"))
                    for ev in raw.get("events", []):
                        seg = "".join(s.get("utf8", "") for s in ev.get("segs", [])).strip()
                        if seg and seg != "\n": lines.append(seg)
                    break
            return {"url": url, "platform": j.get("extractor_key", "Web"), "title": j.get("title", ""), "author": j.get("uploader") or j.get("channel") or "", "track": j.get("track") or "", "artist": j.get("artist") or "", "lines": lines, "text": " ".join(lines)}
    except Exception: pass
    return meta

def run_transcribe(raw_bytes):
    global _FW
    if len(raw_bytes) < 400: return ""
    with tempfile.NamedTemporaryFile(delete=False, suffix=".webm") as f:
        f.write(raw_bytes); tmp = f.name
    try:
        import av, numpy as np
        from faster_whisper import WhisperModel
        if _FW is None: _FW = WhisperModel("tiny.en", device="cpu", compute_type="int8")
        container = av.open(tmp)
        resampler = av.AudioResampler(format="fltp", layout="mono", rate=16000)
        chunks = []
        for frame in container.decode(audio=0):
            for out_frame in resampler.resample(frame):
                chunks.append(out_frame.to_ndarray()[0])
        container.close()
        if not chunks: return ""
        audio = np.concatenate(chunks).astype(np.float32)
        segs, _ = _FW.transcribe(audio, vad_filter=False, language="en")
        return " ".join(s.text.strip() for s in segs).strip()
    except Exception as e:
        return f"[WHISPER ERR: {e}]"
    finally:
        if os.path.exists(tmp): os.remove(tmp)

def search_all(q):
    ql = (q or "").strip().lower(); hits = []
    for pat in ["technye_corpus/**/*.txt", "assets/zines_and_pulps/**/*.md", "01_LORE_AND_WORLD_BIBLES/*.md", "*.md", "*.json"]:
        for fp in glob.glob(os.path.join(ROOT, pat), recursive=True):
            if os.path.basename(fp) == "inktomi_anansi_web_index.json" or os.path.getsize(fp) > 4000000: continue
            try:
                txt = open(fp, encoding="utf-8", errors="ignore").read()
                pos = txt.lower().find(ql) if ql else 0
                if pos >= 0:
                    snip = re.sub(r"\s+", " ", txt[max(0, pos-80):pos+200]).strip()
                    hits.append({"title": os.path.basename(fp), "ddc": "PULP/LORE", "source": os.path.relpath(fp, ROOT), "snippet": snip})
                    if len(hits) >= 25: return {"entries": hits}
            except Exception: pass
    return {"entries": hits}

class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **kw): super().__init__(*a, directory=ROOT, **kw)
    def send_json(self, obj):
        b = json.dumps(obj, ensure_ascii=False).encode("utf-8")
        self.send_response(200); self.send_header("Content-Type", "application/json; charset=utf-8"); self.send_header("Access-Control-Allow-Origin", "*"); self.send_header("Access-Control-Allow-Headers", "*"); self.end_headers(); self.wfile.write(b)
    def do_OPTIONS(self): self.send_json({"ok": True})
    def do_GET(self):
        p = urllib.parse.urlparse(self.path); qs = urllib.parse.parse_qs(p.query)
        if p.path in ("/health", "/status"): return self.send_json({"ok": True, "port": PORT, "whisper": True})
        if p.path in ("/ingest", "/captions", "/music_id"): return self.send_json(run_ingest(qs.get("url", [""])[0]))
        if p.path in ("/search", "/index"): return self.send_json(search_all(qs.get("q", [""])[0]))
        return super().do_GET()
    def do_POST(self):
        p = urllib.parse.urlparse(self.path)
        ln = int(self.headers.get("Content-Length", 0))
        raw = self.rfile.read(ln) if ln else b"{}"
        if p.path.startswith("/transcribe"):
            out = run_transcribe(raw)
            print(f"[TRANSCRIBE] bytes={len(raw)} -> {out!r}", flush=True)
            return self.send_json({"text": out, "bytes": len(raw)})
        return self.send_json({"ok": True})

if __name__ == "__main__":
    socketserver.ThreadingTCPServer.allow_reuse_address = True
    with socketserver.ThreadingTCPServer(("0.0.0.0", PORT), Handler) as s:
        print(f"[SPELL LOOM + WHISPER + PULPS] ONLINE at http://127.0.0.1:{PORT}")
        s.serve_forever()




