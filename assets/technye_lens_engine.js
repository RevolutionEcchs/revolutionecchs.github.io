(function() {
  const LENSES = [
    { id: "reader",       label: "READER" },
    { id: "microfiche",   label: "MICROFICHE" },
    { id: "indieweb",     label: "INDIE WEB" },
    { id: "grimoire",     label: "GRIMOIRE" },
    { id: "ribofunk",     label: "RIBOFUNK" },
    { id: "bratpokalips", label: "BRATPOKALIPS" }
  ];

  const style = document.createElement("style");
  style.textContent = `
    /* 01 // READER: Low-intensity soft landing */
    html[data-lens="reader"] body { background: #FAF7F0 !important; background-image: none !important; color: #1F1E1B !important; font-family: Georgia, "Times New Roman", serif !important; font-size: 1.05rem; line-height: 1.75; }
    html[data-lens="reader"] .shell, html[data-lens="reader"] .container { background: #FFFDF9 !important; border: 1px solid #C8C1B4 !important; box-shadow: none !important; max-width: 860px !important; }
    html[data-lens="reader"] .card, html[data-lens="reader"] .plate, html[data-lens="reader"] .bbs-box { background: #FAF7F0 !important; border: 1px solid #D6CFC2 !important; }
    html[data-lens="reader"] .media-box, html[data-lens="reader"] .thumb { max-height: 44px !important; background: #EFECE4 !important; cursor: pointer; position: relative; }
    html[data-lens="reader"] .media-box img, html[data-lens="reader"] .thumb img { opacity: 0.06; transition: opacity 0.2s; }
    html[data-lens="reader"] .media-box::after, html[data-lens="reader"] .thumb::after { content: "[READER MODE: CLICK TO REVEAL PLATE]"; position: absolute; font-family: "Courier New", monospace; font-size: 0.78rem; font-weight: bold; color: #4A423B; }
    html[data-lens="reader"] .media-box.revealed, html[data-lens="reader"] .thumb.revealed { max-height: none !important; }
    html[data-lens="reader"] .media-box.revealed img, html[data-lens="reader"] .thumb.revealed img { opacity: 1; }
    html[data-lens="reader"] .media-box.revealed::after, html[data-lens="reader"] .thumb.revealed::after { content: none; }

    /* 02 // MICROFICHE: Cool slate-blue negative film archive */
    html[data-lens="microfiche"] body { background: #0C1622 !important; background-image: none !important; color: #CBE4F9 !important; font-family: "Courier New", monospace !important; }
    html[data-lens="microfiche"] .shell, html[data-lens="microfiche"] .container { background: #102030 !important; border: 2px solid #5FA8D3 !important; box-shadow: none !important; }
    html[data-lens="microfiche"] .card, html[data-lens="microfiche"] .plate, html[data-lens="microfiche"] .bbs-box { background: #0D1B2A !important; border: 1px solid #41729F !important; }
    html[data-lens="microfiche"] img { filter: contrast(1.12) saturate(0.55) hue-rotate(175deg); }
    html[data-lens="microfiche"] .tag, html[data-lens="microfiche"] .masthead-tag, html[data-lens="microfiche"] button.active { background: #5FA8D3 !important; color: #08121C !important; border-color: #CBE4F9 !important; }

    /* 03 // INDIE WEB: Pre-algorithmic 1996 personal homepage & FidoNet HTML */
    html[data-lens="indieweb"] body { background: #E4E8EC !important; background-image: repeating-linear-gradient(0deg, rgba(0,0,0,0.03) 0px, rgba(0,0,0,0.03) 1px, transparent 1px, transparent 3px) !important; color: #111111 !important; font-family: Verdana, Tahoma, sans-serif !important; }
    html[data-lens="indieweb"] .shell, html[data-lens="indieweb"] .container { background: #FFFFFF !important; border: 3px ridge #808080 !important; box-shadow: none !important; }
    html[data-lens="indieweb"] .card, html[data-lens="indieweb"] .plate, html[data-lens="indieweb"] .bbs-box { background: #F4F6F8 !important; border: 2px groove #999999 !important; }
    html[data-lens="indieweb"] a, html[data-lens="indieweb"] .zone-pill, html[data-lens="indieweb"] .wing-pill { color: #0000EE !important; text-decoration: underline; }
    html[data-lens="indieweb"] .tag, html[data-lens="indieweb"] .masthead-tag, html[data-lens="indieweb"] button.active { background: #000080 !important; color: #FFFF00 !important; }

    /* 04 // GRIMOIRE: Native Dust / Rust / Silver / Blood almanac */

    /* 05 // RIBOFUNK: Bioluminescent wetware, obsidian void, acid-lime & cyan telemetry */
    html[data-lens="ribofunk"] body { background: #060908 !important; background-image: radial-gradient(rgba(57,255,20,0.12) 1px, transparent 0) !important; background-size: 16px 16px !important; color: #D7F9E9 !important; }
    html[data-lens="ribofunk"] .shell, html[data-lens="ribofunk"] .container { background: #0B1210 !important; border: 2px solid #39FF14 !important; box-shadow: 0 0 22px rgba(57,255,20,0.18) !important; }
    html[data-lens="ribofunk"] .card, html[data-lens="ribofunk"] .plate, html[data-lens="ribofunk"] .bbs-box { background: #0E1714 !important; border: 1px solid #00F0FF !important; }
    html[data-lens="ribofunk"] .card-header, html[data-lens="ribofunk"] .plate-head { background: rgba(0,240,255,0.08) !important; color: #39FF14 !important; border-bottom-color: #00F0FF !important; }
    html[data-lens="ribofunk"] .heyoka-note { border-left-color: #39FF14 !important; background: rgba(57,255,20,0.08) !important; color: #9EF01A !important; }
    html[data-lens="ribofunk"] .tag, html[data-lens="ribofunk"] .masthead-tag, html[data-lens="ribofunk"] button.active { background: #39FF14 !important; color: #040706 !important; border-color: #00F0FF !important; }

    /* 06 // BRATPOKALIPS: Maximum image-intense unbranded hyper-zine overload */
    html[data-lens="bratpokalips"] body {
      background: #09050D !important;
      background-image: repeating-linear-gradient(-45deg, rgba(255,42,109,0.14) 0px, rgba(255,42,109,0.14) 8px, rgba(217,255,0,0.08) 8px, rgba(217,255,0,0.08) 16px) !important;
      color: #FFF8E7 !important;
    }
    html[data-lens="bratpokalips"] .shell, html[data-lens="bratpokalips"] .container {
      max-width: 100% !important; background: #12081A !important; border: 4px solid #FF2A6D !important; box-shadow: 10px 10px 0 #D9FF00 !important;
    }
    html[data-lens="bratpokalips"] .grid, html[data-lens="bratpokalips"] .grid-2 { gap: 12px !important; }
    html[data-lens="bratpokalips"] .card, html[data-lens="bratpokalips"] .plate, html[data-lens="bratpokalips"] .bbs-box {
      background: #1A0B26 !important; border: 3px solid #D9FF00 !important; box-shadow: 4px 4px 0 #FF2A6D !important;
    }
    html[data-lens="bratpokalips"] .media-box, html[data-lens="bratpokalips"] .thumb { aspect-ratio: 16 / 11 !important; border-bottom: 3px solid #FF2A6D !important; }
    html[data-lens="bratpokalips"] .media-box img, html[data-lens="bratpokalips"] .thumb img { object-fit: contain !important; padding: 6px; filter: contrast(1.12) saturate(1.22); }
    html[data-lens="bratpokalips"] .card-header, html[data-lens="bratpokalips"] .plate-head { background: #FF2A6D !important; color: #09050D !important; border-bottom: 2px solid #D9FF00 !important; }
    html[data-lens="bratpokalips"] .zone-pill, html[data-lens="bratpokalips"] .wing-pill { background: #D9FF00 !important; color: #09050D !important; font-weight: bold; }
    html[data-lens="bratpokalips"] .heyoka-note { border-left: 5px solid #D9FF00 !important; background: rgba(255,42,109,0.22) !important; color: #FFE66D !important; }
    html[data-lens="bratpokalips"] .tag, html[data-lens="bratpokalips"] .masthead-tag, html[data-lens="bratpokalips"] button.active { background: #D9FF00 !important; color: #09050D !important; border-color: #FF2A6D !important; }

    /* Optical Lens Dock Bar */
    #technye-lens-dock {
      display: flex; flex-wrap: wrap; align-items: center; gap: 6px; padding: 10px 20px;
      border-bottom: 2px solid currentColor; background: rgba(0,0,0,0.08);
    }
    #technye-lens-dock button { font-size: 0.74rem; padding: 4px 8px; white-space: nowrap; cursor: pointer; }
  `;
  document.head.appendChild(style);

  function applyLens(lensId) {
    document.documentElement.setAttribute("data-lens", lensId);
    localStorage.setItem("technye_active_lens", lensId);
    document.querySelectorAll("#technye-lens-dock button").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.lens === lensId);
    });
  }

  window.addEventListener("DOMContentLoaded", () => {
    const target = document.querySelector("header") || document.getElementById("technye-zine-shelf") || document.body.firstElementChild;
    if (target && !document.getElementById("technye-lens-dock")) {
      const dock = document.createElement("div");
      dock.id = "technye-lens-dock";
      dock.innerHTML = `<strong style="font-size:0.78rem; margin-right:4px;">LENS:</strong>` +
        LENSES.map(l => `<button type="button" data-lens="${l.id}">${l.label}</button>`).join("");
      target.insertAdjacentElement("afterend", dock);
      dock.querySelectorAll("button").forEach(btn => {
        btn.addEventListener("click", () => applyLens(btn.dataset.lens));
      });
    }

    document.body.addEventListener("click", (e) => {
      const box = e.target.closest(".media-box, .thumb");
      if (box && document.documentElement.getAttribute("data-lens") === "reader") {
        box.classList.toggle("revealed");
      }
    });

    applyLens(localStorage.getItem("technye_active_lens") || "grimoire");
  });
})();


