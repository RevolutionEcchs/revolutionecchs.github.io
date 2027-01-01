const el=(tag,attrs={})=>{const n=document.createElementNS("http://www."+"w3.org/2000/svg",tag);Object.entries(attrs).forEach(([k,v])=>n.setAttribute(k,v));return n};
const SLOT_BOX={body:new Array(60,90,120,210),head:new Array(86,20,68,72),hair:new Array(74,10,92,125),torso:new Array(76,84,88,92),legs:new Array(80,170,80,122),footwear:new Array(72,284,96,30),accessory:new Array(54,54,132,165)};
let vtExpr="idle",vtTalk=0,micOn=false,chroma="dark",ffMode="battle";

function tone(hex,amt){
 const v=parseInt((hex||"#888888").replace("#",""),16);
 const r=Math.max(0,Math.min(255,((v>>16)&255)+amt)),g=Math.max(0,Math.min(255,((v>>8)&255)+amt)),b=Math.max(0,Math.min(255,(v&255)+amt));
 return "rgb("+r+","+g+","+b+")";
}

function drawSprite(c){
 const cv=document.createElement("canvas");cv.width=96;cv.height=136;
 const ctx=cv.getContext("2d");ctx.imageSmoothingEnabled=false;
 const p=c.palette,ink="#110f1a";
 const dot=(x,y,w,h,col)=>{ctx.fillStyle=col;ctx.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));};
 const poly=(pts,base)=>{
  ctx.beginPath();pts.forEach((pt,i)=>{if(i===0)ctx.moveTo(pt.at(0),pt.at(1));else ctx.lineTo(pt.at(0),pt.at(1));});ctx.closePath();
  ctx.fillStyle=base;ctx.fill();ctx.lineWidth=1.5;ctx.strokeStyle=ink;ctx.stroke();
 };

 dot(26,128,44,5,"rgba(0,0,0,0.45)");
 if(ffMode==="overworld"){
  if(c.accessory==="cape")poly(new Array(new Array(30,58),new Array(64,58),new Array(70,114),new Array(24,114)),p.accessory);
  poly(new Array(new Array(36,88),new Array(46,88),new Array(44,118),new Array(33,118)),p.legs);
  poly(new Array(new Array(50,88),new Array(60,88),new Array(63,118),new Array(52,118)),p.legs);
  poly(new Array(new Array(31,118),new Array(45,118),new Array(45,127),new Array(28,127)),p.footwear);
  poly(new Array(new Array(51,118),new Array(65,118),new Array(68,127),new Array(51,127)),p.footwear);
  poly(new Array(new Array(32,56),new Array(64,56),new Array(68,89),new Array(28,89)),p.torso);
  poly(new Array(new Array(43,56),new Array(53,56),new Array(53,89),new Array(43,89)),tone(p.torso,36));
  poly(new Array(new Array(33,24),new Array(63,24),new Array(61,54),new Array(35,54)),p.skin);
  poly(new Array(new Array(30,28),new Array(36,10),new Array(46,20),new Array(52,8),new Array(60,20),new Array(67,14),new Array(65,32)),p.hair);
  dot(41,38,4,5,"#ffffff");dot(53,38,4,5,"#ffffff");dot(43,39,2,4,p.eyes);dot(55,39,2,4,p.eyes);
  dot(45,48,7,vtTalk>0.2?4:2,vtTalk>0.2?"#be123c":tone(p.skin,-45));
 } else {
  if(c.accessory==="cape")poly(new Array(new Array(28,44),new Array(66,44),new Array(76,120),new Array(18,120)),p.accessory);
  if(c.accessory==="wings"){poly(new Array(new Array(30,46),new Array(6,24),new Array(16,74),new Array(32,76)),p.accessory);poly(new Array(new Array(66,46),new Array(90,24),new Array(80,74),new Array(64,76)),p.accessory);}
  poly(new Array(new Array(35,74),new Array(47,74),new Array(43,118),new Array(29,118)),p.legs);
  poly(new Array(new Array(50,74),new Array(62,74),new Array(68,118),new Array(54,118)),p.legs);
  poly(new Array(new Array(33,94),new Array(44,96),new Array(33,98)),tone(p.legs,-42));poly(new Array(new Array(53,94),new Array(64,96),new Array(53,98)),tone(p.legs,-42));
  poly(new Array(new Array(27,118),new Array(44,118),new Array(44,129),new Array(22,129)),p.footwear);
  poly(new Array(new Array(53,118),new Array(70,118),new Array(75,129),new Array(53,129)),p.footwear);
  dot(23,126,21,3,"#f8fafc");dot(53,126,22,3,"#f8fafc");
  poly(new Array(new Array(31,42),new Array(65,42),new Array(61,75),new Array(35,75)),p.torso);
  poly(new Array(new Array(44,42),new Array(52,42),new Array(51,75),new Array(45,75)),tone(p.torso,34));
  poly(new Array(new Array(31,43),new Array(21,62),new Array(25,84),new Array(32,83),new Array(35,58)),p.skin);
  poly(new Array(new Array(65,43),new Array(75,62),new Array(71,84),new Array(64,83),new Array(61,58)),p.skin);
  poly(new Array(new Array(31,43),new Array(22,59),new Array(32,62),new Array(35,49)),p.torso);
  poly(new Array(new Array(65,43),new Array(74,59),new Array(64,62),new Array(61,49)),p.torso);
  poly(new Array(new Array(38,18),new Array(58,18),new Array(56,38),new Array(48,42),new Array(40,38)),p.skin);
  poly(new Array(new Array(35,22),new Array(33,8),new Array(44,15),new Array(50,5),new Array(56,15),new Array(64,9),new Array(61,24),new Array(48,19)),p.hair);
  dot(41,26,5,3,"#ffffff");dot(51,26,5,3,"#ffffff");dot(43,26,3,3,p.eyes);dot(53,26,3,3,p.eyes);
  dot(45,35,7,vtTalk>0.2?4:(vtExpr==="hype"?3:1),vtTalk>0.2?"#be123c":tone(p.skin,-45));
 }
 return cv.toDataURL("image/png");
}
export function renderCharacter(svg,c){
 svg.replaceChildren();
 const st=el("style");st.textContent="@keyframes mgStance{0%,100%{transform:translateY(0)}50%{transform:translateY(-2px)}}#mg-spr{animation:mgStance .75s steps(2) infinite}";
 svg.append(st);
 if(chroma!=="clear")svg.append(el("rect",{x:0,y:0,width:240,height:320,fill:chroma==="green"?"#00b140":"#12101c"}));
 if(chroma==="dark")svg.append(el("path",{d:"M0 252 L240 252 M35 252 L0 320 M120 252 L120 320 M205 252 L240 320","stroke":"#ff1e8a","stroke-opacity":".25","stroke-width":1.5}));
 const img=el("image",{id:"mg-spr",href:drawSprite(c),x:12,y:4,width:216,height:312,preserveAspectRatio:"xMidYMid meet"});
 img.style.imageRendering="pixelated";svg.append(img);svg.style.imageRendering="pixelated";
 Object.entries(c.customLayers||new Object()).forEach(entry=>{const slot=entry.at(0),item=entry.at(1),b=Reflect.get(SLOT_BOX,slot);const uri=typeof item==="string"?item:item?.uri;if(!b||!uri)return;const ox=item?.x||0,oy=item?.y||0,sc=(item?.scale||100)/100,w=b.at(2)*sc,h=b.at(3)*sc;svg.append(el("image",{href:uri,x:b.at(0)+(b.at(2)-w)/2+ox,y:b.at(1)+(b.at(3)-h)/2+oy,width:w,height:h,preserveAspectRatio:"xMidYMid meet"}))});
 if(!document.getElementById("vt-bar")){const bar=document.createElement("div");bar.id="vt-bar";bar.style.cssText="display:flex;gap:4px;flex-wrap:wrap;margin-top:6px;";new Array("ff7","idle","smirk","hype","mic","obs").forEach(m=>{const b=document.createElement("button");b.textContent=m==="ff7"?"Mode: Battle (Trunks)":m==="mic"?"Live Mic":m==="obs"?"OBS BG":"Expr: "+m;b.style.cssText="padding:4px 7px;font-size:11px;";b.onclick=()=>{if(m==="ff7"){ffMode=ffMode==="battle"?"overworld":"battle";b.textContent=ffMode==="battle"?"Mode: Battle (Trunks)":"Mode: Overworld (Goten)";renderCharacter(svg,c);}else if(m==="mic"){micOn=!micOn;b.textContent=micOn?"Mic ON":"Live Mic";if(micOn)navigator.mediaDevices?.getUserMedia({audio:true}).then(s=>{const ac=new AudioContext(),an=ac.createAnalyser();ac.createMediaStreamSource(s).connect(an);const d=new Uint8Array(an.frequencyBinCount);setInterval(()=>{if(!micOn){vtTalk=0;return;}an.getByteFrequencyData(d);vtTalk=d.reduce((a,v)=>a+v,0)/(d.length*90);renderCharacter(svg,c);},90);});}else if(m==="obs"){chroma=chroma==="dark"?"green":chroma==="green"?"clear":"dark";renderCharacter(svg,c);}else{vtExpr=m;renderCharacter(svg,c);}};bar.append(b);});svg.parentElement?.insertAdjacentElement("afterend",bar);}
}
