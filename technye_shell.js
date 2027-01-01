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
    ["index.html", "Eggdrop"],
    ["basilisk_site.html", "Basilisk Hub"],
    ["grimoire_desk.html", "Codex & Grimoire"],
    ["04_WEB_PLATFORMS/avatar_forge/index.html", "Zine & Avatar"],
    ["04_WEB_PLATFORMS/bratpokalips_v07.html", "Bratpokalips"]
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
      a.style.cssText = "padding:5px 10px;text-decoration:none;border-radius:4px;font-weight:700;";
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







// === ONE-CLICK SPELL LOOM / WHISPER LAUNCHER IN UNIFIED TOP BAR ===
(function(){
  function addLoomBtn(){
    const bar=document.getElementById("technye-unified-bar");
    if(!bar||document.getElementById("btnWakeLoom"))return;
    const btn=document.createElement("button");
    btn.id="btnWakeLoom";btn.type="button";btn.className="btn-pri";
    btn.style.cssText="padding:5px 10px;border-radius:4px;font-weight:700;cursor:pointer;font-size:12px;";
    btn.textContent="LOOM :8787 (OFF)";
    btn.onclick=()=>{window.location.href="technye://start-loom";setTimeout(chk,1500);};
    bar.appendChild(btn);
    async function chk(){
      try{await fetch("http://localhost:8787/",{mode:"no-cors"});btn.textContent="LOOM :8787 (ONLINE)";}
      catch(_){btn.textContent="LAUNCH LOOM :8787";}
    }
    chk();setInterval(chk,5000);
  }
  document.readyState==="loading"?document.addEventListener("DOMContentLoaded",addLoomBtn):addLoomBtn();
})();
