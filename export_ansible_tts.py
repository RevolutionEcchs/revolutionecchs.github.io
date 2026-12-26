import json
import re
from pathlib import Path
from xml.sax.saxutils import escape

PACK_FILE = Path("ansible_spanglish_klingon_companion_v1.json")
OUT_SSML = Path("ansible_companion_ssml.xml")
OUT_JSON = Path("ansible_companion_tts_lines.json")

PHONETIC_MAP = {
    "hello": "nook-NEKH, keh OHN-dah?",
    "friend": "joop, KOM-pah",
    "relations": "mee-TAH-koo-yeh oh-YAH-see-ng",
    "hello_choctaw": "hah-LEE-toh",
    "good_navajo": "YAH-ah-TEH",
    "hello_cherokee": "oh-SEE-yoh",
    "hello_apache": "DAHN-zhoh",
    "truth": "OH-leen, NEL-lee",
    "heart": "pook-see-ee-KAHL, YOH-lohtl",
    "spirit": "seh-MEE, MAH-nah",
    "peace": "dif-TOR heh SMOOS-mah, PAH-tso",
    "secret": "pegh, CHEES-meh oh-KOOL-toh",
    "danger": "khob! kwee-DAH-doh!",
    "fight": "kah-PLAH ee DAH-leh!",
    "forest": "eh-LAHN-seel, MOHN-teh",
    "star": "RAH-oh, khov",
    "translator": "AN-sih-bul, moo-GHOM",
    "scout_track": "BOOS-kah-lohs, bih-KEH",
    "scout_water": "muh-NEE wee-CHOH-nee, AH-gwah LEEM-pyah",
    "scout_shelter": "THEE-pee, reh-FOO-hyoh seh-GOO-roh",
    "scout_north": "wah-ZEE-yah-tah, NOHR-teh",
    "scout_trail_clear": "tah-WAH-cheeng wahsh-TEH, kah-MEE-noh LEE-breh",
    "scout_ambush": "jagh ghosh! AH-gwahs!",
    "scout_cache": "JEE-oh-kash, tlaht-KEE-meetl",
    "scout_night": "hah-ng-HEH-pee, NOH-cheh ohs-KOO-rah",
    "oracle_draw": "SAH-kah lah KAR-tah, pah-KHOOCH",
    "oracle_lanterns": "B P Lanterns, FWEH-goh VEE-voh",
    "oracle_vessels": "B P Vessels, meh-MOH-ryah kohm-par-TEE-dah",
    "oracle_antennae": "B P Antennae, seh-NYAHL ah-BYER-tah",
    "oracle_chips": "B P Chips, rehd mee-seh-LYAHL",
    "oracle_weavers": "True Weavers, teh-heh-DOH-rehs",
    "oracle_usurpers": "Usurpers, Kyriarchy",
    "oracle_reversed": "ahl reh-VEHS, beek-AH dogh",
    "mesh_online": "tek-OON-oh ahk-TEE-voh, deh-WEE choo",
    "mesh_offline": "seen rehd, khahp-BEH lahb",
    "mesh_packet_sent": "pah-KEH-teh ehn-VYAH-doh, lahb rikh",
    "mesh_low_battery": "POH-kah PEE-lah, khosh pooj",
    "mesh_sos": "khah! owk-SEE-lyoh ehn ehl NOH-doh!",
    "mesh_sync": "seen-kroh-nee-SAHN-doh, moov",
    "mesh_cipher": "see-FRAH-doh, ngohk pegh",
    "mesh_quorum": "MEH-sah oh-ree-sohn-TAHL, ghom"
}

def build_ssml_and_json():
    data = json.loads(PACK_FILE.read_text(encoding="utf-8"))
    lexicon = data.get("lexicon", {})

    ssml_lines = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<speak version="1.0" xmlns="http://w3.org" xml:lang="en-US">',
        '  <!-- Bratpokalips Anthro-PC Companion Voice Lines (41-Term Expanded Pack) -->',
    ]

    tts_records = []

    for key, entry in lexicon.items():
        display_text = entry.get("translation", key)
        confidence = entry.get("confidence", "unknown")
        notes = entry.get("notes", "")
        phonetic_text = PHONETIC_MAP.get(key, display_text)

        tag_match = re.match(r"^\[([^\]]+)\]", notes)
        lang_label = tag_match.group(1) if tag_match else "Ansible"
        category = "core"
        if key.startswith("scout_"):
            category = "scouting"
        elif key.startswith("oracle_"):
            category = "oracle"
        elif key.startswith("mesh_"):
            category = "mesh"

        prosody_attrs = 'rate="105%" pitch="+2st"' if confidence == "invented" else 'rate="92%" pitch="+0st"'

        ssml_lines.append(f'  <p id="{escape(key)}">')
        ssml_lines.append(f'    <!-- [{escape(category.upper())} | {escape(lang_label)}] ({escape(confidence)}) Display: {escape(display_text)} -->')
        ssml_lines.append(f'    <prosody {prosody_attrs}>')
        ssml_lines.append(f'      <sub alias="{escape(phonetic_text)}">{escape(display_text)}</sub>')
        ssml_lines.append('    </prosody>')
        ssml_lines.append('    <break time="450ms"/>')
        ssml_lines.append('  </p>')

        tts_records.append({
            "key": key,
            "category": category,
            "language_group": lang_label,
            "confidence": confidence,
            "display_text": display_text,
            "phonetic_tts": phonetic_text,
            "source": entry.get("source", ""),
        })

    ssml_lines.append("</speak>")

    OUT_SSML.write_text("\n".join(ssml_lines), encoding="utf-8")
    OUT_JSON.write_text(json.dumps(tts_records, indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"[OK] Exported {len(tts_records)} lines -> {OUT_SSML} and {OUT_JSON}")

if __name__ == "__main__":
    build_ssml_and_json()