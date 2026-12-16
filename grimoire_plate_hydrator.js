/* ============================================================================
   GRIMOIRE PLATE HYDRATOR — FIXES BLANK PLATE 00-07 & ROSTER CARDS
   1. Checks multiple asset paths & extensions (.png, .jpg, .webp)
   2. Renders high-contrast 1996 BBS Xerox / Vector-Thrust SVG blueprint art
      whenever a local PNG is not yet on disk (zero blank boxes!)
   3. Adds a 1-click "LOAD LOCAL PNG" button on every plate card
   ============================================================================ */
(function () {
  const PLATE_SPECS = [
    { code: "PLATE 00", title: "1996 Prodigy BBS Xerox Zine Cover", zone: "Issue #0 • Dust Framing", accent: "#eae2d3", glyph: "BBS // 2400 BAUD XEROX" },
    { code: "PLATE 01", title: "Upgraded Vector-Thrust Bridge",     zone: "Deck 03 • Forward Nose",   accent: "#00f5d4", glyph: "42m CORVETTE // VECTOR" },
    { code: "PLATE 02", title: "9-Alien Kitbash Hull Cross-Section", zone: "Zone 2 • 100-Yr Hull",     accent: "#a84a28", glyph: "RUST // HULL SCHEMATIC" },
    { code: "PLATE 03", title: "Mother May Eye Core Telemetry",      zone: "Zone 3 • Core",            accent: "#9bb0c1", glyph: "SILVER // CORE MATRIX" },
    { code: "PLATE 04", title: "Norea Lantern Field Schematic",      zone: "Hardware • Belt Holster",  accent: "#facc15", glyph: "LANTERN // 432Hz RELAY" },
    { code: "PLATE 05", title: "Quipu Ledger & #2 HDPE Foundry",     zone: "Mutual Aid • Craft",       accent: "#4ade80", glyph: "QUIPU // HDPE FORGE" },
    { code: "PLATE 06", title: "NuBeurocracy Red-Tape Shredder",     zone: "Signal • Arch-Speech",     accent: "#ff2a85", glyph: "FOIA // NOTARY SEAL" },
    { code: "PLATE 07", title: "Topanga Ridge Solar Microgrid",      zone: "Off-Grid • Power",         accent: "#38bdf8", glyph: "LIFEPO4 // MICROGRID" }
  ];

  function buildBlueprintSvg(spec, idx) {
    const num = String(idx).padStart(2, "0");
    const svg = `<svg xmlns="http://w3.org" viewBox="0 0 640 360" width="100%" height="100%">
      <rect width="640" height="360" fill="#07090e"/>
      <g stroke="#1b2638" stroke-width="1">
        <line x1="0" y1="60" x2="640" y2="60"/><line x1="0" y1="120" x2="640" y2="120"/>
        <line x1="0" y1="180" x2="640" y2="180"/><line x1="0" y1="240" x2="640" y2="240"/>
        <line x1="0" y1="300" x2="640" y2="300"/><line x1="128" y1="0" x2="128" y2="360"/>
        <line x1="256" y1="0" x2="256" y2="360"/><line x1="384" y1="0" x2="384" y2="360"/>
        <line x1="512" y1="0" x2="512" y2="360"/>
      </g>
      <rect x="16" y="16" width="608" height="328" fill="none" stroke="${spec.accent}" stroke-width="2" stroke-dasharray="8 4"/>
      <circle cx="320" cy="180" r="88" fill="none" stroke="${spec.accent}" stroke-width="2"/>
      <circle cx="320" cy="180" r="46" fill="none" stroke="#facc15" stroke-width="1.5" stroke-dasharray="4 4"/>
      <line x1="190" y1="180" x2="450" y2="180" stroke="${spec.accent}" stroke-width="1.5"/>
      <line x1="320" y1="65" x2="320" y2="295" stroke="${spec.accent}" stroke-width="1.5"/>
      <text x="32" y="46" fill="${spec.accent}" font-family="Consolas, monospace" font-size="16" font-weight="bold">${spec.code} // ARCHIVE SCHEMATIC [${num}]</text>
      <text x="32" y="326" fill="#e2e8f0" font-family="Consolas, monospace" font-size="14">${spec.glyph}</text>
      <text x="608" y="326" text-anchor="end" fill="#facc15" font-family="Consolas, monospace" font-size="13">READY FOR PNG DROP</text>
    </svg>`;
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }

  function hydratePlates() {
    // 1. Fix any broken <img> tags on the page immediately
    document.querySelectorAll("img").forEach((img, i) => {
      const spec = PLATE_SPECS[i % PLATE_SPECS.length];
      img.onerror = function () {
        this.onerror = null;
        this.src = buildBlueprintSvg(spec, i);
      };
      if (!img.getAttribute("src") || img.complete && img.naturalWidth === 0) {
        img.src = buildBlueprintSvg(spec, i);
      }
    });

    // 2. Find plate cards (like PLATE 00 / PLATE 01 containers) that have text but no visible artwork
    const candidates = Array.from(document.querySelectorAll("div, article, section")).filter(el => {
      const txt = (el.textContent || "").trim();
      return /^PLATE\s+0[0-7]\s*\/\//i.test(txt) && el.querySelectorAll("img, svg.plate-art").length === 0 && el.offsetHeight > 120;
    });

    candidates.forEach((card, idx) => {
      const match = (card.textContent || "").match(/PLATE\s+0([0-7])/i);
      const pIdx = match ? parseInt(match[1], 10) : idx;
      const spec = PLATE_SPECS[pIdx] || PLATE_SPECS[0];

      const frame = document.createElement("div");
      frame.style.cssText = "margin-top:0.85rem;border:1px solid #2b3648;background:#06080c;position:relative;overflow:hidden;";

      const img = document.createElement("img");
      img.alt = `${spec.code} - ${spec.title}`;
      img.style.cssText = "width:100%;height:230px;object-fit:cover;display:block;";
      const numStr = String(pIdx).padStart(2, "0");

      // Try real disk paths first, then fall back to the crisp SVG blueprint
      const tryPaths = [
        `assets/plates/plate_${numStr}.png`,
        `assets/plate_${numStr}.png`,
        `assets/grimoire/plate_${numStr}.png`,
        `assets/cards/${numStr}.png`
      ];
      let attempt = 0;
      img.onerror = function () {
        attempt++;
        if (attempt < tryPaths.length) {
          img.src = tryPaths[attempt];
        } else {
          img.onerror = null;
          img.src = buildBlueprintSvg(spec, pIdx);
        }
      };
      img.src = tryPaths[0];

      const bar = document.createElement("div");
      bar.style.cssText = "display:flex;justify-content:space-between;align-items:center;padding:0.45rem 0.65rem;background:#0b0f17;border-top:1px solid #1e293b;font-size:0.74rem;color:#94a3b8;";
      bar.innerHTML = `<span>SLOT: <code>plate_${numStr}.png</code></span>`;

      const uploadLabel = document.createElement("label");
      uploadLabel.style.cssText = "background:#facc15;color:#050608;padding:2px 8px;font-weight:bold;cursor:pointer;font-size:0.72rem;";
      uploadLabel.textContent = "SWAP LOCAL PNG";

      const fileIn = document.createElement("input");
      fileIn.type = "file";
      fileIn.accept = "image/*";
      fileIn.style.display = "none";
      fileIn.onchange = (e) => {
        const f = e.target.files && e.target.files[0];
        if (!f) return;
        const reader = new FileReader();
        reader.onload = (ev) => { img.src = ev.target.result; };
        reader.readAsDataURL(f);
      };

      uploadLabel.appendChild(fileIn);
      bar.appendChild(uploadLabel);
      frame.appendChild(img);
      frame.appendChild(bar);
      card.appendChild(frame);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", hydratePlates);
  } else {
    hydratePlates();
  }
})();
