/* assets/technye_global_nav.js - Unified Nav, Habitat Height Lock & Contrast Fix */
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

  function injectGlobalFixes() {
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
      .tgn-row { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; margin-bottom: 4px; }
      .tgn-link {
        color: #39ff14; text-decoration: none; padding: 3px 7px;
        border: 1px solid #2b3344; background: #131722; font-weight: bold;
      }
      .tgn-link:hover, .tgn-link.tgn-active { background: #ff2a6d; color: #fff !important; border-color: #ff2a6d; }
      .tgn-sub { display: flex; justify-content: space-between; align-items: center; color: #ffb000; font-size: 11px; }
      .tgn-btn {
        background: #1b2030 !important; color: #00f0ff !important; border: 1px solid #00f0ff !important;
        padding: 2px 8px !important; font-family: inherit; font-size: 11px; font-weight: bold; cursor: pointer;
      }
      .tgn-btn:hover { background: #00f0ff !important; color: #000 !important; }

      /* Hide duplicate legacy REVX top bars so only one global bar renders */
      .revx-top-bar, #revx-ring-bar, nav.ring-nav { display: none !important; }

      /* RESTORE FULL PET HABITAT STAGE HEIGHT & IDLE SPRITE VISIBILITY */
      #habitat-stage, #pet-habitat, .habitat-stage, .pet-habitat, [id*="habitat"] {
        min-height: 155px !important;
        height: 155px !important;
        position: relative !important;
        overflow: hidden !important;
        display: block !important;
        background: linear-gradient(180deg, #07130d 0%, #0d2618 78%, #183d26 79%, #0a1c11 100%) !important;
        border: 2px solid #39ff14 !important;
      }

      /* FIX WASHED-OUT LABELS & TEXT ON LIGHT CARDS */
      label, .control-label, .field-label, .hint-text, small,
      .card p, .plate-desc, .char-bio, .spec-box, .quote-box {
        color: #111318 !important;
        opacity: 1 !important;
      }
      body[data-flair="brat"] label,
      body[data-flair="bratpokalips"] label,
      body[data-theme="dark"] label,
      body.dark-mode label,
      body[data-flair="brat"] .card p,
      body[data-theme="dark"] .card p {
        color: #f4f6fb !important;
      }
    `;
    document.head.appendChild(style);
  }

  // Ensure idle/patrol animation loop runs if habitat sprites exist on Arcade page
  function bootHabitatIdleLoop() {
    const stage = document.querySelector("#habitat-stage, #pet-habitat, .habitat-stage, .pet-habitat, [id*='habitat']");
    if (!stage) return;

    const sprites = stage.querySelectorAll("[class*='pet'], [class*='sprite'], [class*='entity'], canvas, img");
    if (sprites.length === 0) return;

    let t = 0;
    setInterval(() => {
      t += 0.15;
      sprites.forEach((el, idx) => {
        if (el.tagName === "CANVAS" && el.width > 250) return;
        const bob = Math.round(Math.sin(t + idx * 1.4) * 4);
        el.style.transform = `translateY(${bob}px)`;
        el.style.bottom = "18px";
      });
    }, 90);
  }

  function boot() {
    injectGlobalFixes();
    mountGlobalNav();
    bootHabitatIdleLoop();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();