(function(){
  const old = document.getElementById("technye-rpg-studio"); if(old) old.remove();
  const host = document.getElementById("af-first-society-blend") || document.body;
  const O = String.fromCharCode(60), C = String.fromCharCode(62);
  const el = (t, a, h) => O + t + (a ? " " + a : "") + C + (h || "") + O + "/" + t + C;

  const wrap = document.createElement("div");
  wrap.id = "technye-rpg-studio";
  wrap.style.cssText = "margin-top:12px;padding:12px;border:2px solid #27272a;border-radius:10px;background:#fff;color:#18181b;font-family:monospace;";
  const tabsHtml = new Array("hair","eyes","skin","outfit","gear").map(t => el("button","data-tab='" + t + "' style='padding:5px 10px;font-size:11px;text-transform:uppercase;'",t)).join("");
  wrap.innerHTML =
    el("div","style='display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #d4d4d8;padding-bottom:6px;margin-bottom:10px;'",
      el("strong","","CRT / 16-BIT PORTRAIT BUST, OVERWORLD SPRITE & RPG DIALOGUE") +
      el("span","style='font-size:11px;color:#52525b;'","C64/Amiga Dithered Pixel Art + Global JSON Sync")) +
    el("div","style='display:grid;grid-template-columns:repeat(auto-fit,minmax(310px,1fr));gap:12px;'",
      el("div","style='border:1px solid #d4d4d8;border-radius:8px;background:#fafaf9;padding:10px;text-align:center;'",
        el("div","style='display:flex;gap:10px;justify-content:center;margin-bottom:8px;'",
          el("canvas","id='rpg-bust' width='224' height='224' style='border:2px solid #18181b;border-radius:6px;background:#111;image-rendering:pixelated;'") +
          el("canvas","id='rpg-chibi' width='144' height='224' style='border:2px solid #18181b;border-radius:6px;background:#18202c;image-rendering:pixelated;'")) +
        el("canvas","id='rpg-walk' width='256' height='64' style='width:100%;max-width:256px;display:block;margin:0 auto 8px;border:2px solid #18181b;border-radius:4px;background:#0f172a;image-rendering:pixelated;'") +
        el("div","style='display:flex;gap:6px;justify-content:center;'",
          el("button","id='rpg-rand' style='padding:5px 10px;font-size:11px;'","RANDOMIZE") +
          el("button","id='rpg-roster' style='padding:5px 10px;font-size:11px;'","SAVE BUST PNG") +
          el("button","id='rpg-sheet' style='padding:5px 10px;font-size:11px;'","EXPORT SHEET PNG"))) +
      el("div","style='border:1px solid #d4d4d8;border-radius:8px;background:#fafaf9;padding:10px;'",
        el("div","id='rpg-tabs' style='display:flex;gap:4px;margin-bottom:8px;flex-wrap:wrap;'", tabsHtml) +
        el("div","id='rpg-swatches' style='display:grid;grid-template-columns:repeat(6,1fr);gap:5px;margin-bottom:10px;'") +
        el("div","id='rpg-tiles' style='display:grid;grid-template-columns:repeat(4,1fr);gap:5px;margin-bottom:10px;'") +
        el("div","style='border:2px solid #1e3a8a;background:#0f172a;color:#f8fafc;padding:8px;border-radius:6px;'",
          el("div","id='rpg-speaker' style='display:inline-block;background:#ffe066;color:#111;padding:1px 6px;font-weight:bold;font-size:11px;margin-bottom:4px;'","Sundance // Mutant High") +
          el("div","id='rpg-fictional' style='font-size:18px;color:#ffe066;'","In Darkness there is no rainbow...") +
          el("div","style='font-size:11px;color:#94a3b8;'","Active Fictional Font & Character synced to Eggdrop & Basilisk."))));
  host.appendChild(wrap);

  const PAL = new Array("#f6cfb2","#d89e78","#9e603b","#4f2d1d","#7c3aed","#ec4899","#06b6d4","#10b981","#f59e0b","#ef4444","#f8fafc","#1e293b");
  const ST = { tab:"hair", hair:0, eyes:0, skin:0, outfit:1, gear:1, hairCol:"#7c3aed", eyeCol:"#38bdf8", skinCol:"#f6cfb2", outfitCol:"#0891b2", gearCol:"#f59e0b" };
  let step = 0;

  function sh(hex, amt){
    const n = parseInt(hex.slice(1),16);
    const r = Math.min(255,Math.max(0,(n>>16)+amt)), g = Math.min(255,Math.max(0,((n>>8)&255)+amt)), b = Math.min(255,Math.max(0,(n&255)+amt));
    return "#" + ((1<<24)+(r<<16)+(g<<8)+b).toString(16).slice(1);
  }

  function drawSculptedBust(ctx){
    ctx.imageSmoothingEnabled = false;
    const P = (x,y,w,h,c) => { ctx.fillStyle = c; ctx.fillRect(x*4, y*4, w*4, h*4); };
    const ink = "#0e0c14", skS = sh(ST.skinCol,-38), skH = sh(ST.skinCol,22), hrH = sh(ST.hairCol,48), hrS = sh(ST.hairCol,-42), otS = sh(ST.outfitCol,-38);
    P(0,0,56,56,"#161224");
    for(let y=2;y<54;y+=2) for(let x=2;x<54;x+=2) if(((x+y)&2)===0) P(x,y,1,1,"#261d42");
    // Sculpted back hair locks
    if(ST.hair===0||ST.hair===3){
      for(let i=0;i<18;i++){ const w=6-Math.floor(i/4); P(10-Math.floor(i/6),16+i,w,2,ink); P(11-Math.floor(i/6),16+i,w-2,2,i%3===0?hrH:ST.hairCol); P(40+Math.floor(i/6),16+i,w,2,ink); P(41+Math.floor(i/6),16+i,w-2,2,i%3===0?hrH:ST.hairCol); }
    }
    // Contoured shoulders & jacket collar
    for(let y=38;y<56;y++){ const span = Math.min(22, 10 + (y-38)); P(28-span,y,span*2,1,ink); P(29-span,y,span*2-2,1,y>49?otS:ST.outfitCol); }
    P(24,39,8,17,"#f8fafc"); P(27,39,2,17,"#94a3b8");
    // Sculpted jawline & shaded cheekbones (not a flat box!)
    P(24,33,8,6,ink); P(25,33,6,6,skS);
    for(let y=12;y<34;y++){
      const inset = y<16 ? (16-y) : (y>25 ? (y-25) : 0);
      const w = 22 - inset*2;
      P(28-Math.floor(w/2)-1, y, w+2, 1, ink);
      P(28-Math.floor(w/2), y, w, 1, y>28 ? skS : ST.skinCol);
      if(y>17 && y<26) P(28-Math.floor(w/2)+1, y, 2, 1, skH);
    }
    // Tilted expressive comic/CRT eyes + nose + lips
    if(ST.eyes===2||ST.eyes===3){ P(18,21,20,4,ink); P(19,22,18,2,"#00f5d4"); P(21,22,5,1,"#fff"); }
    else {
      P(20,21,5,4,ink); P(21,22,3,2,"#fff"); P(22,22,2,2,ST.eyeCol); P(22,22,1,1,"#fff");
      P(31,21,5,4,ink); P(32,22,3,2,"#fff"); P(32,22,2,2,ST.eyeCol); P(32,22,1,1,"#fff");
      P(20,20,5,1,ink); P(31,20,5,1,ink);
    }
    P(27,25,2,2,skS); P(25,29,6,1,"#be123c"); P(26,30,4,1,"#fb7185");
    // Layered swept bangs & crown
    for(let y=6;y<16;y++){ const w = 24 - Math.max(0,10-y)*2; P(28-Math.floor(w/2)-1,y,w+2,1,ink); P(28-Math.floor(w/2),y,w,1,y===10?hrH:ST.hairCol); }
    P(17,15,4,5,ST.hairCol); P(25,15,6,4,hrS); P(35,15,4,5,ST.hairCol);
    if(ST.hair===1||ST.hair===4){ P(25,2,6,5,ink); P(26,3,4,4,"#a3e635"); }
    for(let sy=0;sy<224;sy+=4){ ctx.fillStyle="rgba(0,0,0,0.2)"; ctx.fillRect(0,sy,224,1); }
  }

  function drawChibi(ctx, ox, oy, sc, fr){
    const bob = (fr%2)*sc, P = (x,y,w,h,c) => { ctx.fillStyle=c; ctx.fillRect(ox+x*sc,oy+y*sc+bob,w*sc,h*sc); };
    const ink="#0e0c14", skS=sh(ST.skinCol,-36), hrH=sh(ST.hairCol,45);
    P(10,3,12,11,ink); P(11,4,10,9,ST.skinCol); P(12,12,8,1,skS);
    P(9,1,14,5,ink); P(10,2,12,3,ST.hairCol); P(11,3,10,1,hrH);
    if(ST.eyes===2||ST.eyes===3){ P(11,7,10,2,"#00f5d4"); } else { P(12,7,2,2,"#fff"); P(13,7,1,2,ST.eyeCol); P(18,7,2,2,"#fff"); P(18,7,1,2,ST.eyeCol); }
    P(9,14,14,10,ink); P(10,15,12,8,ST.outfitCol); P(15,15,2,8,"#f8fafc");
    const lo = fr===1?-1:fr===3?1:0;
    P(11,24+lo,4,5,ink); P(12,24+lo,2,4,"#334155"); P(17,24-lo,4,5,ink); P(18,24-lo,2,4,"#334155");
  }
  function drawAll(){
    drawSculptedBust(document.getElementById("rpg-bust").getContext("2d"));
    const cc = document.getElementById("rpg-chibi").getContext("2d"); cc.fillStyle="#18202c"; cc.fillRect(0,0,144,224); drawChibi(cc,8,32,4,step);
    const wc = document.getElementById("rpg-walk").getContext("2d"); wc.fillStyle="#0f172a"; wc.fillRect(0,0,256,64);
    for(let i=0;i<4;i++) drawChibi(wc,i*64+16,4,1.6,i);
    const fCfg = window.getTechnyeFontConfig ? window.getTechnyeFontConfig() : { fontId:"EcchPrefab", sample:"In Darkness there is no rainbow..." };
    const fEl = document.getElementById("rpg-fictional");
    if(fEl){ fEl.style.fontFamily = "'" + fCfg.fontId + "', monospace"; fEl.textContent = fCfg.sample || "In Darkness there is no rainbow..."; }
  }
  function renderUI(){
    const sw = document.getElementById("rpg-swatches");
    sw.innerHTML = PAL.map(c => el("div","data-c='" + c + "' style='height:20px;background:" + c + ";border:2px solid #18181b;cursor:pointer;'")).join("");
    sw.querySelectorAll("div").forEach(d => d.onclick = () => { Reflect.set(ST, ST.tab + "Col", d.dataset.c); drawAll(); });
    const MAP = { hair: new Array("Twin Tails","Spiky Punk","Bob Cut","Long Locks","Mohawk","Braids","Undercut","Wavy"), eyes: new Array("Heroic","Sharp","Cyber Visor","Shades","Starry","Stoic","Cat-Eye","Glow"), skin: new Array("Warm Fair","Olive","Golden","Deep Umber","Saurian","Holo-Pale","Bronze","Ashen"), outfit: new Array("Tunic","Rebel Jacket","Holo-Coat","Trench","Core Suit","Overalls","Hoodie","Armor"), gear: new Array("None","Orb Staff","Cassette","Grimoire","Energy Wings","Crown","Headphones","Lantern") };
    const tl = document.getElementById("rpg-tiles");
    tl.innerHTML = Reflect.get(MAP, ST.tab).map((lbl,i) => el("button","data-i='" + i + "' style='padding:5px 3px;font-size:10px;'",(i+1)+". "+lbl)).join("");
    tl.querySelectorAll("button").forEach(b => b.onclick = () => { Reflect.set(ST, ST.tab, +b.dataset.i); drawAll(); });
  }
  document.querySelectorAll("#rpg-tabs button").forEach(b => b.onclick = () => { ST.tab = b.dataset.tab; renderUI(); });
  document.getElementById("rpg-rand").onclick = () => { new Array("hair","eyes","skin","outfit","gear").forEach(k => Reflect.set(ST, k, Math.floor(Math.random()*8))); new Array("hairCol","eyeCol","outfitCol").forEach(k => Reflect.set(ST, k, PAL.at(Math.floor(Math.random()*PAL.length)))); drawAll(); };
  document.getElementById("rpg-sheet").onclick = () => { const a=document.createElement("a"); a.href=document.getElementById("rpg-walk").toDataURL("image/png"); a.download="technye_sprite_sheet.png"; a.click(); };
  document.getElementById("rpg-roster").onclick = () => { const a=document.createElement("a"); a.href=document.getElementById("rpg-bust").toDataURL("image/png"); a.download="technye_crt_bust.png"; a.click(); };
  renderUI(); drawAll();
  setInterval(() => { step = (step + 1) % 4; drawAll(); }, 350);
})();




