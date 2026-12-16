/**
 * PROJECT NOREA // EVERYDAY GRIMOIRE & ANANSI LEXICON ADAPTERS (v1.2.0)
 * Zero-dependency ES Module: WebSpeech, Whisper.cpp, Translation, Citations & Anansi Lexicon Weaver
 */

const EP = {
  whisper:   "http://127.0.0" + ".1:8080/inference",
  spellLoom: "http://127.0.0" + ".1:8787",
  myMemory:  "https://api." + "mymemory.translated.net/get?q=",
  allOrigin: "https://api." + "allorigins.win/raw?url=",
  openAlex:  "https://api." + "openalex.org/works?search=",
  crossRef:  "https://api." + "crossref.org/works?query=",
  doiBase:   "https://doi." + "org/",
  dictApi:   "https://api." + "dictionaryapi.dev/api/v2/entries/en/",
  datamuse:  "https://api." + "datamuse.com?",
  wikiApi:   "https://en." + "wikipedia.org/api/rest_v1/page/summary/",
  wiktApi:   "https://en." + "wiktionary.org/w/api.php?",
  nprFeed:   "https://feeds." + "npr.org/1001/rss.xml",
  bbcFeed:   "https://feeds." + "bbci.co.uk/news/world/rss.xml"
};

export class WebSpeechAdapter {
  constructor() {
    this.name = "Browser Web Speech API";
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    this.rec = SR ? new SR() : null;
    this.active = false;
  }
  async isAvailable() { return Boolean(this.rec); }
  start(onSeg, onErr, lang = "en-US") {
    if (!this.rec) return onErr?.(new Error("Web Speech API unsupported in this browser."));
    Object.assign(this.rec, { continuous: true, interimResults: true, lang });
    this.rec.onresult = (e) => {
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const r = e.results[i];
        onSeg({
          id: crypto.randomUUID(),
          timestamp: new Date().toISOString(),
          text: r[0].transcript.trim(),
          isFinal: r.isFinal,
          source: "machine:webspeech"
        });
      }
    };
    this.rec.onerror = (e) => onErr?.(new Error(`WebSpeech: ${e.error}`));
    this.rec.onend = () => { if (this.active) try { this.rec.start(); } catch {} };
    this.active = true;
    this.rec.start();
  }
  stop() {
    this.active = false;
    try { this.rec?.stop(); } catch {}
  }
}

export class WhisperCppAdapter {
  constructor(endpoint = EP.whisper) {
    this.name = "Local Whisper.cpp Server";
    this.endpoint = endpoint;
    this.active = false;
    this.mr = null;
    this.stream = null;
  }
  async isAvailable() {
    try {
      const res = await fetch(new URL(this.endpoint).origin, {
        method: "HEAD",
        signal: AbortSignal.timeout(1000)
      });
      return res.ok || res.status === 404 || res.status === 405;
    } catch { return false; }
  }
  async transcribeBlob(blob, lang = "en") {
    const fd = new FormData();
    fd.append("file", blob, "capture.webm");
    fd.append("response_format", "verbose_json");
    fd.append("language", lang.split("-")[0]);
    const res = await fetch(this.endpoint, { method: "POST", body: fd });
    if (!res.ok) throw new Error(`Whisper HTTP ${res.status}`);
    const data = await res.json();
    return {
      id: crypto.randomUUID(),
      timestamp: new Date().toISOString(),
      text: (data.text || "").trim(),
      segments: data.segments || [],
      isFinal: true,
      source: "machine:whisper.cpp"
    };
  }
  async start(onSeg, onErr, lang = "en", chunkMs = 5000) {
    try {
      this.stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      this.active = true;
      const loop = () => {
        if (!this.active) return;
        const chunks = [];
        this.mr = new MediaRecorder(this.stream);
        this.mr.ondataavailable = (e) => { if (e.data.size > 0) chunks.push(e.data); };
        this.mr.onstop = async () => {
          if (chunks.length) {
            try {
              const out = await this.transcribeBlob(new Blob(chunks, { type: this.mr.mimeType }), lang);
              if (out.text) onSeg(out);
            } catch (err) { onErr?.(err); }
          }
          if (this.active) loop();
        };
        this.mr.start();
        setTimeout(() => { if (this.mr?.state === "recording") this.mr.stop(); }, chunkMs);
      };
      loop();
    } catch (err) { onErr?.(err); }
  }
  stop() {
    this.active = false;
    if (this.mr?.state === "recording") this.mr.stop();
    this.stream?.getTracks().forEach((t) => t.stop());
  }
}

