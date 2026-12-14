/* assets/technye_global_nav.js
   Deterministic Prev/Next Ring Navigation, High-Contrast Lens Protection,
   and Automatic Image + 16-Bit Sprite Sheet Fallback */
(function () {
  const RING_NODES = [
    { label: "HOME / INDEX", href: "/index.html" },
    { label: "RING HUB", href: "/ring_hub.html" },
    { label: "CORE CORPS", href: "/core_corps_page.html" },
    { label: "THE WIRE", href: "/assets/feed_transcription_board.html" },
    { label: "ARCADE", href: "/bratpokalips_arcade.html" },
    { label: "VOL ZINE", href: "/starship_no_limits_bible.html" },
    { label: "GALLERY", href: "/assets/gallery.html" },
    { label: "LOGO LAB", href: "/revolution_ecchs_logo_generator.html" }
  ];

  function getCurrentNodeIndex() {
    const path = window.location.pathname.toLowerCase();
    const idx = RING_NODES.findIndex((n) => path.endsWith(n.href.toLowerCase()));
    return idx >= 0 ? idx : 0;
  }

  function stepNode(delta) {
    const cur = getCurrentNodeIndex();
    const next = (cur + delta + RING_NODES.length) % RING_NODES.length;
    window.location.href = RING_NODES[next].href;
  }

  function mountGlobalNav() {
    // Remove duplicate old nav bars if present
    document.querySelectorAll("#technye-global-nav").forEach((el) => el.remove());

    const curIdx = getCurrentNodeIndex();
    const bar = document.createElement("nav");
    bar.id = "technye-global-nav";
    bar.setAttribute("aria-label", "RevolutionEcchs Global Navigation");

    const linksHtml = RING_NODES.map((item, i) => {
      return `<a href="${item.href}" class="tgn-link ${i === curIdx ? "tgn-active" : ""}">${item.label}</a>`;
    }).join("");

    bar.innerHTML = `
      <div class="tgn-row">${linksHtml}</div>
      <div class="tgn-sub">
        <button type="button" id="tgn-prev-btn" class="tgn-btn">&lt; PREV NODE</button>
        <span class="tgn-status">NODE ${curIdx + 1}/${RING_NODES.length}: ${RING_NODES[curIdx].label}</span>
        <button type="button" id="tgn-next-btn" class="tgn-btn">NEXT NODE &gt;</button>
      </div>
    `;

    document.body.insertBefore(bar, document.body.firstChild);
    document.getElementById("tgn-prev-btn").addEventListener("click", () => stepNode(-1));
    document.getElementById("tgn-next-btn").addEventListener("click", () => stepNode(1));
  }

  function injectContrastRepair() {
    if (document.getElementById("technye-contrast-fix")) return;
    const style = document.createElement("style");
    style.id = "technye-contrast-fix";
    style.textContent = `
      #technye-global-nav {
        position: sticky;
        top: 0;
        z-index: 99999;
        background: #0b0d12;
        border-bottom: 2px solid #ff2a6d;
        padding: 6px 10px;
        font-family: 'Courier New', Courier, monospace;
        font-size: 12px;
      }
      .tgn-row {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        align-items: center;
        margin-bottom: 4px;
      }
      .tgn-link {
        color: #39ff14;
        text-decoration: none;
        padding: 3px 7px;
        border: 1px solid #2b3344;
        background: #131722;
        font-weight: bold;
        letter-spacing: 0.5px;
      }
      .tgn-link:hover, .tgn-link.tgn-active {
        background: #ff2a6d;
        color: #ffffff !important;
        border-color: #ff2a6d;
      }
      .tgn-sub {
        display: flex;
        justify-content: space-between;
        align-items: center;
        color: #ffb000;
        font-size: 11px;
      }
      .tgn-btn {
        background: #1b2030 !important;
        color: #00f0ff !important;
        border: 1px solid #00f0ff !important;
        padding: 2px 8px !important;
        font-family: inherit;
        font-size: 11px;
        font-weight: bold;
        cursor: pointer;
      }
      .tgn-btn:hover {
        background: #00f0ff !important;
        color: #000000 !important;
      }
      .card p, .plate-desc, .char-bio, .spec-box, .quote-box,
      [class*="card"] p, [class*="plate"] p, [class*="bio"], [class*="desc"],
      textarea, input {
        color: #111318 !important;
        opacity: 1 !important;
        font-weight: 500;
      }
      html[data-flair="brat"] .card p,
      html[data-flair="arcade"] .card p,
      body[data-flair="brat"] .card p,
      body[data-flair="bratpokalips"] .card p,
      body[data-theme="dark"] .card p,
      body.dark-mode .card p {
        color: #f4f6fb !important;
        background-color: rgba(12, 14, 20, 0.92) !important;
      }
      button, .btn, .tab-btn, .filter-btn {
        opacity: 1 !important;
        min-height: 28px;
      }
    `;
    document.head.appendChild(style);
  }

  // Render a procedural 16-bit SNES/Genesis sprite sheet fallback if an image is missing
  function renderSpriteFallback(img) {
    const canvas = document.createElement("canvas");
    canvas.width = 320;
    canvas.height = 180;
    canvas.style.cssText = "width:100%;height:auto;background:#0b0e17;border:1px solid #2b3344;image-rendering:pixelated;display:block;";
    const ctx = canvas.getContext("2d");

    ctx.fillStyle = "#0b0e17";
    ctx.fillRect(0, 0, 320, 180);

    const palettes = [
      ["#39ff14", "#008f11", "#ffffff"],
      ["#ff2a6d", "#7209b7", "#ffe600"],
      ["#00f0ff", "#005f73", "#ff9e00"],
      ["#ffb000", "#9b2226", "#39ff14"]
    ];

    // Draw 8 distinct 16-bit procedural mobs in a 4x2 grid
    for (let idx = 0; idx < 8; idx++) {
      const ox = 24 + (idx % 4) * 74;
      const oy = 22 + Math.floor(idx / 4) * 78;
      const pal = palettes[idx % palettes.length];
      let seed = (idx + 1) * 2654435761;

      for (let y = 0; y < 12; y++) {
        for (let x = 0; x < 6; x++) {
          seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
          const v = (seed >>> 29) & 7;
          if (v > 2) {
            ctx.fillStyle = v > 5 ? pal[0] : v > 3 ? pal[1] : pal[2];
            ctx.fillRect(ox + x * 4, oy + y * 4, 4, 4);
            ctx.fillRect(ox + (11 - x) * 4, oy + y * 4, 4, 4);
          }
        }
      }
      ctx.fillStyle = "#8b9bb4";
      ctx.font = "9px monospace";
      ctx.fillText("MOB_0" + (idx + 1), ox + 2, oy + 58);
    }

    img.replaceWith(canvas);
  }

  function repairBrokenImages() {
    document.querySelectorAll("img").forEach((img) => {
      const handleFail = () => {
        const orig = img.getAttribute("src") || "";
        const fileName = orig.split("/").pop();
        if (!img.dataset.retried && fileName) {
          img.dataset.retried = "1";
          img.src = "/assets/" + fileName;
        } else if (img.dataset.retried === "1" && fileName) {
          img.dataset.retried = "2";
          img.src = "/assets/" + fileName.toLowerCase();
        } else {
          renderSpriteFallback(img);
        }
      };

      // Catch images that already failed BEFORE DOMContentLoaded fired
      if (img.complete && img.naturalWidth === 0) {
        handleFail();
      } else {
        img.addEventListener("error", handleFail);
      }
    });
  }

  function boot() {
    injectContrastRepair();
    mountGlobalNav();
    repairBrokenImages();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();