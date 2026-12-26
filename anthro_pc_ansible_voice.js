(function () {
  const PANEL_ID = "anthro-pc-ansible-console";
  if (document.getElementById(PANEL_ID)) return;

  const FALLBACK_LINES = [
    { key: "hello", category: "core", language_group: "Spanglish-Klingon", confidence: "invented", display_text: "nuqneH, ¿qué onda?", phonetic_tts: "nook-NEKH, keh OHN-dah?" },
    { key: "scout_water", category: "scouting", language_group: "Lakota", confidence: "attested", display_text: "mní wičhóni / agua limpia", phonetic_tts: "muh-NEE wee-CHOH-nee, AH-gwah LEEM-pyah" },
    { key: "scout_ambush", category: "scouting", language_group: "Spanglish-Klingon", confidence: "invented", display_text: "¡jagh ghoS! ¡Aguas!", phonetic_tts: "jagh ghosh! AH-gwahs!" },
    { key: "oracle_draw", category: "oracle", language_group: "Spanglish-Klingon", confidence: "invented", display_text: "saca la carta / paq'uch", phonetic_tts: "SAH-kah lah KAR-tah, pah-KHOOCH" },
    { key: "oracle_weavers", category: "oracle", language_group: "Technye", confidence: "invented", display_text: "True Weavers / Tejedores", phonetic_tts: "True Weavers, teh-heh-DOH-rehs" },
    { key: "mesh_online", category: "mesh", language_group: "Spanglish-Klingon", confidence: "invented", display_text: "TECH1 activo / De'wI' chu'", phonetic_tts: "tek-OON-oh ahk-TEE-voh, deh-WEE choo" },
    { key: "mesh_low_battery", category: "mesh", language_group: "Spanglish-Klingon", confidence: "invented", display_text: "poca pila / HoS puj", phonetic_tts: "POH-kah PEE-lah, khosh pooj" }
  ];

  let allLines = [];
  let activeCategory = "all";
  let currentLine = null;
  const signalBus = ("BroadcastChannel" in window) ? new BroadcastChannel("technye_signal_bus") : null;

  const panel = document.createElement("section");
  panel.id = PANEL_ID;
  panel.style.cssText = [
    "margin: 12px 0",
    "padding: 12px",
    "border: 1px solid #00f0ff",
    "background: rgba(10, 14, 22, 0.94)",
    "color: #d8e1e8",
    "font-family: 'Courier New', Courier, monospace",
    "box-shadow: 0 0 10px rgba(0, 240, 255, 0.12)"
  ].join(";");

  panel.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;border-bottom:1px dashed #2a3242;padding-bottom:6px;margin-bottom:8px;">
      <strong style="color:#39ff14;letter-spacing:1px;">ANTHRO-PC // 16-LANG ANSIBLE VOICE DECK</strong>
      <span id="ap-ansible-status" style="font-size:0.75rem;color:#ffb000;">LOADING JSON...</span>
    </div>
    <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px;align-items:center;">
      <label for="ap-cat-select" style="font-size:0.8rem;color:#00f0ff;">MODULE:</label>
      <select id="ap-cat-select" style="background:#050608;color:#39ff14;border:1px solid #2a3242;padding:4px 8px;font-family:inherit;">
        <option value="all">ALL MODULES (41)</option>
        <option value="scouting">SCOUTING & TRAIL</option>
        <option value="oracle">BP-78 ORACLE READINGS</option>
        <option value="mesh">LORA MESH & TELEMETRY</option>
        <option value="core">CORE GREETINGS & CANT</option>
      </select>
      <select id="ap-line-select" style="flex:1;min-width:200px;background:#050608;color:#d8e1e8;border:1px solid #2a3242;padding:4px 8px;font-family:inherit;"></select>
    </div>
    <div id="ap-readout" style="background:#050608;border:1px solid #2a3242;padding:8px;margin-bottom:8px;font-size:0.85rem;">
      <div id="ap-meta" style="font-size:0.75rem;color:#00f0ff;margin-bottom:4px;"></div>
      <div id="ap-display" style="font-size:1rem;font-weight:bold;color:#39ff14;"></div>
      <div id="ap-phonetic" style="font-size:0.8rem;color:#ffb000;margin-top:2px;"></div>
    </div>
    <div style="display:flex;flex-wrap:wrap;gap:6px;">
      <button type="button" id="ap-btn-speak" style="background:#181d27;color:#39ff14;border:1px solid #39ff14;padding:6px 10px;cursor:pointer;font-weight:bold;font-family:inherit;">SPEAK LINE</button>
      <button type="button" id="ap-btn-random" style="background:#181d27;color:#ffb000;border:1px solid #ffb000;padding:6px 10px;cursor:pointer;font-weight:bold;font-family:inherit;">RANDOM IN MODULE</button>
      <button type="button" id="ap-btn-bus" style="background:#181d27;color:#00f0ff;border:1px solid #00f0ff;padding:6px 10px;cursor:pointer;font-weight:bold;font-family:inherit;">RELAY TO SIDE B</button>
    </div>
  `;

  const anchor = document.querySelector("#NODE_IDENTITY, .card, main, header") || document.body;
  if (anchor === document.body) {
    document.body.prepend(panel);
  } else {
    anchor.insertAdjacentElement("afterend", panel);
  }

  const statusEl = document.getElementById("ap-ansible-status");
  const catSelect = document.getElementById("ap-cat-select");
  const lineSelect = document.getElementById("ap-line-select");
  const metaEl = document.getElementById("ap-meta");
  const displayEl = document.getElementById("ap-display");
  const phoneticEl = document.getElementById("ap-phonetic");

  function renderReadout(item) {
    if (!item) return;
    currentLine = item;
    const badgeColor = item.confidence === "attested" ? "#39ff14" : "#ff2a6d";
    metaEl.innerHTML = `[${item.category.toUpperCase()}] ${item.language_group} • <span style="color:${badgeColor};font-weight:bold;">${item.confidence.toUpperCase()}</span>`;
    displayEl.textContent = item.display_text;
    phoneticEl.textContent = `TTS Phonetic: "${item.phonetic_tts}"`;
  }

  function populateDropdown(cat) {
    activeCategory = cat;
    const filtered = (cat === "all") ? allLines : allLines.filter(x => x.category === cat);
    lineSelect.innerHTML = "";
    filtered.forEach((item, idx) => {
      const opt = document.createElement("option");
      opt.value = item.key;
      opt.textContent = `[${item.category.toUpperCase()}] ${item.display_text} (${item.confidence})`;
      lineSelect.appendChild(opt);
      if (idx === 0) renderReadout(item);
    });
  }

  function speakCurrent(relayToBus) {
    if (!currentLine) return;
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(currentLine.phonetic_tts);
      utter.rate = currentLine.confidence === "invented" ? 1.05 : 0.92;
      utter.pitch = currentLine.confidence === "invented" ? 1.08 : 0.96;
      window.speechSynthesis.speak(utter);
    }
    if (relayToBus && signalBus) {
      signalBus.postMessage({
        type: "ANTHRO_PC_ANSIBLE_SPEAK",
        ts: Date.now(),
        payload: currentLine
      });
      statusEl.textContent = `RELAYED: ${currentLine.key}`;
    }
  }

  catSelect.addEventListener("change", (e) => populateDropdown(e.target.value));
  lineSelect.addEventListener("change", (e) => {
    const found = allLines.find(x => x.key === e.target.value);
    if (found) renderReadout(found);
  });

  document.getElementById("ap-btn-speak").addEventListener("click", () => speakCurrent(false));
  document.getElementById("ap-btn-bus").addEventListener("click", () => speakCurrent(true));
  document.getElementById("ap-btn-random").addEventListener("click", () => {
    const pool = (activeCategory === "all") ? allLines : allLines.filter(x => x.category === activeCategory);
    if (!pool.length) return;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    lineSelect.value = pick.key;
    renderReadout(pick);
    speakCurrent(false);
  });

  fetch("ansible_companion_tts_lines.json")
    .then(r => {
      if (!r.ok) throw new Error("HTTP " + r.status);
      return r.json();
    })
    .then(data => {
      allLines = Array.isArray(data) && data.length ? data : FALLBACK_LINES;
      statusEl.textContent = `ONLINE (${allLines.length} LINES)`;
      populateDropdown("all");
    })
    .catch(() => {
      allLines = FALLBACK_LINES;
      statusEl.textContent = "OFFLINE FALLBACK (7 LINES)";
      populateDropdown("all");
    });
})();