/**
 * PROJECT TECHNYE // 26-LANGUAGE UNIVERSAL TRANSLATOR & PRONUNCIATION KEY ENGINE
 * Local-first lexicon + IPA/syllable keys + WebSpeech TTS + optional :8787 offline bridge
 */
window.TechnyeTranslator = (function () {
  const LANGUAGES = [
    // 14 Global Languages
    { code: "es", name: "Spanish (Español)",       group: "Global",     voice: "es-ES" },
    { code: "ko", name: "Korean (한국어)",          group: "Global",     voice: "ko-KR" },
    { code: "pt", name: "Portuguese (Português)",  group: "Global",     voice: "pt-BR" },
    { code: "th", name: "Thai (ไทย)",              group: "Global",     voice: "th-TH" },
    { code: "ja", name: "Japanese (日本語)",        group: "Global",     voice: "ja-JP" },
    { code: "zh", name: "Chinese (中文)",           group: "Global",     voice: "zh-CN" },
    { code: "fr", name: "French (Français)",       group: "Global",     voice: "fr-FR" },
    { code: "it", name: "Italian (Italiano)",      group: "Global",     voice: "it-IT" },
    { code: "gd", name: "Gaelic (Gàidhlig)",       group: "Global",     voice: "en-IE" },
    { code: "de", name: "German (Deutsch)",        group: "Global",     voice: "de-DE" },
    { code: "hy", name: "Armenian (Հայերեն)",      group: "Global",     voice: "hy-AM" },
    { code: "ar", name: "Arabic (العربية)",        group: "Global",     voice: "ar-SA" },
    { code: "hi", name: "Hindi (हिन्दी)",          group: "Global",     voice: "hi-IN" },
    { code: "ur", name: "Urdu (اردو)",             group: "Global",     voice: "ur-PK" },
    // 12 Indigenous, Heritage & Constructed Lexicons
    { code: "lkt", name: "Lakota (Lakȟótiyapi)",   group: "Indigenous", voice: "en-US" },
    { code: "cho", name: "Choctaw (Chahta)",       group: "Indigenous", voice: "en-US" },
    { code: "nv",  name: "Navajo (Diné Bizaad)",   group: "Indigenous", voice: "en-US" },
    { code: "myn", name: "Maya (Maaya T'aan)",     group: "Indigenous", voice: "es-MX" },
    { code: "nah", name: "Nahuatl (Nāhuatlahtōlli)",group:"Indigenous", voice: "es-MX" },
    { code: "tnq", name: "Taíno",                  group: "Indigenous", voice: "es-PR" },
    { code: "chr", name: "Cherokee (ᏣᎳᎩ)",         group: "Indigenous", voice: "en-US" },
    { code: "apa", name: "Apache (Ndee Biyáti')",  group: "Indigenous", voice: "en-US" },
    { code: "poz", name: "Polynesian (Proto/Pan)", group: "Indigenous", voice: "en-NZ" },
    { code: "haw", name: "Hawaiian (ʻŌlelo Hawaiʻi)",group:"Indigenous",voice: "en-US" },
    { code: "eo",  name: "Esperanto",              group: "Constructed",voice: "eo" },
    { code: "syl", name: "Sylvan / Ansible Cipher",group: "Constructed",voice: "en-GB" }
  ];

  const PHRASEBOOK = {
    hello: {
      es: ["Hola", "OH-lah", "/ˈo.la/"],
      ko: ["안녕하세요", "ahn-nyung-ha-seh-YO", "/annjʌŋhasɛjo/"],
      pt: ["Olá", "oh-LAH", "/oˈla/"],
      th: ["สวัสดี", "sa-wat-DEE", "/sà.wàt.diː/"],
      ja: ["こんにちは", "kohn-nee-chee-WAH", "/koɴɲitɕiɰa/"],
      zh: ["你好", "nee-HOW", "/ni˨˩˦ xaʊ˨˩˦/"],
      fr: ["Bonjour", "bohn-ZHOOR", "/bɔ̃.ʒuʁ/"],
      it: ["Ciao / Salve", "CHOW / SAHL-veh", "/ˈtʃa.o/"],
      gd: ["Halò", "ha-LAW", "/haˈlɔː/"],
      de: ["Hallo / Guten Tag", "HAH-loh", "/ˈhalo/"],
      hy: ["Բարև (Barev)", "bah-REV", "/bɑˈɾɛv/"],
      ar: ["مرحبا (Marhaban)", "mar-HA-ban", "/ˈmar.ħa.ban/"],
      hi: ["नमस्ते (Namaste)", "na-mas-TAY", "/nəməsteː/"],
      ur: ["السلام علیکم (Assalam-o-Alaikum)", "as-sa-LAAM-o-a-LAY-kum", "/əs.sə.lɑːm ə.lɛː.kʊm/"],
      lkt: ["Háu / Tókša", "HOW (masc.) / HAHN (fem.)", "/haʊ/"],
      cho: ["Halito", "hah-LEE-toh", "/haliːto/"],
      nv: ["Yá'át'ééh", "yah-ah-TEH", "/jɑ́ʔɑ́tʼéːh/"],
      myn: ["Ba'ax ka wa'alik", "bah-AHSH kah wah-AH-leek", "/ɓaʔaʃ ka waʔalik/"],
      nah: ["Niltze / Pialli", "NEEL-tseh", "/ˈnilt͡se/"],
      tnq: ["Tau / Mabrika", "TOW / mah-BREE-kah", "/taʊ/"],
      chr: ["ᎣᏏᏲ (Osiyo)", "oh-see-YOH", "/osijo/"],
      apa: ["Dáanzhǫ́", "dahn-ZHOH", "/tɑ́ːnʒṍ/"],
      poz: ["Talofa / Kia Ora", "tah-LOH-fah / kee-ah OH-rah", "/taˈlofa/"],
      haw: ["Aloha", "ah-LOH-hah", "/aˈlo.ha/"],
      eo: ["Saluton", "sah-LOO-tohn", "/saˈluton/"],
      syl: ["Keth-Norea", "KETH noh-RAY-ah", "/kɛθ noˈreɪ.ə/"]
    },
    water: {
      es: ["Agua", "AH-gwah", "/ˈa.ɣwa/"],
      ko: ["물", "mool", "/mul/"],
      pt: ["Água", "AH-gwah", "/ˈa.ɡwɐ/"],
      th: ["น้ำ", "nahm", "/náːm/"],
      ja: ["水 (Mizu)", "MEE-zoo", "/mʲizɯ/"],
      zh: ["水 (Shuǐ)", "shway", "/ʂweɪ˨˩˦/"],
      fr: ["Eau", "oh", "/o/"],
      it: ["Acqua", "AHK-wah", "/ˈak.kwa/"],
      gd: ["Uisge", "OOSH-kyuh", "/ˈuʃkʲə/"],
      de: ["Wasser", "VAH-ser", "/ˈvasɐ/"],
      hy: ["Ջուր (Jur)", "joor", "/dʒuɾ/"],
      ar: ["ماء (Maa)", "maa", "/maːʔ/"],
      hi: ["पानी (Paani)", "PAH-nee", "/pɑːniː/"],
      ur: ["پانی (Paani)", "PAH-nee", "/pɑːniː/"],
      lkt: ["Mní", "muh-NEE", "/mnĩ/"],
      cho: ["Oka", "OH-kah", "/oka/"],
      nv: ["Tó", "toh", "/tʰó/"],
      myn: ["Ha'", "hah", "/haʔ/"],
      nah: ["Ātl", "ahtl", "/aːt͡ɬ/"],
      tnq: ["Amani", "ah-MAH-nee", "/aˈmani/"],
      chr: ["ᎠᎹ (Ama)", "ah-MAH", "/ama/"],
      apa: ["Tú", "too", "/tʰú/"],
      poz: ["Wai", "wye", "/wai/"],
      haw: ["Wai", "vye / wye", "/vai/"],
      eo: ["Akvo", "AHK-voh", "/ˈakvo/"],
      syl: ["Lym-Vess", "lim-VESS", "/lɪm vɛs/"]
    },
    friend: {
      es: ["Amigo / Amiga", "ah-MEE-goh", "/aˈmi.ɣo/"],
      ko: ["친구", "cheen-GOO", "/tɕʰinɡu/"],
      pt: ["Amigo / Amiga", "ah-MEE-goo", "/ɐˈmi.ɡu/"],
      th: ["เพื่อน", "peuan", "/pʰɯ̂an/"],
      ja: ["友達 (Tomodachi)", "toh-moh-DAH-chee", "/tomodatɕi/"],
      zh: ["朋友 (Péngyǒu)", "pung-YOH", "/pʰəŋ˧˥ joʊ˨˩˦/"],
      fr: ["Ami / Amie", "ah-MEE", "/a.mi/"],
      it: ["Amico / Amica", "ah-MEE-koh", "/aˈmi.ko/"],
      gd: ["Caraid", "KAH-ritch", "/ˈkʰaɾətʲ/"],
      de: ["Freund / Freundin", "froynd", "/fʁɔʏnt/"],
      hy: ["Ընկեր (Ըnker)", "uhn-KER", "/ənˈkɛɾ/"],
      ar: ["صديق (Sadiq)", "sa-DEEQ", "/sˤaˈdiːq/"],
      hi: ["मित्र / दोस्त (Dost)", "dohst", "/d̪oːst̪/"],
      ur: ["دوست (Dost)", "dohst", "/d̪oːst̪/"],
      lkt: ["Kȟolá", "khoh-LAH", "/kʰoˈla/"],
      cho: ["Ittikana", "it-tee-KAH-nah", "/itːikana/"],
      nv: ["Shik'is", "shih-KIS", "/ʃɪkʼɪs/"],
      myn: ["Éet", "eht", "/éːt/"],
      nah: ["Icnīuhtli", "eek-NEE-ooh-tlee", "/ikˈniːwt͡ɬi/"],
      tnq: ["Guaitiao", "wye-TYOW", "/wajˈtjao/"],
      chr: ["ᎩᎾᎵᎢ (Ginalii)", "gee-nah-LEE-ee", "/ɡinaliʔi/"],
      apa: ["Shik'is", "shih-KIS", "/ʃɪkʼɪs/"],
      poz: ["Hoa", "HOH-ah", "/ˈhoa/"],
      haw: ["Hoaloha", "hoh-ah-LOH-hah", "/ho.aˈlo.ha/"],
      eo: ["Amiko", "ah-MEE-koh", "/aˈmiko/"],
      syl: ["Kin-Lantern", "kin-LAN-tern", "/kɪn ˈlæntərn/"]
    },
    truth: {
      es: ["Verdad", "vehr-DAHD", "/beɾˈðað/"],
      ko: ["진실", "jeen-SHEEL", "/tɕinɕil/"],
      pt: ["Verdade", "vehr-DAH-jee", "/veʁˈda.dʒi/"],
      th: ["ความจริง", "kwahm-JING", "/kʰwaːm tɕiŋ/"],
      ja: ["真実 (Shinjitsu)", "sheen-JEE-tsoo", "/ɕiɴdʑitsɯ/"],
      zh: ["真相 (Zhēnxiàng)", "juhn-SHYAHNG", "/ʈʂən˥ ɕjɑŋ˥˩/"],
      fr: ["Vérité", "veh-ree-TAY", "/ve.ʁi.te/"],
      it: ["Verità", "veh-ree-TAH", "/ve.riˈta/"],
      gd: ["Fìrinn", "FEE-rin", "/ˈfiːɾʲɪɲ/"],
      de: ["Wahrheit", "VAHR-hite", "/ˈvaːɐ̯haɪt/"],
      hy: ["Ճշմարտություն", "chsh-mar-too-TYOON", "/tʃəʃmɑɾtuˈtʰjun/"],
      ar: ["حقيقة (Haqiqa)", "ha-QEE-qa", "/ħaˈqiː.qa/"],
      hi: ["सत्य (Satya)", "SAHT-yuh", "/sət̪jə/"],
      ur: ["سچائی (Sachai)", "sach-AH-ee", "/sətʃ.ɑː.iː/"],
      lkt: ["Wóičhakȟa", "woh-EE-chah-khah", "/woˈitʃakʰa/"],
      cho: ["Anumpa chukma", "ah-NOOM-pah CHOOK-mah", "/anumpa tʃukma/"],
      nv: ["T'áá aaníí", "tah ah-NEE", "/tʼɑ́ː ʔɑ̀ːníː/"],
      myn: ["Jaaj", "hah", "/haːh/"],
      nah: ["Neltiliztli", "nel-tee-LEES-tlee", "/neltiˈlist͡ɬi/"],
      tnq: ["Guaíza", "wah-EE-sah", "/waˈisa/"],
      chr: ["ᏚᏳᎪᏛ (Duyugodv)", "doo-yoo-GOH-duh", "/tujuɡotʌ̃/"],
      apa: ["T'áá ííshjání", "tah eesh-JAH-nee", "/tʼɑ́ː ʔíːʃtʃɑ́nɪ́/"],
      poz: ["Pono", "POH-noh", "/ˈpono/"],
      haw: ["ʻOiaʻiʻo", "oh-yah-EE-oh", "/ʔo.jaˈʔi.ʔo/"],
      eo: ["Vero", "VEH-roh", "/ˈvero/"],
      syl: ["Pith-Root", "pith-ROOT", "/pɪθ ruːt/"]
    }
  };

  async function translateText(text, targetCode) {
    const clean = (text || "").trim();
    const key = clean.toLowerCase().replace(/[^a-z]/g, "");
    const lang = LANGUAGES.find(l => l.code === targetCode) || LANGUAGES[0];

    // 1. Check local-first phrasebook with exact syllable & IPA pronunciation keys
    if (PHRASEBOOK[key] && PHRASEBOOK[key][targetCode]) {
      const [native, phonetic, ipa] = PHRASEBOOK[key][targetCode];
      return {
        source: clean,
        targetLang: lang.name,
        translated: native,
        phonetic,
        ipa,
        voice: lang.voice,
        engine: "Local Technye Lexicon + IPA Key"
      };
    }

    // 2. Try local Hearth / Spell Loom offline translation bridge (:8787/translate)
    try {
      const res = await fetch(`http://127.0.0{encodeURIComponent(clean)}&to=${encodeURIComponent(targetCode)}`, {
        signal: AbortSignal.timeout(1800)
      });
      if (res.ok) {
        const data = await res.json();
        if (data.translated) {
          return {
            source: clean,
            targetLang: lang.name,
            translated: data.translated,
            phonetic: data.phonetic || data.translated,
            ipa: data.ipa || "/local-offline/",
            voice: lang.voice,
            engine: data.engine || "Local :8787 Offline Bridge"
          };
        }
      }
    } catch (_) {}

    // 3. Deterministic syllabic transliteration + cipher/pronunciation fallback
    const syllables = clean.replace(/([aeiouy]+)/gi, "$1-").replace(/-$/g, "");
    return {
      source: clean,
      targetLang: lang.name,
      translated: `[${lang.code.toUpperCase()}] ${clean}`,
      phonetic: syllables.toUpperCase(),
      ipa: `/${clean.toLowerCase()}/`,
      voice: lang.voice,
      engine: "Offline Syllabic Pronunciation Key (Connect :8787 Argos/M400 pack for full neural translation)"
    };
  }

  function speak(text, voiceLang) {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    if (voiceLang) u.lang = voiceLang;
    u.rate = 0.96;
    window.speechSynthesis.speak(u);
  }

  return { LANGUAGES, PHRASEBOOK, translateText, speak };
})();