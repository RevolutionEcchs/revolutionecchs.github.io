(function(){
  const BASE = "http://127.0.0.1:" + 8787;
  let staticCache = null;

  async function getStaticIndex() {
    if (staticCache) return staticCache;
    for (const p of ["./inktomi_anansi_web_index.json", "../inktomi_anansi_web_index.json", "../../inktomi_anansi_web_index.json"]) {
      try { const r = await fetch(p); if (r.ok) { staticCache = await r.json(); return staticCache; } } catch (e) {}
    }
    return [];
  }

  function tokenToRegex(tk) {
    const esc = tk.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/\*/g, "[a-z0-9_'-]*");
    const prefix = tk.startsWith("*") ? "" : "(?:^|[^a-z0-9_])";
    const suffix = tk.endsWith("*") ? "" : "(?:$|[^a-z0-9_])";
    return new RegExp(prefix + esc + suffix, "i");
  }

  window.askH = async function(q) {
    const query = (q || "").trim();
    const userCorpus = JSON.parse(localStorage.getItem("technye_user_corpus") || "[]").map((c, i) => ({
      id: "corpus-" + i, title: c.title || c.brand || "Consented Stream Note", codes: "CORPUS " + (c.url || ""), origin: "corpus",
      text: `${c.cc || ""} ${c.bio || ""} ${c.url || ""}`, url: c.url || ""
    }));
    const idx = [...userCorpus, ...(await getStaticIndex())];
    const ddcMatch = /^ddc:([0-9])/i.exec(query);
    if (ddcMatch) {
      const d = ddcMatch[1];
      const rx = new RegExp(`(?:DDC[:\\s-]*|DEWEY[:\\s-]*)${d}[0-9]{2}`, "i");
      const hits = idx.filter(it => rx.test(`${it.codes || ""} ${it.title || ""} ${it.text || ""}`)).slice(0, 30)
        .map(x => ({ doc_id: x.id, title: x.title, codes: x.codes || "", origin: x.origin || "dewey", url: x.url || "", excerpt: (x.text || "").slice(0, 220) }));
      return { query, mode: "dewey-" + d + "00", results: hits, hits };
    }
    if (!query.includes("*")) {
      try { const r = await fetch(BASE + "/?q=" + encodeURIComponent(query)); if (r.ok) return await r.json(); } catch (e) {}
    }
    const rawTks = (query.toLowerCase().match(/[a-z0-9*_.-]+/g) || []).filter(t => !["and","or","not","near"].includes(t));
    const rxs = rawTks.map(tokenToRegex);
    const hits = (rxs.length ? idx.filter(it => { const hay = `${it.title||""} ${it.author||""} ${it.codes||""} ${it.text||""}`; return rxs.every(rx => rx.test(hay)); }) : idx)
      .slice(0, 30).map(x => ({ doc_id: x.id, title: x.title, codes: x.codes || "", origin: x.origin || "offline", url: x.url || "", excerpt: (x.text || "").slice(0, 220) }));
    return { query, mode: "offline", results: hits, hits };
  };

  const DEWEY = [["DDC:000","000 Info"],["DDC:100","100 Mind"],["DDC:200","200 Myth"],["DDC:300","300 Civics"],["DDC:400","400 Lang"],["DDC:500","500 Sci"],["DDC:600","600 Tech"],["DDC:700","700 Arts"],["DDC:800","800 Lit"],["DDC:900","900 Hist"]];

  function mountShelf() {
    if (document.getElementById("technye-dewey-shelf")) return;
    const bar = document.createElement("div"); bar.id = "technye-dewey-shelf";
    bar.style.cssText = "display:flex;flex-wrap:wrap;gap:4px;padding:6px;margin:6px 0;border:1px solid currentColor;font-family:monospace;font-size:12px;";
    const inp = document.createElement("input"); inp.type = "text"; inp.placeholder = "Search DDC:200, wildcard (myth*, *bird*), corpus, or blank...";
    inp.style.cssText = "flex:1;min-width:190px;padding:3px 6px;font-family:monospace;font-size:12px;";
    const go = document.createElement("button"); go.textContent = "SEARCH";
    const out = document.createElement("div"); out.style.cssText = "max-height:240px;overflow-y:auto;padding:6px;font-family:monospace;font-size:12px;border-top:1px dashed currentColor;width:100%;display:none;";

    async function run(q) {
      out.style.display = "block"; out.textContent = "Querying (" + (q || "BROWSE") + ")...";
      const d = await window.askH(q); const rows = d.results || d.hits || [];
      out.innerHTML = rows.length ? rows.map((r, i) => `<div style="margin-bottom:6px;padding-bottom:4px;border-bottom:1px dotted rgba(255,255,255,.15);"><b>[${r.origin}] ${r.title}</b> ${r.codes?`(${r.codes})`:""} ${r.url?`<a href="${r.url}" target="_blank" style="color:#00bda5;">[SOURCE]</a>`:""} <button type="button" class="send-cc-btn" data-idx="${i}" style="padding:1px 5px;font-size:11px;cursor:pointer;">SEND TO [CC]</button><br><small>${r.excerpt||""}</small></div>`).join("") : "No matches.";
      out.querySelectorAll(".send-cc-btn").forEach(b => b.onclick = () => {
        const hit = rows[Number(b.dataset.idx)]; if (!hit) return;
        const ccIn = document.getElementById("ccInput"); if (ccIn) ccIn.value = `${hit.title}: ${hit.excerpt}`.slice(0, 130);
        if (typeof BroadcastChannel !== "undefined") new BroadcastChannel("technye_signal_bus").postMessage({ type: "MEME_SEED", payload: { quote: hit.excerpt || hit.title, title: hit.title, url: hit.url || "" } });
      });
    }

    go.onclick = () => run(inp.value);
    inp.onkeydown = (e) => { if (e.key === "Enter") run(inp.value); };
    bar.append(inp, go);
    DEWEY.forEach(([p, lbl]) => { const b = document.createElement("button"); b.textContent = lbl; b.onclick = () => { inp.value = p; run(p); }; bar.appendChild(b); });
    const cb = document.createElement("button"); cb.textContent = "CATCH";
    cb.onclick = async () => { out.style.display = "block"; try { const r = await fetch(BASE + "/catch"); out.textContent = "Caught: " + (await r.json()).status; } catch (e) { out.textContent = "Offline (start :8787)"; } };
    bar.append(cb, out);
    (document.querySelector("#oracleOutput, #hearthOut, main, body") || document.body).prepend(bar);
  }
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", mountShelf) : mountShelf();
})();



