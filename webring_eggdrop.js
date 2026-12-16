/* ============================================================================
   TECHNYE // WEBRING — FILL-IN-THE-BLANK EGGDROP CONFIG
   DISPLAY_MODE: "UPFRONT" (full justified top bar) or "DOWNLOW" (compact pill)
   ============================================================================ */
window.EGGDROP_CONFIG = {
  RING_NAME:    "TECHNYE // WEBRING",
  HOME_URL:     "webring_gateway.html",
  TAGLINE:      "INTEGRATION != OWNERSHIP",
  DISPLAY_MODE: "UPFRONT",
  BAR_BG:       "#050608",
  BORDER:       "#00f5d4",

  DOORS: [
    { label: "GATEWAY",      href: "webring_gateway.html",       color: "#00f5d4" },
    { label: "RAFT", href: "index.html",                 color: "#00f5d4" },
    { label: "GRIMOIRE",     href: "grimoire_desk.html",         color: "#4ade80" },
    { label: "ALMANAC",      href: "genre_almanac.html",         color: "#4ade80" },
    { label: "ANANSI",       href: "inktomi_anansi_client.html", color: "#4ade80" },
    { label: "LORE",    href: "ecch_lore_base.html",        color: "#4ade80" },
    { label: "STUDIO",       href: "sheetstain_multimedia.html", color: "#ff2a85" },
    { label: "TAROT 78",     href: "tarot.html",                 color: "#ff2a85" },
    { label: "PROJECTS",     href: "minecraft_pack_shelf.html",  color: "#facc15" },
    { label: "NOREA", href: "norea_mesh_terminal.html",   color: "#facc15" },
    { label: "BBS",   href: "bbs_chat_terminal.html",     color: "#38bdf8" },
    { label: "EGGDROP",      href: "eggdrop_builder.html",       color: "#c084fc" }
  ]
};

