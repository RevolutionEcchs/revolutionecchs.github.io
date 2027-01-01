(function(){
  const bust = document.getElementById("rpg-bust"), chibi = document.getElementById("rpg-chibi");
  if(!bust || !chibi) return;
  bust.width = 240; bust.height = 240; chibi.width = 200; chibi.height = 240;
  let yaw = 0.35, t = 0;

  function proj(x, y, z, cx, cy, sc){
    const ca = Math.cos(yaw), sa = Math.sin(yaw);
    const rx = x * ca - z * sa, rz = x * sa + z * ca;
    const p = 180 / (180 + rz);
    return new Array(cx + rx * sc * p, cy + y * sc * p, rz);
  }

  function poly(ctx, pts, fill, shade){
    ctx.beginPath();
    pts.forEach((p, i) => { if(i===0) ctx.moveTo(p.at(0), p.at(1)); else ctx.lineTo(p.at(0), p.at(1)); });
    ctx.closePath(); ctx.fillStyle = fill; ctx.fill();
    if(shade){ ctx.fillStyle = shade; ctx.fill(); }
    ctx.strokeStyle = "#120f1d"; ctx.lineWidth = 1.5; ctx.stroke();
  }

  function drawN64Scene(ctx, W, H, isBust){
    ctx.imageSmoothingEnabled = false;
    const g = ctx.createLinearGradient(0,0,0,H); g.addColorStop(0,"#2a1d3d"); g.addColorStop(0.65,"#1a2639"); g.addColorStop(1,"#3b2a22");
    ctx.fillStyle = g; ctx.fillRect(0,0,W,H);
    ctx.fillStyle = "rgba(255,190,110,0.16)"; ctx.beginPath(); ctx.arc(W*0.5, 22, 75, 0, Math.PI*2); ctx.fill();

    const cx = W*0.5, cy = isBust ? 145 : 138, sc = isBust ? 2.4 : 1.55, bob = Math.sin(t*4)*2;
    const hc = (document.querySelector("#rpg-swatches div") ? getComputedStyle(document.getElementById("rpg-bust")).borderColor : "#7c3aed");
    const hrCol = localStorage.getItem("n64_hr") || "#7c3aed", otCol = localStorage.getItem("n64_ot") || "#0891b2", skCol = localStorage.getItem("n64_sk") || "#f6cfb2";
    function box3d(x0,y0,z0,w,h,d,col){
      const v = new Array(proj(x0,y0,z0,cx,cy+bob,sc), proj(x0+w,y0,z0,cx,cy+bob,sc), proj(x0+w,y0+h,z0,cx,cy+bob,sc), proj(x0,y0+h,z0,cx,cy+bob,sc), proj(x0,y0,z0+d,cx,cy+bob,sc), proj(x0+w,y0,z0+d,cx,cy+bob,sc), proj(x0+w,y0+h,z0+d,cx,cy+bob,sc), proj(x0,y0+h,z0+d,cx,cy+bob,sc));
      poly(ctx, new Array(v.at(0),v.at(1),v.at(5),v.at(4)), col, "rgba(255,255,255,0.18)");
      poly(ctx, new Array(v.at(1),v.at(2),v.at(6),v.at(5)), col, "rgba(0,0,0,0.28)");
      poly(ctx, new Array(v.at(0),v.at(1),v.at(2),v.at(3)), col, null);
    }
    if(!isBust){ const st = Math.sin(t*4)*5; box3d(-11,16+st,-6,9,24,12,"#1e293b"); box3d(2,16-st,-6,9,24,12,"#1e293b"); }
    box3d(-16,-14,-10,32,30,20,otCol); box3d(-5,-14,-11,10,30,2,"#f8fafc");
    if(!isBust){ box3d(-24,-12,-6,8,22,12,otCol); box3d(16,-12,-6,8,22,12,otCol); }
    box3d(-14,-44,-13,28,28,26,skCol);
    box3d(-15,-48,-14,30,10,28,hrCol); box3d(-8,-56,-8,16,8,16,"#a3e635");
    box3d(-9,-33,-14,6,6,2,"#ffffff"); box3d(3,-33,-14,6,6,2,"#ffffff");
    box3d(-7,-32,-15,3,4,1,"#0284c7"); box3d(5,-32,-15,3,4,1,"#0284c7");
    for(let sy=0; sy<H; sy+=3){ ctx.fillStyle="rgba(0,0,0,0.18)"; ctx.fillRect(0,sy,W,1); }
  }
  document.querySelectorAll("#rpg-swatches div").forEach(d => d.addEventListener("click", () => {
    const tab = document.querySelector("#rpg-tabs button:focus")?.dataset.tab || "hair";
    if(tab==="hair") localStorage.setItem("n64_hr", d.dataset.c);
    if(tab==="outfit") localStorage.setItem("n64_ot", d.dataset.c);
    if(tab==="skin") localStorage.setItem("n64_sk", d.dataset.c);
  }));
  setInterval(() => { t += 0.08; yaw = Math.sin(t*0.6)*0.55; drawN64Scene(bust.getContext("2d"),240,240,true); drawN64Scene(chibi.getContext("2d"),200,240,false); }, 60);
})();
