/* assets/technye_global_nav.js
   Injects unified global nav bar, fixes washed-out lens text contrast,
   and auto-resolves case/folder image fallbacks on Cloudflare Pages. */
(function () {
      const NAV_LINKS = [
    { label: "HOME / INDEX", href: "/index.html" },
    { label: "RING HUB", href: "/ring_hub.html" },
    { label: "CORE CORPS", href: "/core_corps_page.html" },
    { label: "THE WIRE", href: "/assets/feed_transcription_board.html" },
    { label: "ARCADE", href: "/bratpokalips_arcade.html" },
    { label: "VOL ZINE", href: "/starship_no_limits_bible.html" },
    { label: "GALLERY", href: "/assets/gallery.html" },
    { label: "LOGO LAB", href: "/revolution_ecchs_logo_generator.html" }
  ];

  function mountGlobalNav() {
    if (document.getElementById("technye-global-nav")) return;

    const currentPath = window.location.pathname.toLowerCase();
    const bar = document.createElement("nav");
    bar.id = "technye-global-nav";
    bar.setAttribute("aria-label", "RevolutionEcchs Global Navigation");

    const linksHtml = NAV_LINKS.map((item) => {
      const isActive =
        currentPath.endsWith(item.href.toLowerCase().split("#")[0]) ||
        (item.href === "/index.html" && (currentPath === "/" || currentPath === ""));
      return `<a href="${item.href}" class="tgn-link ${isActive ? "tgn-active" : ""}">${item.label}</a>`;
    }).join("");

    bar.innerHTML = `
      <div class="tgn-row">${linksHtml}</div>
      <div class="tgn-sub">
        <button type="button" onclick="history.back()" class="tgn-btn">&lt; PREV NODE</button>
        <span class="tgn-status">NODE: ${document.title || "TECHNYE"}</span>
        <button type="button" onclick="window.scrollTo({top:0,behavior:'smooth'})" class="tgn-btn">TOP ^</button>
      </div>
    `;

    document.body.insertBefore(bar, document.body.firstChild);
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

      /* FIX WASHED-OUT TEXT AREAS ACROSS ALL LENSES */
      .card p, .plate-desc, .char-bio, .spec-box, .quote-box,
      [class*="card"] p, [class*="plate"] p, [class*="bio"], [class*="desc"],
      textarea, input {
        color: #111318 !important;
        opacity: 1 !important;
        font-weight: 500;
      }

      /* Dark-mode / Bratpokalips / Night Arcade text protection */
      html[data-flair="brat"] .card p,
      html[data-flair="arcade"] .card p,
      body[data-flair="brat"] .card p,
      body[data-flair="bratpokalips"] .card p,
      body[data-theme="dark"] .card p,
      body.dark-mode .card p {
        color: #f4f6fb !important;
        background-color: rgba(12, 14, 20, 0.92) !important;
      }

      /* Prevent invisible / low-contrast buttons on light or tinted skins */
      button, .btn, .tab-btn, .filter-btn {
        opacity: 1 !important;
        min-height: 28px;
      }
    `;
    document.head.appendChild(style);
  }

  function repairBrokenImages() {
    document.querySelectorAll("img").forEach((img) => {
      img.addEventListener("error", function handler() {
        const orig = img.getAttribute("src") || "";
        if (!orig || img.dataset.retried === "2") return;

        const fileName = orig.split("/").pop();
        if (!img.dataset.retried) {
          img.dataset.retried = "1";
          img.src = "/assets/" + fileName;
        } else if (img.dataset.retried === "1") {
          img.dataset.retried = "2";
          img.src = "/assets/" + fileName.toLowerCase();
        }
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      injectContrastRepair();
      mountGlobalNav();
      repairBrokenImages();
    });
  } else {
    injectContrastRepair();
    mountGlobalNav();
    repairBrokenImages();
  }
})();