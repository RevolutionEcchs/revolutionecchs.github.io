(function () {
  const RING_NODES = [
    { id: "gateway",      label: "WEBRING",      href: "webring_gateway.html",        color: "#00f5d4", role: "GATEWAY" },
    { id: "raft",         label: "CENTRAL RAFT", href: "index.html",                  color: "#00f5d4", role: "BBS HUB" },
    { id: "grimoire",     label: "GRIMOIRE",     href: "grimoire_desk.html",          color: "#4ade80", role: "MAGICK" },
    { id: "archive",      label: "ARCHIVE",      href: "genre_almanac.html",          color: "#4ade80", role: "ALMANAC" },
    { id: "lore",         label: "LORE BASE",    href: "ecch_lore_base.html",         color: "#4ade80", role: "CODEX" },
    { id: "studio",       label: "STUDIO",       href: "sheetstain_multimedia.html",  color: "#ff2a85", role: "ZINES" },
    { id: "tarot",        label: "TAROT 78",     href: "tarot.html",                  color: "#ff2a85", role: "ORACLE" },
    { id: "projects",     label: "PROJECTS",     href: "minecraft_pack_shelf.html",   color: "#facc15", role: "WORLDS" },
    { id: "norea",        label: "NOREA / MESH", href: "norea_mesh_terminal.html",   color: "#facc15", role: "GAME + MESH" }
  ];

  const currentFile = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();
  const currentIndex = Math.max(0, RING_NODES.findIndex(n => n.href.toLowerCase() === currentFile));
  const prevNode = RING_NODES[(currentIndex - 1 + RING_NODES.length) % RING_NODES.length];
  const nextNode = RING_NODES[(currentIndex + 1) % RING_NODES.length];

  const style = document.createElement("style");
  style.textContent = `
    #technye-union-bar {
      position: sticky;
      top: 0;
      left: 0;
      width: 100%;
      z-index: 99999;
      background: #050608;
      border-bottom: 2px solid #00f5d4;
      font-family: 'Consolas', 'Courier New', monospace;
      display: flex;
      align-items: stretch;
      justify-content: space-between;
      flex-wrap: wrap;
      box-shadow: 0 4px 18px rgba(0, 0, 0, 0.85);
    }
    #technye-union-bar * { box-sizing: border-box; }
    .tub-brand {
      display: flex;
      align-items: center;
      padding: 0.55rem 1rem;
      background: #0a0d12;
      color: #00f5d4;
      font-weight: bold;
      font-size: 0.82rem;
      letter-spacing: 1.5px;
      text-decoration: none;
      border-right: 1px solid #1e293b;
      white-space: nowrap;
    }
    .tub-doors {
      flex: 1;
      display: flex;
      align-items: stretch;
      justify-content: space-between;
      min-width: 320px;
    }
    .tub-door {
      flex: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      text-align: center;
      padding: 0.55rem 0.4rem;
      color: #cbd5e1;
      text-decoration: none;
      font-size: 0.78rem;
      font-weight: bold;
      letter-spacing: 0.8px;
      border-right: 1px solid #1e293b;
      border-top: 3px solid transparent;
      transition: background 0.15s ease, color 0.15s ease;
      white-space: nowrap;
    }
    .tub-door:hover {
      background: #111827;
      color: #ffffff;
    }
    .tub-door.active {
      background: #0f172a;
      color: #ffffff;
    }
    .tub-ring-controls {
      display: flex;
      align-items: stretch;
      background: #0a0d12;
    }
    .tub-hop {
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 0.55rem 0.7rem;
      color: #facc15;
      text-decoration: none;
      font-size: 0.75rem;
      font-weight: bold;
      border-left: 1px solid #1e293b;
      cursor: pointer;
      background: transparent;
      border-top: none;
      border-bottom: none;
      border-right: none;
      font-family: inherit;
    }
    .tub-hop:hover {
      background: #facc15;
      color: #050608;
    }
  `;
  document.head.appendChild(style);

  const existing = document.getElementById("technye-union-bar");
  if (existing) existing.remove();

  const nav = document.createElement("nav");
  nav.id = "technye-union-bar";
  nav.setAttribute("aria-label", "TECHNYE Webring Unified Navigation");

  const doorsHtml = RING_NODES.map(n => {
    const isActive = n.href.toLowerCase() === currentFile;
    const borderStyle = isActive ? `border-top-color:${n.color};color:${n.color};` : "";
    return `<a class="tub-door ${isActive ? "active" : ""}" style="${borderStyle}" href="${n.href}" title="${n.role}">${n.label}</a>`;
  }).join("");

  nav.innerHTML = `
    <a class="tub-brand" href="webring_gateway.html">TECHNYE // WEBRING</a>
    <div class="tub-doors">${doorsHtml}</div>
    <div class="tub-ring-controls">
      <a class="tub-hop" href="${prevNode.href}" title="Previous Node: ${prevNode.label}">&larr; PREV</a>
      <button class="tub-hop" type="button" id="tub-random-btn" title="Jump to Random Node">RND</button>
      <a class="tub-hop" href="${nextNode.href}" title="Next Node: ${nextNode.label}">NEXT &rarr;</a>
    </div>
  `;

  document.body.insertBefore(nav, document.body.firstChild);

  document.getElementById("tub-random-btn").addEventListener("click", function () {
    const others = RING_NODES.filter((_, idx) => idx !== currentIndex);
    const pick = others[Math.floor(Math.random() * others.length)];
    window.location.href = pick.href;
  });
})();