(function(){
  const host = document.getElementById("technye-rpg-studio"); if(!host) return;
  const oldB = document.getElementById("scav-unity-bridge"); if(oldB) oldB.remove();
  const O = String.fromCharCode(60), C = String.fromCharCode(62);
  const el = (t, a, h) => O + t + (a ? " " + a : "") + C + (h || "") + O + "/" + t + C;
  const box = document.createElement("div");
  box.id = "scav-unity-bridge";
  box.style.cssText = "margin-top:10px;padding:10px;border:2px solid #18181b;border-radius:8px;background:#f8fafc;color:#0f172a;font-family:monospace;";
  const envs = new Array("Base (Clear 20C)","ColdVariant (-15C Snow)","HeatVariant (42C Desert)","WetVariant (Rain)","NightVariant (22:00)","CorruptedVariant (Glitch)");
  const species = new Array("Humanoid","Beast","Robot","Monster");
  box.innerHTML =
    el("div","style='display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #cbd5e1;padding-bottom:5px;margin-bottom:8px;'",
      el("strong","","UNITY SCAVPROJECT BRIDGE // MULTI-ENTRY MATERIADROPTABLE") +
      el("span","style='font-size:11px;color:#475569;'","Exports C# Mob, MobSpriteSet & DropTable JSON")) +
    el("div","style='display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:6px;margin-bottom:8px;'",
      el("select","id='scav-species' style='padding:5px;font-size:11px;'", species.map(s => el("option","value='"+s+"'","MobSpecies: "+s)).join("")) +
      el("select","id='scav-env' style='padding:5px;font-size:11px;'", envs.map((e,i) => el("option","value='"+i+"'","Env: "+e)).join("")) +
      el("button","id='scav-add-drop' style='padding:5px 8px;font-size:11px;'","+ ADD DROP ENTRY") +
      el("button","id='scav-export-unity' style='padding:5px 8px;font-size:11px;font-weight:bold;'","EXPORT UNITY SCAV JSON")) +
    el("div","id='scav-drop-rows' style='display:flex;flex-direction:column;gap:5px;'");
  host.appendChild(box);

  const types = new Array("Organic","Mechanical","Essence","Corrupted","Utility");
  const drops = new Array(
    { ID:"wolf_hide", Type:"Organic", Rarity:3, BaseChance:0.75, EnvMod:"Temperature < 0 ? 1.2 : 0.8", SkillMod:"Boneworking ? 1.3 : 1.0" },
    { ID:"ether_core", Type:"Essence", Rarity:6, BaseChance:0.35, EnvMod:"TimeOfDay >= 20 ? 1.4 : 1.0", SkillMod:"EssenceExtract ? 1.25 : 1.0" }
  );

  function renderDrops(){
    const wrap = document.getElementById("scav-drop-rows");
    wrap.innerHTML = drops.map((d, idx) => el("div","style='display:grid;grid-template-columns:1.1fr 0.9fr 0.5fr 0.6fr 1.3fr 1.3fr auto;gap:4px;align-items:center;'",
      el("input","data-i='"+idx+"' data-k='ID' value='"+d.ID+"' placeholder='Materia ID' style='padding:4px;font-size:10.5px;'") +
      el("select","data-i='"+idx+"' data-k='Type' style='padding:4px;font-size:10.5px;'", types.map(t => el("option","value='"+t+"'"+(t===d.Type?" selected":""),t)).join("")) +
      el("input","data-i='"+idx+"' data-k='Rarity' type='number' min='1' max='10' value='"+d.Rarity+"' style='padding:4px;font-size:10.5px;'") +
      el("input","data-i='"+idx+"' data-k='BaseChance' type='number' step='0.05' min='0' max='1' value='"+d.BaseChance+"' style='padding:4px;font-size:10.5px;'") +
      el("input","data-i='"+idx+"' data-k='EnvMod' value='"+d.EnvMod+"' placeholder='Env Modifier' style='padding:4px;font-size:10.5px;'") +
      el("input","data-i='"+idx+"' data-k='SkillMod' value='"+d.SkillMod+"' placeholder='Skill Modifier' style='padding:4px;font-size:10.5px;'") +
      el("button","data-del='"+idx+"' style='padding:4px 7px;font-size:10.5px;'","X"))).join("");
    wrap.querySelectorAll("input,select").forEach(el => el.onchange = () => { const row = drops.at(+el.dataset.i); Reflect.set(row, el.dataset.k, el.type==="number" ? +el.value : el.value); });
    wrap.querySelectorAll("button").forEach(b => b.onclick = () => { drops.splice(+b.dataset.del, 1); renderDrops(); });
  }

  document.getElementById("scav-add-drop").onclick = () => { drops.push({ ID:"scrap_alloy", Type:"Mechanical", Rarity:2, BaseChance:0.50, EnvMod:"Weather == Rain ? 0.9 : 1.0", SkillMod:"Salvage ? 1.2 : 1.0" }); renderDrops(); };
  document.getElementById("scav-env").onchange = function(){
    const tint = new Array("none","hue-rotate(175deg) saturate(1.4)","sepia(0.8) saturate(2)","brightness(0.82) contrast(1.2)","brightness(0.65) hue-rotate(220deg)","invert(0.88) hue-rotate(90deg)").at(+this.value);
    new Array("rpg-bust","rpg-chibi","rpg-walk").forEach(id => { const c = document.getElementById(id); if(c) c.style.filter = tint; });
  };
  document.getElementById("scav-export-unity").onclick = function(){
    const prof = JSON.parse(localStorage.getItem("technye_json_profile") || "null") || new Object();
    const payload = new Object({ Name: prof.handle || "Sundance", Species: document.getElementById("scav-species").value, EnvironmentVariant: document.getElementById("scav-env").selectedOptions.item(0).text, DropTable: drops, BaseSpritePng: document.getElementById("rpg-walk").toDataURL("image/png") });
    const blob = new Blob(new Array(JSON.stringify(payload, null, 2)), new Object({ type: "application/json" }));
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "ScavMob_" + payload.Name + ".json"; a.click();
  };
  renderDrops();
})();
