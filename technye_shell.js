(function(){
  const KEY = "technye_active_skin";
  const SKINS = [
    ["zine-print", "1. Lo-Fi Zine (B&W Minimal)"],
    ["soft-landing", "2. Paper Reader (Calm)"],
    ["clay", "3. Red Clay (Default)"],
    ["colorblind", "4. Colorblind Accessible"],
    ["cascade", "5. Phosphor Cascade"],
    ["microfiche", "6. Microfiche CRT"],
    ["moss-wizard", "7. Beat Gen Grimoire (Gnosis)"],
    ["vector-night", "8. Vector Night"],
    ["bratpokalips", "9. Ribofunk / Bratpokalips"]
  ];
  const NAV = [
    ["index.html", "Eggdrop Entry"], ["basilisk_site.html", "Basilisk Site"],
    ["ecch_lore_base.html", "Lore"],
    ["grimoire_desk.html", "Grimoire"],
    ["tarot.html", "Tarot"],
    ["norea_lantern_sim.html", "Norea Lantern"],
    ["04_WEB_PLATFORMS/avatar_forge/index.html", "Avatar Forge"],
    ["04_WEB_PLATFORMS/eggdrop_basilisk_node.html", "Stream & Meme"],
    ["04_WEB_PLATFORMS/bratpokalips_v07.html", "Play Bratpokalips"]
  ];
  function applySkin(id) {
    const valid = SKINS.some(s => s[0] === id) ? id : "clay";
    document.documentElement.setAttribute("data-skin", valid);
    if (document.body) document.body.setAttribute("data-skin", valid);
    localStorage.setItem(KEY, valid);
  }
  function mountUnifiedBar() {
    if (document.getElementById("technye-unified-bar")) return;
    const inSub = location.pathname.includes("04_WEB_PLATFORMS");
    const depth = location.pathname.includes("avatar_forge") ? "../../" : (inSub ? "../" : "./");
    const bar = document.createElement("nav");
    bar.id = "technye-unified-bar";
    bar.style.cssText = "max-width:1160px;margin:8px auto 12px;padding:8px 12px;display:flex;flex-wrap:wrap;gap:6px;align-items:center;border:2px solid var(--border,#4a3c66);background:var(--panel,#140f24);color:var(--text,#f4f0ff);font:600 13px/1.3 system-ui,sans-serif;";
    NAV.forEach(([href, label]) => {
      const a = document.createElement("a");
      a.href = depth + href; a.textContent = label;
      const pNorm = location.pathname.replace(/\/$/, "/index.html"); const isCur = pNorm.endsWith("/" + href); if (isCur) a.setAttribute("data-active", "1");
      a.style.cssText = `padding:5px 10px;text-decoration:none;border:1px solid var(--border,#4a3c66);border-radius:4px;background:${isCur?"var(--text,#f4f0ff)":"var(--panel-alt,#1d1633)"} !important;color:${isCur?"var(--bg,#090514)":"var(--text,#f4f0ff)"} !important;`;
      bar.appendChild(a);
    });
    const sel = document.createElement("select");
    sel.style.cssText = "margin-left:auto;width:auto;padding:5px 8px;border:1px solid var(--border,#4a3c66);background:var(--panel-alt,#1d1633);color:var(--text,#f4f0ff);font:600 12px system-ui,sans-serif;";
    SKINS.forEach(([v, t]) => { const o = document.createElement("option"); o.value = v; o.textContent = "Theme: " + t; sel.appendChild(o); });
    sel.value = localStorage.getItem(KEY) || "clay";
    sel.onchange = () => applySkin(sel.value);
    bar.appendChild(sel);
    document.body.insertBefore(bar, document.body.firstChild);
    applySkin(sel.value);
  }
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", mountUnifiedBar) : mountUnifiedBar();
})();




