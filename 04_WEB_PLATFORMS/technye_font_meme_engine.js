(function(){
  const prefix = location.pathname.includes("/04_WEB_PLATFORMS/") || location.pathname.includes("/assets/") ? "../assets/fonts/" : "assets/fonts/";
  const FONTS = [
    { id: "Impact, Arial Black, sans-serif", name: "Standard Meme (Impact)", file: "" },
    { id: "EcchPrefab", name: "Ecch Prefab (Original)", file: "Ecch_Prefab.ttf" },
    { id: "AurebeshTech", name: "Aurebesh", file: "aurebeshtranslate-regular.ttf" },
    { id: "HylianTech", name: "Hylian", file: "botw-hylian.ttf" },
    { id: "KlingonTech", name: "Klingon", file: "klingon font.ttf" },
    { id: "KryptonianTech", name: "Kryptonian", file: "Kryptonian.ttf" },
    { id: "Kryptonian7Tech", name: "Kryptonian 7", file: "Kryptonian7-Plgd.otf" },
    { id: "RomulanTech", name: "Romulan", file: "romulan-regular-3_ufonts.com.ttf" },
    { id: "VulcanTech", name: "Vulcan Script", file: "Vulcan Script.ttf" }
  ];
  const css = FONTS.filter(f => f.file).map(f => "@font-face{font-family:'" + f.id + "';src:url('" + prefix + encodeURI(f.file) + "');font-display:swap;}").join("\n");
  const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  window.TECHNYE_FONTS = FONTS;
  window.getTechnyeFontConfig = function(){
    try{ return JSON.parse(localStorage.getItem("technye_font_meme_config") || "null") || { fontId: "EcchPrefab", fontName: "Ecch Prefab (Original)", color: "#ffffff", stroke: "#000000", sample: "WE DO NOT BUILD WALLS, WE BUILD TABLES" }; }
    catch(_){ return { fontId: "Impact, Arial Black, sans-serif", fontName: "Standard Meme (Impact)", color: "#ffffff", stroke: "#000000", sample: "" }; }
  };
  window.saveTechnyeFontConfig = function(cfg){
    const merged = Object.assign(window.getTechnyeFontConfig(), cfg, { updatedAt: new Date().toISOString() });
    localStorage.setItem("technye_font_meme_config", JSON.stringify(merged));
    if("BroadcastChannel" in window) new BroadcastChannel("technye_webring_bus").postMessage({ type: "FONT_CONFIG_UPDATED", config: merged });
    return merged;
  };
})();
