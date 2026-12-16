(function(){
  const SPOKES = [
    { href: "index.html", label: "CENTRAL RAFT", color: "#38bdf8" },
    { href: "grimoire_desk.html", label: "GRIMOIRE & MAGICKS", color: "#4ade80" },
    { href: "genre_almanac.html", label: "GENRE ALMANAC", color: "#c084fc" },
    { href: "ecch_lore_base.html", label: "ECCH LORE BASE", color: "#f87171" },
    { href: "minecraft_pack_shelf.html", label: "MINECRAFT PACKS", color: "#60a5fa" },
    { href: "sheetstain_multimedia.html", label: "SHEETSTAIN STUDIO", color: "#fbbf24" },
    { href: "tarot.html", label: "78-CARD TAROT", color: "#818cf8" },
    { href: "ring_hub.html", label: "WEBRING HUB", color: "#2dd4bf" }
  ];

  const cur = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  const bar = document.createElement("div");
  bar.id = "technye-unified-nav";
  bar.innerHTML = `
    <style>
      #technye-unified-nav {
        position: sticky; top: 0; z-index: 9999;
        background: rgba(11, 15, 23, 0.96); backdrop-filter: blur(8px);
        border-bottom: 1px solid #2a3441; padding: 8px 14px;
        font-family: Consolas, 'Courier New', monospace; font-size: 11px;
        display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px;
        box-shadow: 0 4px 16px rgba(0,0,0,0.45);
      }
      #technye-unified-nav .tn-brand { color: #f8fafc; font-weight: 800; letter-spacing: 0.06em; display:flex; align-items:center; gap:8px; }
      #technye-unified-nav .tn-links { display: flex; flex-wrap: wrap; gap: 5px; align-items: center; }
      #technye-unified-nav a.tn-link {
        text-decoration: none; padding: 4px 8px; border-radius: 4px;
        background: #161d2b; color: #cbd5e1; border: 1px solid #2d384d;
        transition: all 0.15s ease; font-weight: 700;
      }
      #technye-unified-nav a.tn-link:hover, #technye-unified-nav a.tn-link.active {
        background: #1e293b; color: #ffffff; border-color: var(--accent, #38bdf8);
        box-shadow: 0 0 8px rgba(56, 189, 248, 0.25);
      }
      #technye-unified-nav .tn-meta { color: #64748b; font-size: 10px; }
      #technye-unified-nav .tn-toggle { display:none; background:#1e293b; color:#f8fafc; border:1px solid #475569; padding:4px 8px; border-radius:4px; cursor:pointer; }
      @media (max-width: 780px) {
        #technye-unified-nav .tn-toggle { display:inline-block; }
        #technye-unified-nav .tn-links { display:none; width:100%; flex-direction:column; align-items:stretch; padding-top:6px; }
        #technye-unified-nav .tn-links.open { display:flex; }
      }
    </style>
    <div class="tn-brand">
      <span>TECHNYE // CONSTELLATION</span>
      <button class="tn-toggle" onclick="document.querySelector('#technye-unified-nav .tn-links').classList.toggle('open')">MENU &#9776;</button>
    </div>
    <div class="tn-links">
      ${SPOKES.map(s => `<a class="tn-link ${cur === s.href.toLowerCase() ? 'active' : ''}" style="--accent:${s.color}" href="${s.href}">${s.label}</a>`).join("")}
    </div>
    <div class="tn-meta">INTEGRATION &ne; OWNERSHIP</div>
  `;

  // Remove any legacy inline <nav> injected earlier so there is zero double-header clutter
  const oldInlineNav = document.querySelector("body > nav");
  if (oldInlineNav && oldInlineNav.textContent.includes("TECHNYE RING:")) oldInlineNav.remove();
  document.body.insertBefore(bar, document.body.firstChild);
})();
