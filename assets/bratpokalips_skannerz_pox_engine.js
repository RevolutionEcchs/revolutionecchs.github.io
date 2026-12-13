/**
 * BRATPOKALIPS // P-O-X & SKANNERZ WORLD ENTITY COMPILER (v1.0)
 * Deterministically compiles any UPC barcode, QR payload, or URL string into a
 * 15-field Bratpokalips world MOB, NPC, or OBJECT sharing the digital pet core bones.
 */
(function (global) {
  const TRIBES = ["ANALOG_STATIC", "CHROME_PAYPHONE", "MIMEO_GRIMOIRE", "CANUPE_CINDER", "ASTRAL_THUNDERBIRD"];
  const PALETTES_16BIT = {
    ANALOG_STATIC:      { name: "SNES CRT Neon",     primary: "#FF2A6D", secondary: "#05D9E8", outline: "#121018" },
    CHROME_PAYPHONE:    { name: "Genesis Steel",     primary: "#9BB0C1", secondary: "#A84A28", outline: "#161412" },
    MIMEO_GRIMOIRE:     { name: "Zine Halftone",     primary: "#EAE2D3", secondary: "#6B2D8F", outline: "#1A1423" },
    CANUPE_CINDER:      { name: "Volcanic Ember",    primary: "#9E1B24", secondary: "#FF9E00", outline: "#140C0C" },
    ASTRAL_THUNDERBIRD: { name: "Kryptonian Gold",   primary: "#FFD60A", secondary: "#00F5D4", outline: "#0B0D14" }
  };

  const POX_PARTS = {
    heads:  ["HEAD_CRT_GREMLIN", "HEAD_BELL_HANDSET", "HEAD_STAPLE_MOTH", "HEAD_CINDER_SKULL"],
    torsos: ["TORSO_VHS_SHELL", "TORSO_COIN_VAULT", "TORSO_ZINE_FOLIO", "TORSO_SLAG_FURNACE"],
    limbs:  ["LIMB_TAPE_TENDRIL", "LIMB_COIL_CORDS", "LIMB_TONER_WINGS", "LIMB_EMBER_PAWS"]
  };

  const NPC_ROLES   = ["ZINE_COURIER", "INVISIBLE_COLLEGE_ARCHIVIST", "SHEETSTAIN_PAWN_BROKER", "HEYOKA_STREET_BARD"];
  const OBJ_TYPES   = ["DREAM_CORRIDOR_PAYPHONE", "SHEETSTAIN_VENDING_CRATE", "MIMEOGRAPH_SAVE_ALTAR", "ARCADE_CABINET_NODE"];
  const MOB_PREFIX  = ["Static", "Bell-Coil", "Halftone", "Slag", "Cipher", "VCR", "Toner", "Ember"];
  const MOB_SUFFIX  = ["Gremlin", "Mimic", "Moth", "Hound", "Spectre", "Crawler", "Imp", "Wisp"];

  // Deterministic 32-bit FNV-1a hash + Mulberry32 PRNG
  function hashString(str) {
    let h = 0x811c9dc5;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 0x01000193);
    }
    return h >>> 0;
  }

  function makeRng(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0; a = a + 0x6D2B79F5 | 0;
      let t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }

  function classifyInput(raw) {
    const s = String(raw || "").trim();
    if (/^[0-9]{8,14}$/.test(s)) return "UPC_BARCODE";
    if (/^https?:\/\//i.test(s)) return "WEB_URL";
    return "QR_OR_TEXT_SEED";
  }

  function compileWorldEntity(rawInput, forcedKind = null) {
    const clean = String(rawInput || "REVOLUTIONECCHS_DEFAULT").trim();
    const inputType = classifyInput(clean);
    const seed = hashString(clean);
    const rng = makeRng(seed);

    // Determine Tribe (UPC prefix rules for barcodes; RNG for URLs/QR)
    let tribe = TRIBES[Math.floor(rng() * TRIBES.length)];
    if (inputType === "UPC_BARCODE") {
      const firstDigit = parseInt(clean[0], 10);
      tribe = TRIBES[Math.floor(firstDigit / 2) % TRIBES.length];
    } else if (/youtube|youtu\.be|tiktok|twitch/i.test(clean)) {
      tribe = "ANALOG_STATIC";
    } else if (/\.edu|\.org|wiki|archive/i.test(clean)) {
      tribe = "MIMEO_GRIMOIRE";
    }

    // Determine Entity Kind: MOB, NPC, or OBJECT
    let entityKind = forcedKind;
    if (!entityKind) {
      const roll = rng();
      if (inputType === "UPC_BARCODE") {
        entityKind = roll < 0.65 ? "MOB" : (roll < 0.90 ? "OBJECT" : "NPC");
      } else if (inputType === "WEB_URL") {
        entityKind = roll < 0.45 ? "NPC" : (roll < 0.80 ? "MOB" : "OBJECT");
      } else {
        entityKind = roll < 0.50 ? "MOB" : (roll < 0.80 ? "NPC" : "OBJECT");
      }
    }

    // P-O-X 3-Part Assembly
    const headPart  = POX_PARTS.heads[Math.floor(rng() * POX_PARTS.heads.length)];
    const torsoPart = POX_PARTS.torsos[Math.floor(rng() * POX_PARTS.torsos.length)];
    const limbPart  = POX_PARTS.limbs[Math.floor(rng() * POX_PARTS.limbs.length)];

    // Shared 15-field Bratpokalips Pet / World Entity Core Bones
    const level = 1 + Math.floor(rng() * 12);
    const rarityRoll = rng();
    const rarity = rarityRoll > 0.92 ? "MYTHIC_SIGIL" : (rarityRoll > 0.72 ? "RARE_FOIL" : "COMMON_16BIT");

    const displayName = entityKind === "MOB"
      ? `${MOB_PREFIX[Math.floor(rng() * MOB_PREFIX.length)]} ${MOB_SUFFIX[Math.floor(rng() * MOB_SUFFIX.length)]}`
      : entityKind === "NPC"
        ? `${NPC_ROLES[Math.floor(rng() * NPC_ROLES.length)]} #${(seed % 899) + 100}`
        : `${OBJ_TYPES[Math.floor(rng() * OBJ_TYPES.length)]}`;

    return {
      // 15-Field Core Schema (compatible with Digital Pet & ESP32-S3 Lantern)
      schema: "bratpokalips.entity.v1",
      seed_hex: "0x" + seed.toString(16).toUpperCase().padStart(8, "0"),
      source_type: inputType,
      source_string: clean,
      entity_kind: entityKind,          // "MOB" | "NPC" | "OBJECT"
      name: displayName,
      tribe: tribe,
      rarity: rarity,
      level: level,
      stats: {
        hp:    24 + level * 6 + Math.floor(rng() * 12),
        power: 4 + level * 2 + Math.floor(rng() * 5),
        grit:  4 + level * 2 + Math.floor(rng() * 5),
        speed: 4 + level * 2 + Math.floor(rng() * 5),
        wit:   4 + level * 2 + Math.floor(rng() * 5),
        vibe:  4 + level * 2 + Math.floor(rng() * 5)
      },
      pox_chassis: {
        head: headPart,
        torso: torsoPart,
        limbs: limbPart
      },
      palette_16bit: PALETTES_16BIT[tribe],
      capturable_as_pet: entityKind === "MOB",
      world_behavior: entityKind === "MOB"
        ? { ai: "PATROL_AND_AMBUSH", capture_threshold_hp_pct: 25 }
        : entityKind === "NPC"
          ? { dialogue_hook: `Scanned from ${inputType}: offers lore or Materia trade.` }
          : { interact_action: "DISPENSE_LOOT_OR_SAVE_NODE" }
    };
  }

  global.BratpokalipsSpawner = {
    compileWorldEntity,
    classifyInput,
    TRIBES,
    POX_PARTS
  };
})(typeof window !== "undefined" ? window : globalThis);
