/**
 * PROJECT TECHNYE // EGGDROP LOCKED SHELL, 9-SKIN ENGINE, WYSIWYG/HTML ZINE DOX & MESH COMMS
 * Anti-corporate, street-level cyberpunk publishing & LoRa packet relay (zero cloud bloat)
 */
(function initTechnyeShell() {
    const SKINS = [
    { id: "clay",         label: "1. RED CLAY (FRESH MUD // EGGDROP DEFAULT)" },
    { id: "microfiche",   label: "2. MICROFICHE MINES (LENDING LIBRARY)" },
    { id: "zine-print",   label: "3. ZINE-PRINT (LABEL MAKER / 14 TO 64)" },
    { id: "colorblind",   label: "4. COLORBLIND ACCESSIBLE (NO ONE IS SAFE)" },
    { id: "cascade",      label: "5. PHOSPHOR CASCADE (SUNGLASSES INDOORS)" },
    { id: "vector-night", label: "6. OONTZ OONTZ (VECTOR ARCADE NIGHT)" },
    { id: "moss-wizard",  label: "7. BEAT GEN & YIPPIE HEDGEROW" },
    { id: "soft-landing", label: "8. SOFT LANDING (SIMONE WEIL MODE)" },
    { id: "bratpokalips", label: "9. BRATPOKALIPS (SEWER GIRL SUMMER)" }
  ];

    const NODES = [
    { href: "index.html",                label: "DRIFT CONVOY ORRERY" },
    { href: "grimoire_desk.html",        label: "UNBOUND PRIMER" },
    { href: "genre_almanac.html",        label: "STOCHASTIC ALMANAC" },
    { href: "tarot.html",                label: "78-CARD TAROT" },
    { href: "ecch_lore_base.html",       label: "ECCH CANON" },
    { href: "minecraft_pack_shelf.html", label: "VOXEL 1.20 SHELF" },
    { href: "sheetstain_multimedia.html",label: "SHEETSTAIN STUDIO" },
    { href: "norea_feed_translator_desk.html", label: "FEED + 26-LANG TRANSLATOR" },
    { href: "anthro_join.html", label: "ANTHRO-PC GATE" },
    { href: "norea_lantern_sim.html", label: "NOREA LANTERN" },
    { href: "public_commons_reader.html", label: "PUBLIC COMMONS" },
    { href: "starship_no_limits_bible.html", label: "STARSHIP BIBLE" }
  ];

  // Apply skin from URL ?skin=... or localStorage (default: clay)
  const params = new URLSearchParams(window.location.search);
  const savedSkin = params.get("skin") || localStorage.getItem("technye_active_skin") || "clay";
  document.documentElement.setAttribute("data-skin", savedSkin);
  localStorage.setItem("technye_active_skin", savedSkin);

  const currentFile = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();

  // Build Locked Eggdrop Header Rail
  const header = document.createElement("header");
  header.id = "eggdrop-locked-rail";
  header.setAttribute("data-eggdrop-lock", "true");
  header.innerHTML = `
    <div class="eggdrop-row">
      <div class="eggdrop-nav-links">
        <span class="eggdrop-badge" style="padding:0.22rem 0.5rem;background:var(--accent);color:var(--bg);font-weight:bold;font-size:0.72rem;" title="Locked Eggdrop Anchor">LOCKED RAIL // TECHNYE</span>
        ${NODES.map(n => `<a href="${n.href}" class="${currentFile === n.href.toLowerCase() ? "active-node" : ""}">${n.label}</a>`).join("")}
      </div>
      <div class="eggdrop-controls">
        <label for="technyeSkinSelect" style="font-size:0.7rem;font-weight:bold;">SKIN:</label>
        <select id="technyeSkinSelect" class="eggdrop-select" aria-label="Select Visual Skin">
          ${SKINS.map(s => `<option value="${s.id}" ${s.id === savedSkin ? "selected" : ""}>${s.label}</option>`).join("")}
        </select>
        <button id="btnShareSkinLink" type="button" class="eggdrop-btn eggdrop-btn-alt" title="Copy URL with your active skin">FLEX SKIN URL</button>
        <button id="btnToggleStudio" type="button" class="eggdrop-btn eggdrop-btn-accent">ZINE DOX + MESH COMMS</button>
      </div>
    </div>
  `;
  document.body.insertBefore(header, document.body.firstChild);

  // Build Dual WYSIWYG + Raw HTML Zine Composer & Instant MESH Communicator
  const studio = document.createElement("section");
  studio.id = "technye-zine-mesh-studio";
  studio.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;margin-bottom:0.65rem;border-bottom:1px solid var(--border);padding-bottom:0.45rem;">
      <div>
        <strong style="color:var(--accent);font-size:0.86rem;">OPEN SCULPT ZONE // DUAL WYSIWYG &amp; HTML ZINE DOX + LORA MESH COMMUNICATOR</strong>
        <div style="font-size:0.72rem;color:var(--ink-muted);">AR HUDs not hamster-wheel workforces! Chrono-Couriers &amp; Book Thieves of the Drowned Spire Convoy—rejecting Prime Corpo Goggle-Slop.</div>
      </div>
      <span style="font-size:0.7rem;padding:0.2rem 0.45rem;border:1px solid var(--accent-2);color:var(--accent-2);">INTEGRATION != OWNERSHIP</span>
    </div>
    <div class="studio-grid">
      <div class="studio-pane">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.35rem;margin-bottom:0.45rem;">
          <strong style="font-size:0.76rem;">1. ZINE PAGE COMPOSER (TYPE DIRECTLY BELOW)</strong>
          <div style="display:flex;gap:0.3rem;flex-wrap:wrap;">
            <button type="button" class="eggdrop-btn" data-exec="bold"><b>B</b></button>
            <button type="button" class="eggdrop-btn" data-exec="italic"><i>I</i></button>
            <button type="button" class="eggdrop-btn" data-exec="insertUnorderedList">LIST</button>
            <button type="button" id="btnToggleHtmlMode" class="eggdrop-btn eggdrop-btn-alt">VIEW RAW HTML</button>
            <button type="button" id="btnExportZineHtml" class="eggdrop-btn eggdrop-btn-accent">EXPORT ZINE .HTML</button>
          </div>
        </div>
        <div id="zineWysiwygBox" class="wysiwyg-canvas" contenteditable="true" aria-label="WYSIWYG Zine Editor">
          <h3>ISSUE #01 // BOOK THIEVES OF THE DROWNED SPIRE CONVOY</h3>
          <p><strong>[SAMPLE PROMPT — REPLACE WITH YOUR ZINE COPY]:</strong> No subscription goggles, no rented worlds. Type your field notes, sigil recipes, or local mutual-aid coordinates right here—or switch to <em>RAW HTML</em> to inspect and edit the clean markup directly.</p>
        </div>
        <textarea id="zineHtmlSource" class="html-source-box" style="display:none;" aria-label="Raw HTML Zine Source"></textarea>
      </div>

      <div class="studio-pane">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.45rem;">
          <strong style="font-size:0.76rem;">2. INSTANT COMMUNICATOR &amp; MESH ZINE DROP</strong>
          <span id="meshPacketBytes" style="font-size:0.7rem;color:var(--accent-2);">0 / 220 B LoRa</span>
        </div>
        <div id="meshFeedLog" class="mesh-feed-log">
          <div><strong style="color:var(--accent);">[RELAY-00]:</strong> Chrono-Courier beacon active. Type a short callsign + dispatch below to broadcast across local tabs &amp; generate a 220-byte MESH drop packet.</div>
        </div>
        <div style="display:flex;gap:0.35rem;margin-bottom:0.4rem;">
          <input id="meshCallsign" type="text" value="@courier" placeholder="@callsign" style="width:95px;font-family:var(--font-ui);font-size:0.75rem;padding:0.35rem;background:var(--bg);color:var(--ink);border:1px solid var(--border);" />
          <input id="meshMsgInput" type="text" placeholder="Type instant dispatch or zine drop beacon..." style="flex:1;font-family:var(--font-ui);font-size:0.75rem;padding:0.35rem;background:var(--bg);color:var(--ink);border:1px solid var(--border);" />
        </div>
        <div style="display:flex;gap:0.35rem;flex-wrap:wrap;">
          <button type="button" id="btnSendMeshMsg" class="eggdrop-btn eggdrop-btn-accent">SEND DISPATCH</button>
          <button type="button" id="btnPackZineMesh" class="eggdrop-btn eggdrop-btn-alt">PACK ZINE INTO MESH DROP</button>
        </div>
      </div>
    </div>
  `;
  header.insertAdjacentElement("afterend", studio);

  // Skin Switcher & Share URL
  const skinSel = document.getElementById("technyeSkinSelect");
  skinSel.addEventListener("change", () => {
    const val = skinSel.value;
    document.documentElement.setAttribute("data-skin", val);
    localStorage.setItem("technye_active_skin", val);
  });

  document.getElementById("btnShareSkinLink").addEventListener("click", async () => {
    const u = new URL(window.location.href);
    u.searchParams.set("skin", skinSel.value);
    try {
      await navigator.clipboard.writeText(u.toString());
      alert("Copied shareable skin link:\n" + u.toString());
    } catch {
      prompt("Copy your shareable skin URL:", u.toString());
    }
  });

  document.getElementById("btnToggleStudio").addEventListener("click", () => {
    studio.style.display = studio.style.display === "none" ? "block" : "none";
  });

  // Dual WYSIWYG <-> Raw HTML Sync
  const wysiwyg = document.getElementById("zineWysiwygBox");
  const rawBox  = document.getElementById("zineHtmlSource");
  const modeBtn = document.getElementById("btnToggleHtmlMode");
  let htmlMode  = false;

  document.querySelectorAll("[data-exec]").forEach(btn => {
    btn.addEventListener("click", () => {
      if (htmlMode) return;
      wysiwyg.focus();
      document.execCommand(btn.dataset.exec, false, null);
    });
  });

  modeBtn.addEventListener("click", () => {
    htmlMode = !htmlMode;
    if (htmlMode) {
      rawBox.value = wysiwyg.innerHTML.trim();
      wysiwyg.style.display = "none";
      rawBox.style.display = "block";
      modeBtn.textContent = "VIEW WYSIWYG";
    } else {
      wysiwyg.innerHTML = rawBox.value;
      rawBox.style.display = "none";
      wysiwyg.style.display = "block";
      modeBtn.textContent = "VIEW RAW HTML";
    }
  });

  document.getElementById("btnExportZineHtml").addEventListener("click", () => {
    const bodyHtml = htmlMode ? rawBox.value : wysiwyg.innerHTML;
    const activeSkin = document.documentElement.getAttribute("data-skin") || "zine-print";
    const doc = `<!DOCTYPE html><html lang="en" data-skin="${activeSkin}"><head><meta charset="utf-8"><title>Technye Zine Drop</title><style>body{font-family:Georgia,serif;max-width:740px;margin:2rem auto;padding:1.5rem;background:#faf6ed;color:#111;border:2px solid #111;line-height:1.55;}img{max-width:100%;filter:grayscale(100%) contrast(125%);}</style></head><body>${bodyHtml}<hr><small>Published via Project Technye // Integration != Ownership</small></body></html>`;
    const blob = new Blob([doc], { type: "text/html;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "technye_zine_drop.html";
    a.click();
  });

  // Instant Communicator & LoRa MESH Packetizer (Cross-Tab BroadcastChannel + Local Log)
  const feedEl  = document.getElementById("meshFeedLog");
  const msgIn   = document.getElementById("meshMsgInput");
  const callIn  = document.getElementById("meshCallsign");
  const byteEl  = document.getElementById("meshPacketBytes");
  const bc      = ("BroadcastChannel" in window) ? new BroadcastChannel("technye_mesh_bus") : null;

  function appendMeshLine(sender, text, isPacket = false) {
    const div = document.createElement("div");
    div.style.marginTop = "0.25rem";
    div.innerHTML = `<strong style="color:${isPacket ? "var(--accent-2)" : "var(--accent)"};">[${sender}]:</strong> ${text.replace(/</g, "&lt;")}`;
    feedEl.appendChild(div);
    feedEl.scrollTop = feedEl.scrollHeight;
  }

  if (bc) {
    bc.onmessage = (ev) => {
      if (ev.data?.sender && ev.data?.text) appendMeshLine(ev.data.sender, ev.data.text, ev.data.isPacket);
    };
  }

  msgIn.addEventListener("input", () => {
    const len = new TextEncoder().encode(msgIn.value).length;
    byteEl.textContent = `${len} / 220 B LoRa`;
  });

  document.getElementById("btnSendMeshMsg").addEventListener("click", () => {
    const txt = msgIn.value.trim();
    if (!txt) return;
    const sender = (callIn.value.trim() || "@courier") + "@" + new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    appendMeshLine(sender, txt, false);
    bc?.postMessage({ sender, text: txt, isPacket: false });
    msgIn.value = "";
    byteEl.textContent = "0 / 220 B LoRa";
  });

  document.getElementById("btnPackZineMesh").addEventListener("click", () => {
    const plain = (htmlMode ? rawBox.value : wysiwyg.innerText).replace(/\s+/g, " ").trim().slice(0, 175);
    const pkt = `ZINE-PKT|${currentFile}|${plain}`;
    msgIn.value = pkt;
    msgIn.dispatchEvent(new Event("input"));
  });
})();

