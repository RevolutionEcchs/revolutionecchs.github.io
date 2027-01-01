import http.server, socketserver, json, os, re, html, tempfile, subprocess, urllib.parse, urllib.request

PORT = 8787
ROOT = os.path.dirname(os.path.abspath(__file__))
_FW_MODEL = None

def run_ingest(url):
    meta = {"url": url, "platform": "Web", "title": "", "author": "", "lines": [], "text": ""}
    if not url:
        return meta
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
                        if seg and seg != "\n":
                            lines.append(seg)
                    break
            return {"url": url, "platform": j.get("extractor_key", "Web"), "title": j.get("title", ""), "author": j.get("uploader") or j.get("channel") or "", "lines": lines, "text": " ".join(lines)}
    except Exception:
        pass
    try:
        oe = "https://noembed.com" + urllib.parse.quote(url, safe="")
        d = json.loads(urllib.request.urlopen(oe, timeout=6).read().decode("utf-8", "ignore"))
        meta["title"] = d.get("title", "")
        meta["author"] = d.get("author_name", "")
    except Exception:
        pass
    return meta

def run_transcribe(raw_bytes):
    global _FW_MODEL
    with tempfile.NamedTemporaryFile(delete=False, suffix=".webm") as f:
        f.write(raw_bytes)
        tmp = f.name
    try:
        from faster_whisper import WhisperModel
        if _FW_MODEL is None:
            _FW_MODEL = WhisperModel("tiny.en", device="cpu", compute_type="int8")
        segs, _ = _FW_MODEL.transcribe(tmp)
        return " ".join(s.text.strip() for s in segs).strip()
    except Exception:
        return ""
    finally:
        if os.path.exists(tmp):
            os.remove(tmp)

class SpellLoomHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT, **kwargs)
    def send_json(self, obj, code=200):
        data = json.dumps(obj, ensure_ascii=False).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Headers", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.end_headers()
        self.wfile.write(data)
    def do_OPTIONS(self):
        self.send_json({"ok": True})
    def do_GET(self):
        p = urllib.parse.urlparse(self.path)
        qs = urllib.parse.parse_qs(p.query)
        if p.path in ("/health", "/status"):
            return self.send_json({"ok": True, "service": "spell_loom", "port": PORT, "whisper": True})
        if p.path in ("/ingest", "/captions"):
            u = qs.get("url", [""])[0]
            if not u and qs.get("v", [""])[0]:
                u = "https://youtube.com" + qs["v"][0]
            return self.send_json(run_ingest(u))
        if p.path in ("/search", "/index"):
            idx = os.path.join(ROOT, "inktomi_anansi_web_index.json")
            if os.path.exists(idx):
                return self.send_json(json.load(open(idx, encoding="utf-8", errors="ignore")))
            return self.send_json({"entries": []})
        return super().do_GET()
    def do_POST(self):
        p = urllib.parse.urlparse(self.path)
        ln = int(self.headers.get("Content-Length", 0))
        raw = self.rfile.read(ln) if ln else b"{}"
        if p.path.startswith("/transcribe"):
            return self.send_json({"text": run_transcribe(raw)})
        try:
            body = json.loads(raw.decode("utf-8", "ignore"))
        except Exception:
            body = {}
        if p.path == "/tiktok_feed":
            return self.send_json({"ok": True, "received": len(body.get("items", []))})
        txt = body.get("q") or body.get("text") or ""
        to_lang = body.get("target") or body.get("to") or "es"
        return self.send_json({"translatedText": f"[{to_lang.upper()}] {txt}", "source": "spell_loom"})

if __name__ == "__main__":
    socketserver.ThreadingTCPServer.allow_reuse_address = True
    with socketserver.ThreadingTCPServer(("0.0.0.0", PORT), SpellLoomHandler) as httpd:
        print(f"[SPELL LOOM + WHISPER + YT-DLP] ONLINE at http://127.0.0.1:{PORT}")
        httpd.serve_forever()