(function () {
  const cfg = window.EGGDROP_CONFIG;
  const savedMode = localStorage.getItem("technye_ring_mode");
  let mode = (savedMode === "DOWNLOW" || savedMode === "UPFRONT") ? savedMode : (cfg.DISPLAY_MODE || "UPFRONT");

  const currentFile = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();
  const idx = Math.max(0, cfg.DOORS.findIndex(d => d.href.toLowerCase() === currentFile));
  const prevDoor = cfg.DOORS[(idx - 1 + cfg.DOORS.length) % cfg.DOORS.length];
  const nextDoor = cfg.DOORS[(idx + 1) % cfg.DOORS.length];

  document.querySelectorAll("#technye-union-bar, #technye-downlow-pill, .technye-ring-bar, .ring-nav-legacy").forEach(el => el.remove());

  const styleId = "technye-eggdrop-style";
  let style = document.getElementById(styleId);
  if (!style) {
    style = document.createElement("style");
    style.id = styleId;
    document.head.appendChild(style);
  }

  style.textContent = `
    html { scroll-padding-top: 44px; }
    body.tub-upfront-active { margin-top: 0 !important; padding-top: 42px !important; }
    body.tub-downlow-active { padding-top: 0 !important; }

    #technye-union-bar {
      position: fixed;
      top: 0; left: 0; right: 0;
      width: 100%; height: 42px;
      z-index: 2147483647;
      background: ${cfg.BAR_BG};
      border-bottom: 2px solid ${cfg.BORDER};
      font-family: 'Consolas', 'Courier New', monospace;
      display: grid;
      grid-template-columns: auto 1fr auto;
      align-items: stretch;
      box-shadow: 0 3px 14px rgba(0,0,0,0.85);
      overflow: hidden;
    }
    #technye-union-bar.hidden { display: none !important; }
    #technye-union-bar * { box-sizing: border-box; }

    .tub-brand {
      display: flex; align-items: center; padding: 0 10px;
      background: #0a0d12; color: ${cfg.BORDER};
      font-weight: bold; font-size: 11px; letter-spacing: 1px;
      text-decoration: none; border-right: 1px solid #1e293b; white-space: nowrap;
    }
    .tub-doors {
      display: grid;
      grid-template-columns: repeat(${cfg.DOORS.length}, minmax(0, 1fr));
      align-items: stretch; width: 100%;
    }
    .tub-door {
      display: flex; align-items: center; justify-content: center; text-align: center;
      padding: 0 3px; color: #cbd5e1; text-decoration: none;
      font-size: 10.5px; font-weight: bold; letter-spacing: 0.3px;
      border-right: 1px solid #1e293b; border-top: 3px solid transparent;
      white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
      transition: background 0.12s ease, color 0.12s ease;
    }
    .tub-door:hover, .tub-door:focus-visible { background: #131c2e; color: #ffffff; outline: 1px solid ${cfg.BORDER}; }
    .tub-door.active { background: #0f172a; color: #ffffff; }

    .tub-controls { display: flex; align-items: stretch; background: #0a0d12; }
    .tub-hop {
      display: flex; align-items: center; justify-content: center; padding: 0 8px;
      color: #facc15; text-decoration: none; font-size: 11px; font-weight: bold;
      border: none; border-left: 1px solid #1e293b; background: transparent;
      font-family: inherit; cursor: pointer; white-space: nowrap;
    }
    .tub-hop:hover, .tub-hop:focus-visible { background: #facc15; color: #050608; }

    /* DOWNLOW STEALTH PILL */
    #technye-downlow-pill {
      position: fixed;
      bottom: 12px; right: 12px;
      z-index: 2147483647;
      background: ${cfg.BAR_BG};
      color: ${cfg.BORDER};
      border: 1px solid ${cfg.BORDER};
      font-family: 'Consolas', 'Courier New', monospace;
      font-size: 11px; font-weight: bold;
      padding: 6px 10px;
      display: flex; align-items: center; gap: 8px;
      box-shadow: 0 4px 16px rgba(0,0,0,0.85);
    }
    #technye-downlow-pill.hidden { display: none !important; }
    #technye-downlow-pill button, #technye-downlow-pill a {
      background: transparent; border: 1px solid #1e293b; color: #facc15;
      font-family: inherit; font-size: 10.5px; font-weight: bold;
      padding: 2px 6px; cursor: pointer; text-decoration: none;
    }
    #technye-downlow-pill button:hover, #technye-downlow-pill a:hover {
      background: #facc15; color: #050608;
    }

    @media (max-width: 960px) {
      #technye-union-bar { height: auto; grid-template-columns: 1fr; }
      body.tub-upfront-active { padding-top: 84px !important; }
      .tub-doors { grid-template-columns: repeat(auto-fit, minmax(84px, 1fr)); }
      .tub-door { height: 30px; border-bottom: 1px solid #1e293b; }
      .tub-brand, .tub-controls { height: 30px; justify-content: space-between; }
    }
  `;

  const bar = document.createElement("nav");
  bar.id = "technye-union-bar";
  bar.setAttribute("aria-label", "TECHNYE Unified Webring Navigation");

  const doorsMarkup = cfg.DOORS.map(d => {
    const active = d.href.toLowerCase() === currentFile;
    const st = active ? `border-top-color:${d.color};color:${d.color};` : "";
    return `<a class="tub-door ${active ? "active" : ""}" style="${st}" href="${d.href}" title="${d.label}">${d.label}</a>`;
  }).join("");

  bar.innerHTML = `
    <a class="tub-brand" href="${cfg.HOME_URL}" title="${cfg.TAGLINE}">${cfg.RING_NAME}</a>
    <div class="tub-doors">${doorsMarkup}</div>
    <div class="tub-controls">
      <a class="tub-hop" href="${prevDoor.href}" aria-label="Previous Node" title="Previous: ${prevDoor.label}">&larr;</a>
      <button class="tub-hop" type="button" id="tub-rnd" aria-label="Random Node" title="Random Node">RND</button>
      <a class="tub-hop" href="${nextDoor.href}" aria-label="Next Node" title="Next: ${nextDoor.label}">&rarr;</a>
      <button class="tub-hop" type="button" id="tub-to-downlow" aria-label="Switch to Downlow Compact Mode" title="Collapse to Downlow Corner Pill" style="color:#00f5d4;">DL</button>
    </div>
  `;

  const pill = document.createElement("aside");
  pill.id = "technye-downlow-pill";
  pill.setAttribute("aria-label", "TECHNYE Webring Downlow Dock");
  pill.innerHTML = `
    <span>${cfg.RING_NAME}</span>
    <a href="${prevDoor.href}" title="Previous: ${prevDoor.label}">&larr;</a>
    <button type="button" id="dl-rnd" title="Random Node">RND</button>
    <a href="${nextDoor.href}" title="Next: ${nextDoor.label}">&rarr;</a>
    <button type="button" id="tub-to-upfront" title="Expand Full Justified Bar" style="color:#00f5d4;">UPFRONT &uarr;</button>
  `;

  document.body.prepend(bar);
  document.body.appendChild(pill);

  function applyMode(nextMode) {
    mode = nextMode;
    localStorage.setItem("technye_ring_mode", mode);
    if (mode === "DOWNLOW") {
      bar.classList.add("hidden");
      pill.classList.remove("hidden");
      document.body.classList.remove("tub-upfront-active");
      document.body.classList.add("tub-downlow-active");
    } else {
      pill.classList.add("hidden");
      bar.classList.remove("hidden");
      document.body.classList.remove("tub-downlow-active");
      document.body.classList.add("tub-upfront-active");
    }
  }

  function jumpRandom() {
    const pool = cfg.DOORS.filter((_, i) => i !== idx);
    window.location.href = pool[Math.floor(Math.random() * pool.length)].href;
  }

  document.getElementById("tub-rnd").addEventListener("click", jumpRandom);
  document.getElementById("dl-rnd").addEventListener("click", jumpRandom);
  document.getElementById("tub-to-downlow").addEventListener("click", () => applyMode("DOWNLOW"));
  document.getElementById("tub-to-upfront").addEventListener("click", () => applyMode("UPFRONT"));

  applyMode(mode);
})();


