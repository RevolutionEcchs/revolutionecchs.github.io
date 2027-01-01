(function(){
  const dup = document.getElementById("snes-16bit-sprite-lab"); if(dup) dup.remove();
  const old = document.getElementById("technye-rpg-studio"); if(old) old.remove();
  const host = document.getElementById("af-first-society-blend") || document.body;
  const O = String.fromCharCode(60), C = String.fromCharCode(62);
  const el = (t, a, h) => O + t + (a ? " " + a : "") + C + (h || "") + O + "/" + t + C;

  const wrap = document.createElement("div");
  wrap.id = "technye-rpg-studio";
  wrap.style.cssText = "margin-top:14px;padding:12px;border:3px solid #27272a;background:#f4efe6;color:#18181b;font-family:monospace;";
  const tabsHtml = new Array("hair","eyes","skin","outfit","gear").map(t => el("button","data-tab='" + t + "' style='padding:4px 8px;font-size:11px;text-transform:uppercase;'",t)).join("");
  wrap.innerHTML =
    el("div","style='display:flex;justify-content:space-between;border-bottom:2px solid #27272a;padding-bottom:6px;margin-bottom:10px;'",
      el("strong","","HI-RES 16-BIT SNES / HD-2D PORTRAIT & 64x64 SPRITE STUDIO (100% ORIGINAL IP)") +
      el("span","style='font-size:11px;'","96x96 Cel-Shaded Portrait + 64x64 Walk Sheet")) +
    el("div","style='display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:12px;'",
      el("div","style='border:2px solid #27272a;background:#fff;padding:10px;text-align:center;'",
        el("div","style='display:flex;gap:10px;justify-content:center;margin-bottom:8px;'",
          el("canvas","id='rpg-bust' width='192' height='192' style='border:2px solid #18181b;background:#241c35;image-rendering:pixelated;'") +
          el("canvas","id='rpg-chibi' width='144' height='192' style='border:2px solid #18181b;background:#1e293b;image-rendering:pixelated;'")) +
        el("canvas","id='rpg-walk' width='256' height='64' style='width:100%;max-width:256px;display:block;margin:0 auto 8px;border:2px solid #18181b;background:#0f172a;image-rendering:pixelated;'") +
        el("div","style='display:flex;gap:5px;justify-content:center;'",
          el("button","id='rpg-rand' style='padding:5px 8px;font-size:11px;'","RANDOMIZE") +
          el("button","id='rpg-roster' style='padding:5px 8px;font-size:11px;'","SAVE TO ROSTER") +
          el("button","id='rpg-sheet' style='padding:5px 8px;font-size:11px;'","EXPORT 64x64 SHEET"))) +
      el("div","style='border:2px solid #27272a;background:#fff;padding:10px;'",
        el("div","id='rpg-tabs' style='display:flex;gap:4px;margin-bottom:8px;flex-wrap:wrap;'", tabsHtml) +
        el("div","id='rpg-swatches' style='display:grid;grid-template-columns:repeat(6,1fr);gap:4px;margin-bottom:8px;'") +
        el("div","id='rpg-tiles' style='display:grid;grid-template-columns:repeat(4,1fr);gap:5px;'"))) +
    el("div","style='margin-top:10px;border:3px solid #1e3a8a;background:#0f172a;color:#f8fafc;padding:10px;border-radius:4px;'",
      el("div","id='rpg-speaker' style='display:inline-block;background:#ffe066;color:#111;padding:2px 8px;font-weight:bold;margin-bottom:5px;'","Sundance // Mutant High") +
      el("div","id='rpg-fictional' style='font-size:20px;color:#ffe066;margin-bottom:3px;'","In Darkness there is no rainbow...") +
      el("div","id='rpg-english' style='font-size:12px;color:#cbd5e1;'","High-density SNES sprite + portrait synced across Eggdrop & Basilisk."));
  host.appendChild(wrap);

  const PAL = new Array("#f7d3ba","#dba882","#9c623e","#543322","#7c3aed","#ec4899","#06b6d4","#10b981","#f59e0b","#ef4444","#f8fafc","#1e293b");
  const ST = { tab:"hair", hair:0, eyes:0, skin:0, outfit:1, gear:1, hairCol:"#7c3aed", eyeCol:"#38bdf8", skinCol:"#f7d3ba", outfitCol:"#0891b2", gearCol:"#f59e0b" };
  let step = 0;

  function shadeHex(hex, amt){
    const n = parseInt(hex.slice(1),16);
    const r = Math.min(255,Math.max(0,(n>>16)+amt)), g = Math.min(255,Math.max(0,((n>>8)&255)+amt)), b = Math.min(255,Math.max(0,(n&255)+amt));
    return "#" + ((1<<24)+(r<<16)+(g<<8)+b).toString(16).slice(1);
  }

  function drawSprite64(ctx, ox, oy, sc, fr){
    const bob = (fr % 2 === 1) ? 1 : 0;
    const P = (x,y,w,h,c) => { ctx.fillStyle = c; ctx.fillRect(ox + x*sc, oy + (y+bob)*sc, w*sc, h*sc); };
    const ink = "#12101c", skS = shadeHex(ST.skinCol,-34), hrH = shadeHex(ST.hairCol,42), hrS = shadeHex(ST.hairCol,-38), otS = shadeHex(ST.outfitCol,-35);
    ctx.fillStyle = "rgba(0,0,0,0.4)"; ctx.fillRect(ox+20*sc, oy+58*sc, 24*sc, 4*sc);
    if(ST.gear===4){ P(10,24,10,16,ink); P(11,25,8,14,"#ec4899"); P(13,27,5,10,"#fbcfe8"); P(44,24,10,16,ink); P(45,25,8,14,"#ec4899"); P(46,27,5,10,"#fbcfe8"); }
    if(ST.gear===1){ P(48,12,2,46,"#d97706"); P(46,8,6,6,ink); P(47,9,4,4,"#22d3ee"); P(48,10,2,2,"#ffffff"); }
    if(ST.hair===0||ST.hair===3){ P(15,15,7,26,ink); P(16,16,5,24,ST.hairCol); P(17,18,2,18,hrH); P(42,15,7,26,ink); P(43,16,5,24,ST.hairCol); P(45,18,2,18,hrH); }
    P(21,10,22,20,ink); P(22,11,20,18,ST.skinCol); P(22,25,20,4,skS); P(23,28,18,2,ink);
    if(ST.eyes===2||ST.eyes===3){ P(22,19,20,5,ink); P(23,20,18,3,"#00f5d4"); P(25,20,6,1,"#ffffff"); }
    else { P(24,19,5,6,ink); P(25,20,3,4,"#ffffff"); P(26,20,2,4,ST.eyeCol); P(26,20,1,1,"#ffffff"); P(35,19,5,6,ink); P(36,20,3,4,"#ffffff"); P(36,20,2,4,ST.eyeCol); P(36,20,1,1,"#ffffff"); }
    P(30,26,4,1,"#be123c");
    P(20,7,24,9,ink); P(21,8,22,7,ST.hairCol); P(23,10,18,2,hrH); P(21,14,4,4,ST.hairCol); P(29,14,5,3,hrS); P(39,14,4,4,ST.hairCol);
    if(ST.hair===1||ST.hair===4){ P(27,2,10,6,ink); P(28,3,8,5,"#a3e635"); P(30,4,4,2,"#ecfccb"); }
    P(20,30,24,16,ink); P(21,31,22,14,ST.outfitCol); P(21,41,22,4,otS); P(29,31,6,14,"#f8fafc"); P(31,31,2,14,"#cbd5e1");
    P(16,31,5,13,ink); P(17,32,3,11,ST.outfitCol); P(17,41,3,3,ST.skinCol); P(43,31,5,13,ink); P(44,32,3,11,ST.outfitCol); P(44,41,3,3,ST.skinCol);
    const lY = fr===1?-2:fr===3?1:0, rY = fr===3?-2:fr===1?1:0;
    P(22,46+lY,8,12,ink); P(23,46+lY,6,8,"#1e293b"); P(22,54+lY,8,4,"#e11d48"); P(23,55+lY,6,1,"#fda4af");
    P(34,46+rY,8,12,ink); P(35,46+rY,6,8,"#1e293b"); P(34,54+rY,8,4,"#e11d48"); P(35,55+rY,6,1,"#fda4af");
  }

  function drawBust96(ctx){
    ctx.imageSmoothingEnabled = false;
    const P = (x,y,w,h,c) => { ctx.fillStyle = c; ctx.fillRect(x*2, y*2, w*2, h*2); };
    const ink = "#12101c", skS = shadeHex(ST.skinCol,-32), hrH = shadeHex(ST.hairCol,45), hrS = shadeHex(ST.hairCol,-36), otS = shadeHex(ST.outfitCol,-34);
    P(0,0,96,96,"#241c35"); ctx.fillStyle = "#9333ea"; ctx.beginPath(); ctx.arc(96,96,74,0,Math.PI*2); ctx.fill(); ctx.strokeStyle = "#f5d0fe"; ctx.lineWidth = 4; ctx.stroke();
    if(ST.hair===0||ST.hair===3){ P(16,24,14,54,ink); P(18,26,10,50,ST.hairCol); P(20,30,4,40,hrH); P(66,24,14,54,ink); P(68,26,10,50,ST.hairCol); P(72,30,4,40,hrH); }
    P(18,66,60,30,ink); P(20,68,56,28,ST.outfitCol); P(20,86,56,10,otS); P(40,68,16,28,"#f8fafc"); P(46,68,4,28,"#94a3b8");
    P(40,56,16,14,ink); P(42,56,12,12,skS); P(28,22,40,36,ink); P(30,24,36,32,ST.skinCol); P(30,50,36,6,skS);
    if(ST.eyes===2||ST.eyes===3){ P(29,36,38,9,ink); P(31,38,34,5,"#00f5d4"); P(34,38,12,2,"#ffffff"); }
    else { P(33,35,10,11,ink); P(34,36,8,9,"#ffffff"); P(36,37,5,8,ST.eyeCol); P(37,39,3,4,"#0f172a"); P(36,37,2,2,"#ffffff"); P(53,35,10,11,ink); P(54,36,8,9,"#ffffff"); P(55,37,5,8,ST.eyeCol); P(56,39,3,4,"#0f172a"); P(55,37,2,2,"#ffffff"); }
    P(44,50,8,2,"#be123c"); P(25,12,46,16,ink); P(27,14,42,12,ST.hairCol); P(30,17,36,3,hrH); P(28,25,8,10,ST.hairCol); P(42,25,11,8,hrS); P(60,25,8,10,ST.hairCol);
    if(ST.hair===1||ST.hair===4){ P(40,4,16,10,ink); P(42,6,12,8,"#a3e635"); P(45,7,6,3,"#ecfccb"); }
  }

  function drawAll(){
    drawBust96(document.getElementById("rpg-bust").getContext("2d"));
    const cc = document.getElementById("rpg-chibi").getContext("2d"); cc.imageSmoothingEnabled = false; cc.fillStyle = "#1e293b"; cc.fillRect(0,0,144,192); drawSprite64(cc, 8, 0, 2, step);
    const wc = document.getElementById("rpg-walk").getContext("2d"); wc.imageSmoothingEnabled = false; wc.fillStyle = "#0f172a"; wc.fillRect(0,0,256,64);
    for(let i=0;i<4;i++) drawSprite64(wc, i*64, 0, 1, i);
    const fCfg = window.getTechnyeFontConfig ? window.getTechnyeFontConfig() : { fontId:"EcchPrefab", sample:"In Darkness there is no rainbow..." };
    const fEl = document.getElementById("rpg-fictional");
    if(fEl){ fEl.style.fontFamily = "'" + fCfg.fontId + "', monospace"; fEl.textContent = fCfg.sample || "In Darkness there is no rainbow..."; }
  }

  function renderUI(){
    const sw = document.getElementById("rpg-swatches");
    sw.innerHTML = PAL.map(c => el("div","data-c='" + c + "' style='height:20px;background:" + c + ";border:2px solid #18181b;cursor:pointer;'")).join("");
    sw.querySelectorAll("div").forEach(d => d.onclick = () => { Reflect.set(ST, ST.tab + "Col", d.dataset.c); drawAll(); });
    const MAP = { hair: new Array("Twin Tails","Spiky Punk","Bob Cut","Long Locks","Mohawk","Braids","Undercut","Wavy"), eyes: new Array("Heroic","Sharp","Cyber Visor","Shades","Starry","Stoic","Cat-Eye","Glow"), skin: new Array("Warm Fair","Olive","Golden","Deep Umber","Saurian","Holo-Pale","Bronze","Ashen"), outfit: new Array("Tunic","Rebel Jacket","Holo-Coat","Trench","Core Suit","Overalls","Hoodie","Armor"), gear: new Array("None","Orb Staff","Cassette","Grimoire","Energy Wings","Crown","Headphones","Lantern") };
    const L = Reflect.get(MAP, ST.tab);
    const tl = document.getElementById("rpg-tiles");
    tl.innerHTML = L.map((lbl,i) => el("button","data-i='" + i + "' style='padding:5px 3px;font-size:10px;'",(i+1)+". "+lbl)).join("");
    tl.querySelectorAll("button").forEach(b => b.onclick = () => { Reflect.set(ST, ST.tab, +b.dataset.i); drawAll(); });
  }

  document.querySelectorAll("#rpg-tabs button").forEach(b => b.onclick = () => { ST.tab = b.dataset.tab; renderUI(); });
  document.getElementById("rpg-rand").onclick = () => { new Array("hair","eyes","skin","outfit","gear").forEach(k => Reflect.set(ST, k, Math.floor(Math.random()*8))); new Array("hairCol","eyeCol","outfitCol").forEach(k => Reflect.set(ST, k, PAL.at(Math.floor(Math.random()*PAL.length)))); drawAll(); };
  document.getElementById("rpg-sheet").onclick = () => { const a=document.createElement("a"); a.href=document.getElementById("rpg-walk").toDataURL("image/png"); a.download="technye_64x64_walk_sheet.png"; a.click(); };
  document.getElementById("rpg-roster").onclick = () => {
    const r = JSON.parse(localStorage.getItem("technye_party_roster") || "null") || new Array();
    const p = JSON.parse(localStorage.getItem("technye_json_profile") || '{"handle":"Sundance","crew":"Mutant High"}');
    r.unshift({ handle:p.handle||"Sundance", crew:p.crew||"Mutant High", state:ST, bust:document.getElementById("rpg-bust").toDataURL("image/png"), sheet:document.getElementById("rpg-walk").toDataURL("image/png") });
    localStorage.setItem("technye_party_roster", JSON.stringify(r.slice(0,12)));
    document.getElementById("rpg-speaker").textContent = (p.handle||"Sundance") + " // SAVED HI-RES SPRITE TO ROSTER (" + r.length + ")";
  };
  renderUI(); drawAll();
  setInterval(() => { step = (step + 1) % 4; drawAll(); }, 350);
})();