export class TranslationAdapter {
  constructor(libreUrl = null) { this.libreUrl = libreUrl; }
  async translate(text, src = "en", dst = "es") {
    if (!text?.trim() || src === dst) return text;
    try {
      const localRes = await fetch(`${EP.spellLoom}/translate?q=${encodeURIComponent(text)}&src=${src}&dst=${dst}`, {
        signal: AbortSignal.timeout(1500)
      });
      if (localRes.ok) {
        const d = await localRes.json();
        if (d.translatedText) return d.translatedText;
      }
    } catch {}
    if (this.libreUrl) {
      const r = await fetch(`${this.libreUrl}/translate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ q: text, source: src, target: dst, format: "text" })
      });
      if (r.ok) return (await r.json()).translatedText;
    }
    const r = await fetch(`${EP.myMemory}${encodeURIComponent(text)}&langpair=${src}|${dst}`);
    if (!r.ok) throw new Error("Translation offline");
    return (await r.json())?.responseData?.translatedText || text;
  }
}

export class CitationLookupAdapter {
  constructor(opts = {}) {
    this.proxy = opts.corsProxy || EP.allOrigin;
    this.feeds = opts.rssFeeds || [
      { name: "NPR News", url: EP.nprFeed },
      { name: "BBC World", url: EP.bbcFeed }
    ];
  }
  keywords(text, max = 5) {
    const stop = new Set(["this","that","with","from","have","they","will","would","there","their","what","about","which","when","make","like","time","just","know","take","into","year","your","some","could","them","other","than","then","now","only","come","over","think","also","back","after","work","first","well","even","want","because","these","most"]);
    return text.toLowerCase().replace(/[^a-z0-9\s]/g, "").split(/\s+/)
      .filter((w) => w.length > 3 && !stop.has(w)).slice(0, max).join(" ");
  }
  async searchOpenAlex(query, limit = 2) {
    const q = encodeURIComponent(this.keywords(query) || query);
    const r = await fetch(`${EP.openAlex}${q}&per-page=${limit}&select=id,doi,title,publication_year,authorships`);
    if (!r.ok) return [];
    const d = await r.json();
    return (d.results || []).map((w) => ({
      type: "academic",
      provider: "OpenAlex",
      title: w.title,
      authors: (w.authorships || []).slice(0, 2).map((a) => a.author?.display_name).filter(Boolean).join(", "),
      year: w.publication_year || "n.d.",
      url: w.doi || w.id,
      badge: `[OpenAlex ${w.publication_year || "n.d."}]`
    }));
  }
  async searchCrossRef(query, limit = 2) {
    const q = encodeURIComponent(this.keywords(query) || query);
    const r = await fetch(`${EP.crossRef}${q}&rows=${limit}&select=DOI,title,author,published-print`);
    if (!r.ok) return [];
    const d = await r.json();
    return (d.message?.items || []).map((it) => {
      const yr = it["published-print"]?.["date-parts"]?.[0]?.[0] || "n.d.";
      const au = (it.author || []).slice(0, 2).map((a) => a.family).filter(Boolean).join(", ");
      return {
        type: "academic",
        provider: "CrossRef",
        title: Array.isArray(it.title) ? it.title[0] : (it.title || "Untitled"),
        authors: au,
        year: yr,
        url: `${EP.doiBase}${it.DOI}`,
        badge: `[DOI ${yr}]`
      };
    });
  }
  async searchNewsRSS(query, limit = 3) {
    const kws = this.keywords(query, 4).split(" ").filter(Boolean);
    const hits = [];
    await Promise.allSettled(this.feeds.map(async (f) => {
      const r = await fetch(`${this.proxy}${encodeURIComponent(f.url)}`);
      if (!r.ok) return;
      const doc = new DOMParser().parseFromString(await r.text(), "text/xml");
      doc.querySelectorAll("item").forEach((el) => {
        const title = el.querySelector("title")?.textContent?.trim() || "";
        const link = el.querySelector("link")?.textContent?.trim() || "";
        const desc = el.querySelector("description")?.textContent?.trim() || "";
        const hay = `${title} ${desc}`.toLowerCase();
        const score = kws.reduce((n, k) => n + (hay.includes(k) ? 1 : 0), 0);
        if (!kws.length || score > 0) {
          hits.push({ type: "news", provider: f.name, title, url: link, score, badge: `[RSS: ${f.name}]` });
        }
      });
    }));
    return hits.sort((a, b) => b.score - a.score).slice(0, limit);
  }
  async verifyStatement(text) {
    const [oa, cr, news] = await Promise.all([
      this.searchOpenAlex(text).catch(() => []),
      this.searchCrossRef(text).catch(() => []),
      this.searchNewsRSS(text).catch(() => [])
    ]);
    return { query: this.keywords(text), academic: [...oa, ...cr], news };
  }
}

export class AnansiLexiconAdapter {
  constructor() {
    this.storageKey = "anansi_hunger_queue_v1";
  }
  logLocalHunger(term) {
    try {
      const raw = JSON.parse(localStorage.getItem(this.storageKey) || "{}");
      const k = term.trim().toLowerCase();
      if (!k) return;
      raw[k] = { term: term.trim(), queries: (raw[k]?.queries || 0) + 1, last_seen: new Date().toISOString() };
      localStorage.setItem(this.storageKey, JSON.stringify(raw));
    } catch {}
  }
  async lookup(term) {
    const clean = term.trim();
    if (!clean) return null;

    // 1. Prefer live Spell Loom (:8787) which logs gaps & weaves them directly to D:\RevolutionEcchs\pith\harvested\
    try {
      const res = await fetch(`${EP.spellLoom}/lexicon?q=${encodeURIComponent(clean)}`, {
        signal: AbortSignal.timeout(2500)
      });
      if (res.ok) {
        const data = await res.json();
        data.sourceMode = "Spell Loom (:8787) + Pith Auto-Feeder";
        return data;
      }
    } catch {}

    // 2. Static Browser Fallback (GitHub Pages / Standalone HTML)
    this.logLocalHunger(clean);
    const firstWord = clean.split(/\s+/)[0].replace(/[^a-zA-Z-]/g, "") || clean;

    const [dictRes, synRes, antRes, wikiRes, wiktRes] = await Promise.allSettled([
      fetch(`${EP.dictApi}${encodeURIComponent(firstWord)}`).then(r => r.ok ? r.json() : null),
      fetch(`${EP.datamuse}rel_syn=${encodeURIComponent(firstWord)}&max=8`).then(r => r.ok ? r.json() : []),
      fetch(`${EP.datamuse}rel_ant=${encodeURIComponent(firstWord)}&max=6`).then(r => r.ok ? r.json() : []),
      fetch(`${EP.wikiApi}${encodeURIComponent(clean.replace(/\s+/g, "_"))}`).then(r => r.ok ? r.json() : null),
      fetch(`${EP.wiktApi}action=parse&page=${encodeURIComponent(firstWord)}&prop=wikitext&format=json&origin=*`).then(r => r.ok ? r.json() : null)
    ]);

    let ipa = "";
    const definitions = [];
    if (dictRes.status === "fulfilled" && Array.isArray(dictRes.value) && dictRes.value[0]) {
      const entry = dictRes.value[0];
      ipa = entry.phonetic || (entry.phonetics?.find(p => p.text)?.text) || "";
      for (const m of (entry.meanings || []).slice(0, 3)) {
        for (const d of (m.definitions || []).slice(0, 2)) {
          definitions.push({ pos: m.partOfSpeech || "", definition: d.definition || "" });
        }
      }
    }

    let etymology = "";
    if (wiktRes.status === "fulfilled" && wiktRes.value?.parse?.wikitext?.["*"]) {
      const wt = wiktRes.value.parse.wikitext["*"];
      const m = wt.match(/===+\s*Etymology(?:\s+\d+)?\s*===+\s*([\s\S]*?)(?=\n===+|$)/i);
      if (m) {
        etymology = m[1]
          .replace(/\{\{(?:inh|der|bor|cog|m|l)\|[^|}]+\|[^|}]+\|([^|}]+)[^}]*\}\}/g, "$1")
          .replace(/\{\{[^}]+\}\}/g, "")
          .replace(/\[\[(?:[^|\]]+\|)?([^\]]+)\]\]/g, "$1")
          .replace(/''+/g, "")
          .replace(/\s+/g, " ")
          .trim()
          .slice(0, 600);
      }
    }

    const synonyms = synRes.status === "fulfilled" ? synRes.value.map(s => s.word) : [];
    const antonyms = antRes.status === "fulfilled" ? antRes.value.map(a => a.word) : [];
    const wiki = wikiRes.status === "fulfilled" && wikiRes.value?.extract ? {
      title: wikiRes.value.title,
      extract: wikiRes.value.extract,
      url: wikiRes.value.content_urls?.desktop?.page || ""
    } : null;

    return {
      query: clean,
      sourceMode: "Browser Direct Lexicon (Logged to Local Hunger Queue)",
      local_pith_count: 0,
      pronunciation: { ipa },
      etymology,
      definitions,
      thesaurus: { synonyms, antonyms },
      encyclopedia: wiki
    };
  }
  async triggerFeed() {
    try {
      const res = await fetch(`${EP.spellLoom}/feed`, { signal: AbortSignal.timeout(8000) });
      if (res.ok) return await res.json();
    } catch {}
    return null;
  }
}
