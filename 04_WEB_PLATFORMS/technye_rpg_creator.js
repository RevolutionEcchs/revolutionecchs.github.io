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
      el("strong","","PS1 ERA (1998 CHRONO / XENOGEARS / FF) PORTRAIT & PRE-RENDERED SPRITE STUDIO") +
      el("span","style='font-size:11px;'","Gouraud-Shaded Portrait Bust + 4-Frame 2.5D Sprite Sheet")) +
    el("div","style='display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:12px;'",
      el("div","style='border:2px solid #27272a;background:#fff;padding:10px;text-align:center;'",
        el("div","style='display:flex;gap:10px;justify-content:center;margin-bottom:8px;'",
          el("canvas","id='rpg-bust' width='220' height='220' style='border:2px solid #18181b;background:#141226;'") +
          el("canvas","id='rpg-chibi' width='160' height='220' style='border:2px solid #18181b;background:#1b2234;'")) +
        el("canvas","id='rpg-walk' width='256' height='64' style='width:100%;max-width:256px;display:block;margin:0 auto 8px;border:2px solid #18181b;background:#0f172a;'") +
        el("div","style='display:flex;gap:5px;justify-content:center;'",
          el("button","id='rpg-rand' style='padding:5px 8px;font-size:11px;'","RANDOMIZE") +
          el("button","id='rpg-roster' style='padding:5px 8px;font-size:11px;'","SAVE TO ROSTER") +
          el("button","id='rpg-sheet' style='padding:5px 8px;font-size:11px;'","EXPORT PS1 SHEET"))) +
      el("div","style='border:2px solid #27272a;background:#fff;padding:10px;'",
        el("div","id='rpg-tabs' style='display:flex;gap:4px;margin-bottom:8px;flex-wrap:wrap;'", tabsHtml) +
        el("div","id='rpg-swatches' style='display:grid;grid-template-columns:repeat(6,1fr);gap:4px;margin-bottom:8px;'") +
        el("div","id='rpg-tiles' style='display:grid;grid-template-columns:repeat(4,1fr);gap:5px;'"))) +
    el("div","style='margin-top:10px;border:3px solid #1e3a8a;background:linear-gradient(180deg,#1e3a8a,#0f172a);color:#f8fafc;padding:10px;border-radius:6px;box-shadow:inset 0 0 0 2px #93c5fd;'",
      el("div","id='rpg-speaker' style='display:inline-block;background:#ffe066;color:#111;padding:2px 8px;font-weight:bold;margin-bottom:5px;'","Sundance // Mutant High") +
      el("div","id='rpg-fictional' style='font-size:20px;color:#ffe066;margin-bottom:3px;'","In Darkness there is no rainbow...") +
      el("div","id='rpg-english' style='font-size:12px;color:#e2e8f0;'","PS1-era Gouraud portrait + pre-rendered sprite synced to Eggdrop & Basilisk."));
  host.appendChild(wrap);

  const PAL = new Array("#f7d3ba","#dba882","#9c623e","#543322","#7c3aed","#ec4899","#06b6d4","#10b981","#f59e0b","#ef4444","#f8fafc","#1e293b");
  const ST = { tab:"hair", hair:0, eyes:0, skin:0, outfit:1, gear:1, hairCol:"#7c3aed", eyeCol:"#38bdf8", skinCol:"#f7d3ba", outfitCol:"#0891b2", gearCol:"#f59e0b" };
  let step = 0;

  function ditherFill(ctx, x, y, w, h, c1, c2){
    for(let py=y; py<y+h; py+=2){
      for(let px=x; px<x+w; px+=2){
        ctx.fillStyle = (((px+py)>>1)%2===0) ? c1 : c2;
        ctx.fillRect(px, py, 2, 2);
      }
    }
  }

  function drawDitherBust(ctx){
    ctx.imageSmoothingEnabled = false;
    ctx.fillStyle = "#12101a"; ctx.fillRect(0,0,220,220);
    ditherFill(ctx, 12, 12, 196, 196, "#2e1065", "#1e1b4b");
    ctx.fillStyle = "#09090b"; ctx.fillRect(46,144,128,68);
    ditherFill(ctx, 50, 148, 120, 60, ST.outfitCol, "#1e293b");
    ctx.fillStyle = "#f8fafc"; ctx.fillRect(96,148,28,60);
    ctx.fillStyle = "#09090b"; ctx.fillRect(70,48,80,88);
    ditherFill(ctx, 74, 52, 72, 68, ST.skinCol, ST.skinCol);
    ditherFill(ctx, 74, 114, 72, 18, ST.skinCol, "#9c623e");
    ctx.fillStyle = "#09090b"; ctx.fillRect(64,34,92,28);
    ditherFill(ctx, 68, 38, 84, 22, ST.hairCol, "#1e1b4b");
    if(ST.hair===0||ST.hair===3){ ditherFill(ctx, 44, 58, 22, 110, ST.hairCol, "#09090b"); ditherFill(ctx, 154, 58, 22, 110, ST.hairCol, "#09090b"); }
    if(ST.eyes===2||ST.eyes===3){ ctx.fillStyle="#09090b"; ctx.fillRect(74,80,72,16); ditherFill(ctx,76,82,68,12,"#00f5d4","#ec4899"); }
    else { ctx.fillStyle="#fff"; ctx.fillRect(82,82,18,14); ctx.fillRect(120,82,18,14); ctx.fillStyle=ST.eyeCol; ctx.fillRect(88,84,10,12); ctx.fillRect(126,84,10,12); ctx.fillStyle="#fff"; ctx.fillRect(88,84,4,4); ctx.fillRect(126,84,4,4); }
    ctx.fillStyle = "#be123c"; ctx.fillRect(102,114,16,4);
    for(let sy=0; sy<220; sy+=4){ ctx.fillStyle="rgba(0,0,0,0.22)"; ctx.fillRect(0,sy,220,1); }
  }

  function drawDitherSprite(ctx, ox, oy, sc, fr){
    const bob = (fr%2)*2*sc, P = (x,y,w,h,c) => { ctx.fillStyle=c; ctx.fillRect(ox+x*sc,oy+y*sc+bob,w*sc,h*sc); };
    P(10,4,12,11,"#09090b"); P(11,5,10,9,ST.skinCol); P(9,2,14,5,ST.hairCol);
    P(12,8,3,3,ST.eyeCol); P(17,8,3,3,ST.eyeCol);
    P(9,15,14,10,"#09090b"); P(10,16,12,8,ST.outfitCol); P(15,16,2,8,"#f8fafc");
    const lo = fr===1?-1:fr===3?1:0;
    P(11,25+lo,4,5,"#1e293b"); P(17,25-lo,4,5,"#1e293b");
  }
  function drawAll(){
    drawDitherBust(document.getElementById("rpg-bust").getContext("2d"));
    const cc = document.getElementById("rpg-chibi").getContext("2d"); cc.fillStyle="#1b2234"; cc.fillRect(0,0,160,220); drawDitherSprite(cc,16,24,4,step);
    const wc = document.getElementById("rpg-walk").getContext("2d"); wc.fillStyle="#0f172a"; wc.fillRect(0,0,256,64);
    for(let i=0;i<4;i++) drawDitherSprite(wc,i*64+16,4,1.6,i);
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
  document.getElementById("rpg-sheet").onclick = () => { const a=document.createElement("a"); a.href=document.getElementById("rpg-walk").toDataURL("image/png"); a.download="technye_crt_dither_sheet.png"; a.click(); };
  document.getElementById("rpg-roster").onclick = () => { const a=document.createElement("a"); a.href=document.getElementById("rpg-bust").toDataURL("image/png"); a.download="technye_crt_bust.png"; a.click(); };
  renderUI(); drawAll();
  setInterval(() => { step = (step + 1) % 4; drawAll(); }, 350);
})();
