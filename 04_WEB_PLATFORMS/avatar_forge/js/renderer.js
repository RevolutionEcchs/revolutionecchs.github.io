const el=(tag,attrs={})=>{const n=document.createElementNS("http://www."+"w3.org/2000/svg",tag);Object.entries(attrs).forEach(([k,v])=>n.setAttribute(k,v));return n};
const SLOT_BOX={body:new Array(60,90,120,210),head:new Array(86,20,68,72),hair:new Array(74,10,92,125),torso:new Array(76,84,88,92),legs:new Array(80,170,80,122),footwear:new Array(72,284,96,30),accessory:new Array(54,54,132,165)};
let vtExpr="idle",vtTalk=0,micOn=false,chroma="dark";

function shadeHex(hex,amt){
 const v=parseInt((hex||"#888888").replace("#",""),16);
 const r=Math.max(0,Math.min(255,((v>>16)&255)+amt)),g=Math.max(0,Math.min(255,((v>>8)&255)+amt)),b=Math.max(0,Math.min(255,(v&255)+amt));
 return "rgb("+r+","+g+","+b+")";
}

function drawMugenSprite(c){
 const cv=document.createElement("canvas");cv.width=80;cv.height=112;
 const x=cv.getContext("2d");x.imageSmoothingEnabled=false;
 const p=c.palette,ink="#111019";
 const px=(rx,ry,rw,rh,col)=>{x.fillStyle=col;x.fillRect(Math.round(rx),Math.round(ry),Math.round(rw),Math.round(rh));};
 const shaded=(rx,ry,rw,rh,base)=>{px(rx-1,ry-1,rw+2,rh+2,ink);px(rx,ry,rw,rh,base);px(rx,ry,Math.max(1,rw*0.32),rh,shadeHex(base,28));px(rx+rw*0.68,ry,Math.ceil(rw*0.32),rh,shadeHex(base,-36));};

 px(22,106,36,4,"rgba(0,0,0,0.45)");
 if(c.accessory==="cape")shaded(20,34,40,56,p.accessory);
 if(c.accessory==="wings"){shaded(8,26,18,34,p.accessory);shaded(54,26,18,34,p.accessory);}
 if(c.hair==="long")shaded(26,15,28,36,p.hair);
 shaded(28,60,10,38,p.legs);shaded(42,60,10,38,p.legs);
 px(29,72,8,1,shadeHex(p.legs,-48));px(43,74,8,1,shadeHex(p.legs,-48));px(29,85,8,1,shadeHex(p.legs,26));px(43,83,8,1,shadeHex(p.legs,26));
 shaded(26,98,12,8,p.footwear);shaded(42,98,12,8,p.footwear);px(26,104,12,2,"#e2e8f0");px(42,104,12,2,"#e2e8f0");
 shaded(25,31,30,30,p.torso);px(36,37,8,9,"#00f5d4");px(38,39,4,5,"#ff1e8a");
 shaded(19,32,6,26,p.skin);shaded(55,32,6,26,p.skin);shaded(19,32,6,11,p.torso);shaded(55,32,6,11,p.torso);
 px(36,26,8,6,p.skin);shaded(30,10,20,18,p.skin);
 px(33,17,4,3,"#ffffff");px(43,17,4,3,"#ffffff");px(35,17,2,3,p.eyes);px(44,17,2,3,p.eyes);px(32,15,5,1,ink);px(43,15,5,1,ink);
 const mH=vtTalk>0.2?3:(vtExpr==="hype"?2:1);px(37,23,6,mH,mH>1?"#be123c":shadeHex(p.skin,-45));
 if(c.head==="visor")px(30,16,20,4,"#00f5d4");
 if(c.hair==="spiky"||c.hair==="mohawk"){shaded(29,6,22,7,p.hair);px(34,3,4,4,p.hair);px(42,4,4,3,p.hair);}else shaded(29,7,22,8,p.hair);
 return cv.toDataURL("image/png");
}
export function renderCharacter(svg,c){
 svg.replaceChildren();
 const st=el("style");st.textContent="@keyframes mgIdle{0%,100%{transform:translateY(0)}50%{transform:translateY(-2px)}}#mg-spr{animation:mgIdle .85s steps(2) infinite}";
 svg.append(st);
 if(chroma!=="clear")svg.append(el("rect",{x:0,y:0,width:240,height:320,fill:chroma==="green"?"#00b140":"#12101c"}));
 if(chroma==="dark")svg.append(el("path",{d:"M0 252 L240 252 M35 252 L0 320 M120 252 L120 320 M205 252 L240 320","stroke":"#ff1e8a","stroke-opacity":".25","stroke-width":1.5}));
 const img=el("image",{id:"mg-spr",href:drawMugenSprite(c),x:16,y:6,width:208,height:304,preserveAspectRatio:"xMidYMid meet"});
 img.style.imageRendering="pixelated";svg.append(img);svg.style.imageRendering="pixelated";
 Object.entries(c.customLayers||new Object()).forEach(entry=>{const slot=entry.at(0),item=entry.at(1),b=Reflect.get(SLOT_BOX,slot);const uri=typeof item==="string"?item:item?.uri;if(!b||!uri)return;const ox=item?.x||0,oy=item?.y||0,sc=(item?.scale||100)/100,w=b.at(2)*sc,h=b.at(3)*sc;svg.append(el("image",{href:uri,x:b.at(0)+(b.at(2)-w)/2+ox,y:b.at(1)+(b.at(3)-h)/2+oy,width:w,height:h,preserveAspectRatio:"xMidYMid meet"}))});
 if(!document.getElementById("vt-bar")){const bar=document.createElement("div");bar.id="vt-bar";bar.style.cssText="display:flex;gap:4px;flex-wrap:wrap;margin-top:6px;";new Array("idle","smirk","hype","mic","obs").forEach(m=>{const b=document.createElement("button");b.textContent=m==="mic"?"Live Mic":m==="obs"?"OBS BG":"Expr: "+m;b.style.cssText="padding:4px 7px;font-size:11px;";b.onclick=()=>{if(m==="mic"){micOn=!micOn;b.textContent=micOn?"Mic ON":"Live Mic";if(micOn)navigator.mediaDevices?.getUserMedia({audio:true}).then(s=>{const ac=new AudioContext(),an=ac.createAnalyser();ac.createMediaStreamSource(s).connect(an);const d=new Uint8Array(an.frequencyBinCount);setInterval(()=>{if(!micOn){vtTalk=0;return;}an.getByteFrequencyData(d);vtTalk=d.reduce((a,v)=>a+v,0)/(d.length*90);renderCharacter(svg,c);},90);});}else if(m==="obs"){chroma=chroma==="dark"?"green":chroma==="green"?"clear":"dark";renderCharacter(svg,c);}else{vtExpr=m;renderCharacter(svg,c);}};bar.append(b);});svg.parentElement?.insertAdjacentElement("afterend",bar);}
}
