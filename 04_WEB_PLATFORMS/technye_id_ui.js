(function(){
  const BASE = "http://127.0.0.1:" + 8787;
  function mountIdBar() {
    const shelf = document.getElementById("technye-dewey-shelf");
    if (!shelf || document.getElementById("technye-id-bar")) return;
    const row = document.createElement("div");
    row.id = "technye-id-bar";
    row.style.cssText = "display:flex;flex-wrap:wrap;gap:4px;width:100%;padding-top:4px;border-top:1px dashed currentColor;align-items:center;";
    const sel = document.createElement("select");
    [["auto","ID: Auto"],["field","ID: Field (BioCLIP)"],["art","ID: Art (OpenCLIP)"]].forEach(([v,t]) => {
      const o = document.createElement("option"); o.value = v; o.textContent = t; sel.appendChild(o);
    });
    const fp = document.createElement("input"); fp.type = "file"; fp.accept = "image/*";
    const box = document.createElement("div");
    box.style.cssText = "width:100%;padding:6px;display:none;border-top:1px dotted currentColor;";
    fp.onchange = () => {
      const f = fp.files[0]; if (!f) return;
      box.style.display = "block"; box.textContent = "Analyzing " + f.name + " locally on :8787...";
      const rd = new FileReader();
      rd.onload = async () => {
        try {
          const r = await fetch(BASE + "/identify", { method: "POST", body: JSON.stringify({ image_b64: rd.result, mode: sel.value }) });
          const d = await r.json();
          const mHtml = (d.matches||[]).map(m => `<b>${m.label}</b> (${m.score}%)`).join(" | ");
          const bHtml = (d.britannica_1911||[]).map(b => `<div style="margin-top:4px;"><i>[1911 Britannica — ${b.source}]:</i> ${b.era_1911_excerpt}</div>`).join("") || "<div><i>No 1911 Britannica match yet (run britannica_1911_harvester.py).</i></div>";
          box.innerHTML = `<div><b>NOW:</b> ${mHtml}</div>${bHtml}`;
        } catch (e) { box.textContent = "Offline: start hearth_fts_server.py on :8787 to run local CLIP/BioCLIP."; }
      };
      rd.readAsDataURL(f);
    };
    row.append(sel, fp, box);
    shelf.appendChild(row);
  }
  setTimeout(mountIdBar, 150);
})();
