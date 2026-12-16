# PROJECT TECHNYE // MASTER LINEAGE CHARTER & OLD-WEB TECHNICAL PROOF
**File ID:** `00_Technye_Lineage_and_OldWeb_Proof.md`  
**Version:** 2026.12.16-CHARTER | **Status:** Canonical Architecture & Design Proof  
**Spine:** Project Technye (Umbrella R&D) ↔ RevolutionEcchs / Bratpokalips ↔ Sheetstain Multimedia ↔ Lantern of Norea (OSTG-01)  
**Architecture:** Horizontal / Anti-Kyriarchy / Local-First / Pre-Algorithmic Web  

---

## I. EXECUTIVE THESIS: WHY THIS ECOSYSTEM EXISTS
Project Technye and the RevolutionEcchs / Bratpokalips ecosystem unify 1990s handheld barcode/RF battlers, pre-algorithmic web hubs, text-parser adventures, and hero MMOs into a single low-bandwidth, offline-first architecture engineered to survive platform collapse and run natively on the old web.

* **Horizontal Sovereignty Over Algorithmic Feeds:** Establishes a federated **"virtual raft society" (The Invisible College)** where every creator owns their local node, static HTML/JSON files, and direct audience links rather than renting visibility from ranking algorithms.
* **"Not Walls—Tables" & Constructed Play:** Gives bands, zine makers, and local scenes portable tools to author their own rooms, encounters, and webrings—prioritizing player permissions and creative remixing over predatory RNG loot boxes.
* **Physical-Digital Resilience (Dual-Use Hardware):** Pairs off-grid hardware (**Lantern of Norea / Model OSTG-01** on ESP32-S3 with SX1262 LoRa mesh) with zero-install browser nodes so the same cryptographic and radio stack that spawns an Anthro-PC companion also provides emergency off-grid messaging and neighborhood mutual aid.
* **Zero Infrastructure Liability:** Player state lives inside portable JSON strings (`TECHNYE_KEYCARD_V1`), `localStorage`, and microSD binary logs (`/mesh_outbox.bin`), using the internet as an opportunistic delivery chute.

---

## II. THE SOURCE LINEAGE MATRIX
| Source System / Era | Core Mechanic Extracted | Project Technye & Bratpokalips Implementation |
| :--- | :--- | :--- |
| **Hasbro P-O-X (2001)** | Modular **Head / Core / Tail** assembly; passive 900 MHz proximity skirmishes while sleeping. | Drives the **64-bit Bit-Slice Genome** (`Head`, `Core`, `Tail` 6-bit IDs) and ESP32-S3 **SX1262 LoRa 915 MHz** passive beacons logging 12-byte receipts to `/mesh_outbox.bin`. |
| **Skannerz (2000) & QuzucritteRs** | Deterministic monster encounters from everyday barcodes/QR codes without central servers. | Powers `SHA-256(raw_payload + "::TECHNYE_NODE_01")`, spawning identical creatures across ESP32-S3 (`quirc`) and the browser PWA. |
| **Digital Monster Battlers (Tamagotchi / Digimon)** | Pulse-distance 38 kHz IR & 2-wire prong serial battles; lightweight care loops. | GPIO bit-banged IR (`1.5ms` mark) & 2-wire open-drain drivers paired with a portable JSON Anthro-PC companion engaged by playing the core game. |
| **Neopets, Barbie.com & Cartoon Network** | World-as-a-website hubs: interactive maps, themed shops, mini-games, and physical toy codes. | Models the **RevolutionEcchs Hub & Island Worlds** (*Mutant High*, *Sheetstain Print & Pawn*, *Bodega 2099*) tied to physical zines and hardware. |
| **Kingdom of Loathing (KoL)** | Low-bandwidth text/pixel tables, daily turns, satire, and zero-bloat HTTP requests. | Governs the **Phase 2 Browser RPG loop** and **sub-220-byte Live Wire** caps for dial-up, throttled cellular, or LoRa relays. |
| **Classic JRPGs (*Super Mario RPG*, *Paper Mario*, *EarthBound*)** | Timed button-press combat, expressive 2.5D sprite dioramas, and satirical enemies. | Defines the **Bratpokalips 2.5D Painter's Algorithm street & timed-hit duel gauge** (`[T]`). |
| **BBS Doors (*LoRD*), MUDs, MOOs & Sierra Parsers** | Asynchronous daily turns, player-constructed rooms/encounters, and active text-parser verbs. | Powers `verse_engine.py` (`POST /cmd` & `/bbs` HTML 1.0 terminal) and IRC/Eggdrop bridges (`LOOK`, `JOIN`, `CONSTRUCT`, `BATTLE`, `SAY`). |
| **City of Heroes & WildStar** | Costume/character identity, drop-in club co-op, and player bases without metaverse bloat. | Inspires the **Scooby-gang / club drop-in co-op**, pseudo-personality builder, and personal home-base nodes in alternate-reality Los Angeles. |

---

## III. OLD-WEB SURVIVABILITY PROOFS ("RIVERS → TRIBUTARIES → OCEAN")
1. **Progressive Enhancement & Graceful Degradation:** Built from plain HTML, CSS, vanilla JS, Markdown, and JSON. Modern browsers unlock `BarcodeDetector`, `WebSerial`, and HTML5 Canvas; legacy browsers and text terminals fall back cleanly to `/bbs` HTML 1.0 forms.
2. **Deterministic Math Replaces Cloud Databases:** `SHA-256` bit-slicing and bilateral `12×18` procedural sprites (`0 bytes` of external bitmap sheets) ensure two nodes agree on spawns and battle math without a central authority.
3. **Store-and-Forward Asynchronous Sync:** Offline 12-byte receipts queue on microSD or `localStorage` until a brief Wi-Fi hop or USB-C plug-in flushes them to `verse_engine.py` and pulls back a `TIDE_PATCH`.
4. **Open W3C & IETF Standards:** Static hosting, reciprocal webrings, IRC/Eggdrop bridges, and RSS/JSON feeds outlive proprietary social silos.