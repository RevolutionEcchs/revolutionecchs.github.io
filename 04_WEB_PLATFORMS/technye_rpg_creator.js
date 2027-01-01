(function(){
  if(document.getElementById("technye-rpg-studio")) return;
  const host = document.getElementById("af-first-society-blend") || document.body;
  const O = String.fromCharCode(60), C = String.fromCharCode(62);
  const el = (t, attrs, html) => O + t + (attrs ? " " + attrs : "") + C + (html || "") + O + "/" + t + C;
  const wrap = document.createElement("div");
  wrap.id = "technye-rpg-studio";
  wrap.style.cssText = "margin-top:14px;padding:12px;border:3px solid #27272a;background:#f4efe6;color:#18181b;font-family:monospace;";
  wrap.innerHTML =
    el("div","style='display:flex;flex-wrap:wrap;justify-content:space-between;border-bottom:2px solid #27272a;padding-bottom:6px;margin-bottom:10px;'",
      el("strong","","16-BIT ACTION-RPG PORTRAIT, SPRITE & PARTY ROSTER STUDIO (100% ORIGINAL IP)") +
      el("span","style='font-size:11px;'","Portrait Bust + 4-Frame Walk Sheet + Global JSON Sync")) +
    el("div","style='display:grid;grid-template-columns:repeat(auto-fit,minmax(290px,1fr));gap:12px;'",
      el("div","style='border:2px solid #27272a;background:#fff;padding:10px;'",
        el("div","style='display:flex;gap:10px;justify-content:center;margin-bottom:8px;'",
          el("canvas","id='rpg-bust' width='144' height='144' style='border:2px solid #18181b;background:#2b2338;image-rendering:pixelated;'") +
          el("canvas","id='rpg-chibi' width='112' height='144' style='border:2px solid #18181b;background:#1e293b;image-rendering:pixelated;'")) +
        el("canvas","id='rpg-walk' width='256' height='64' style='width:100%;max-width:256px;display:block;margin:0 auto 8px;border:2px solid #18181b;background:#0f172a;image-rendering:pixelated;'") +
        el("div","style='display:flex;gap:5px;justify-content:center;'",
          el("button","id='rpg-rand' style='padding:5px 8px;font-size:11px;'","RANDOMIZE") +
          el("button","id='rpg-roster' style='padding:5px 8px;font-size:11px;'","SAVE TO ROSTER") +
          el("button","id='rpg-sheet' style='padding:5px 8px;font-size:11px;'","EXPORT SHEET PNG"))) +
      el("div","style='border:2px solid #27272a;background:#fff;padding:10px;'",
        el("div","id='rpg-tabs' style='display:flex;gap:4px;margin-bottom:8px;flex-wrap:wrap;'",
          ["hair","eyes","skin","outfit","gear"].map(t => el("button","data-tab='" + t + "' style='padding:4px 8px;font-size:11px;text-transform:uppercase;'",t)).join("")) +
        el("div","id='rpg-swatches' style='display:grid;grid-template-columns:repeat(6,1fr);gap:4px;margin-bottom:8px;'") +
        el("div","id='rpg-tiles' style='display:grid;grid-template-columns:repeat(4,1fr);gap:5px;'"))) +
    el("div","style='margin-top:10px;border:3px solid #1e3a8a;background:#0f172a;color:#f8fafc;padding:10px;border-radius:4px;'",
      el("div","id='rpg-speaker' style='display:inline-block;background:#ffe066;color:#111;padding:2px 8px;font-weight:bold;margin-bottom:5px;'","Sundance // Mutant High") +
      el("div","id='rpg-fictional' style='font-size:20px;color:#ffe066;margin-bottom:3px;'","In Darkness there is no rainbow...") +
      el("div","id='rpg-english' style='font-size:12px;color:#cbd5e1;'","Synced to Eggdrop, Basilisk & Action-RPG Party Roster."));
  host.appendChild(wrap);

  const PAL = ["#f5cba7","#d4a373","#8d5524","#4a2c18","#7c3aed","#ec4899","#06b6d4","#10b981","#f59e0b","#ef4444","#f8fafc","#1e293b"];
  const ST = { tab:"hair", hair:0, eyes:1, skin:0, outfit:2, gear:0, hairCol:"#7c3aed", eyeCol:"#38bdf8", skinCol:"#f5cba7", outfitCol:"#4338ca", gearCol:"#f59e0b" };
  let step = 0;

  function drawChibi(ctx, ox, oy, sc, fr){
    const P = (x,y,w,h,c) => { ctx.fillStyle = c; ctx.fillRect(ox+x*sc, oy+(y+(fr%2))*sc, w*sc, h*sc); };
    if(ST.gear === 4){ P(1,7,3,5,"#ff3399"); P(12,7,3,5,"#ff3399"); }
    P(4,2,8,6,ST.skinCol); P(3,1,10,3,ST.hairCol);
    if(ST.hair===0||ST.hair===3){ P(2,3,2,6,ST.hairCol); P(12,3,2,6,ST.hairCol); }
    if(ST.hair===1||ST.hair===4){ P(6,0,4,2,"#a3e635"); }
    if(ST.eyes===2||ST.eyes===3){ P(4,5,8,2,"#00f5d4"); } else { P(5,5,2,2,ST.eyeCol); P(9,5,2,2,ST.eyeCol); }
    P(4,8,8,5,ST.outfitCol); P(7,8,2,5,"#f8fafc"); P(2,9,2,4,ST.outfitCol); P(12,9,2,4,ST.outfitCol);
    const lo = fr===1?-1:fr===3?1:0; P(5,13+lo,2,3,"#1e293b"); P(9,13-lo,2,3,"#1e293b");
  }

  function drawAll(){
    const bc = document.getElementById("rpg-bust").getContext("2d"); bc.imageSmoothingEnabled = false;
    bc.fillStyle = "#2b2338"; bc.fillRect(0,0,144,144);
    bc.fillStyle = "#a855f7"; bc.beginPath(); bc.arc(72,72,56,0,Math.PI*2); bc.fill();
    bc.fillStyle = ST.outfitCol; bc.fillRect(32,102,80,42); bc.fillStyle = "#f8fafc"; bc.fillRect(62,102,20,42);
    bc.fillStyle = ST.skinCol; bc.fillRect(62,88,20,18); bc.fillRect(46,40,52,52);
    bc.fillStyle = ST.hairCol;
    if(ST.hair===0||ST.hair===3){ bc.fillRect(30,44,16,68); bc.fillRect(98,44,16,68); }
    bc.fillRect(42,26,60,22);
    if(ST.eyes===2||ST.eyes===3){ bc.fillStyle = "#00f5d4"; bc.fillRect(48,60,48,12); }
    else { bc.fillStyle="#fff"; bc.fillRect(50,60,14,12); bc.fillRect(80,60,14,12); bc.fillStyle=ST.eyeCol; bc.fillRect(54,62,8,10); bc.fillRect(84,62,8,10); }
    bc.fillStyle="#b91c1c"; bc.fillRect(66,80,12,4);

    const cc = document.getElementById("rpg-chibi").getContext("2d"); cc.fillStyle="#1e293b"; cc.fillRect(0,0,112,144); drawChibi(cc,8,12,6,step);
    const wc = document.getElementById("rpg-walk").getContext("2d"); wc.fillStyle="#0f172a"; wc.fillRect(0,0,256,64);
    for(let i=0;i<4;i++) drawChibi(wc,i*64+8,4,3,i);

    const fCfg = window.getTechnyeFontConfig ? window.getTechnyeFontConfig() : { fontId:"EcchPrefab", sample:"In Darkness there is no rainbow..." };
    const fEl = document.getElementById("rpg-fictional");
    if(fEl){ fEl.style.fontFamily = "'" + fCfg.fontId + "', monospace"; fEl.textContent = fCfg.sample || "In Darkness there is no rainbow..."; }
  }

  function renderUI(){
    const sw = document.getElementById("rpg-swatches");
    sw.innerHTML = PAL.map(c => el("div","data-c='" + c + "' style='height:20px;background:" + c + ";border:2px solid #18181b;cursor:pointer;'")).join("");
    sw.querySelectorAll("div").forEach(d => d.onclick = () => { ST[ST.tab + "Col"] = d.dataset.c; drawAll(); });
    const L = { hair:["Twin Tails","Spiky Punk","Bob Cut","Long Locks","Mohawk","Braids","Undercut","Wavy"], eyes:["Heroic","Sharp","Cyber Visor","Shades","Starry","Stoic","Cat-Eye","Glow"], skin:["Warm Fair","Olive","Golden","Deep Umber","Saurian","Holo-Pale","Bronze","Ashen"], outfit:["Tunic","Rebel Jacket","Holo-Coat","Trench","Core Suit","Overalls","Hoodie","Armor"], gear:["None","Orb Staff","Cassette","Grimoire","Energy Wings","Crown","Headphones","Lantern"] }[ST.tab];
    const tl = document.getElementById("rpg-tiles");
    tl.innerHTML = L.map((lbl,i) => el("button","data-i='" + i + "' style='padding:5px 3px;font-size:10px;'",(i+1)+". "+lbl)).join("");
    tl.querySelectorAll("button").forEach(b => b.onclick = () => { ST[ST.tab] = +b.dataset.i; drawAll(); });
  }

  document.querySelectorAll("#rpg-tabs button").forEach(b => b.onclick = () => { ST.tab = b.dataset.tab; renderUI(); });
  document.getElementById("rpg-rand").onclick = () => { ["hair","eyes","skin","outfit","gear"].forEach(k => ST[k]=Math.floor(Math.random()*8)); ["hairCol","eyeCol","outfitCol"].forEach(k => ST[k]=PAL[Math.floor(Math.random()*PAL.length)]); drawAll(); };
  document.getElementById("rpg-sheet").onclick = () => { const a=document.createElement("a"); a.href=document.getElementById("rpg-walk").toDataURL("image/png"); a.download="technye_4frame_sheet.png"; a.click(); };
  document.getElementById("rpg-roster").onclick = () => {
    const r = JSON.parse(localStorage.getItem("technye_party_roster") || "[]");
    const p = JSON.parse(localStorage.getItem("technye_json_profile") || '{"handle":"Sundance","crew":"Mutant High"}');
    r.unshift({ handle:p.handle||"Sundance", crew:p.crew||"Mutant High", state:ST, bust:document.getElementById("rpg-bust").toDataURL("image/png"), sheet:document.getElementById("rpg-walk").toDataURL("image/png") });
    localStorage.setItem("technye_party_roster", JSON.stringify(r.slice(0,12)));
    document.getElementById("rpg-speaker").textContent = (p.handle||"Sundance") + " // SAVED TO PARTY ROSTER (" + r.length + ")";
  };
  renderUI(); drawAll();
  setInterval(() => { step = (step + 1) % 4; drawAll(); }, 350);
})();
