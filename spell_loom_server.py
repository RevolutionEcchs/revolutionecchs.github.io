#!/usr/bin/env python3


    def do_POST(self):
        parsed = urllib.parse.urlparse(self.path)
        ln = int(self.headers.get("Content-Length", 0))
        raw = self.rfile.read(ln) if ln else b"{}"
        if parsed.path.startswith("/transcribe"):
            txt = _run_transcribe(raw)
            self.send_response(200); self.send_header("Content-Type","application/json"); self.send_header("Access-Control-Allow-Origin","*"); self.end_headers()
            self.wfile.write(json.dumps({"text": txt}).encode()); return
        try: body = json.loads(raw.decode("utf-8", "ignore"))
        except Exception: body = {}
        txt = body.get("q") or body.get("text") or ""
        to_lang = body.get("target") or body.get("to") or "es"
        self.send_response(200); self.send_header("Content-Type","application/json"); self.send_header("Access-Control-Allow-Origin","*"); self.end_headers()
        self.wfile.write(json.dumps({"translatedText": f"[{to_lang.upper()}] {txt}", "source": "spell_loom"}).encode())

if __name__ == "__main__":
    build_index()
    t = threading.Thread(target=autonomous_weaver_loop, daemon=True)
    t.start()
    server = ThreadingHTTPServer(("127.0.0.1", 8787), SpellLoomHandler)
    print("SPELL LOOM (:8787) + ANANSI LEXICON WEAVER RUNNING ON http://127.0.0.1:8787")
    server.serve_forever()


