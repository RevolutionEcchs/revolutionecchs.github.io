window.TechnyeSignalBus = window.TechnyeSignalBus || new BroadcastChannel("technye_signal_bus");

window.AnansiFeed = {
  baseUrl: "http://127.0.0.1:8787",
  async loadDigest() {
    const r = await fetch(this.baseUrl + "/api/digest", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({})
    });
    return await r.json();
  },
  async ingest(payload) {
    const r = await fetch(this.baseUrl + "/api/ingest_url", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    return await r.json();
  },
  renderFlipboard(containerId, digest) {
    const el = document.getElementById(containerId);
    if (!el) return;
    if (!Array.isArray(digest) || !digest.length) {
      el.innerHTML = "<div style='color:#8be9fd;font-size:12px;'>No digest entries synced yet.</div>";
      return;
    }
    el.innerHTML = digest.map(d => {
      const esc = s => String(s || "").replace(/[&<>]/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;" }[c]));
      return `<div style="border:1px solid #2874a6;padding:8px;margin-bottom:8px;background:#07192e;">
        <div style="color:#ffe600;font-size:12px;font-weight:bold;">[${esc(d.plat)}] ${esc(d.title)} <span style="color:#50fa7b;">(${esc(d.creator)})</span> <span style="color:#ff2a85;float:right;">${esc(d.role)}</span></div>
        ${d.url ? `<div style="font-size:11px;margin:3px 0;"><a href="${esc(d.url)}" target="_blank" style="color:#00f0ff;">${esc(d.url)}</a></div>` : ""}
        ${d.text ? `<div style="color:#e6e6e6;font-size:12px;white-space:pre-wrap;margin-top:4px;">${esc(d.text)}</div>` : ""}
      </div>`;
    }).join("");
  }
};