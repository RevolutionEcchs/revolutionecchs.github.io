const el=(tag,attrs={})=>{const n=document.createElementNS("http://www."+"w3.org/2000/svg",tag);Object.entries(attrs).forEach(([k,v])=>n.setAttribute(k,v));return n};
const pth=(d,fill,stroke="#101118",w=2.4)=>el("path",{d,fill,stroke,"stroke-width":w,"stroke-linejoin":"round","stroke-linecap":"round"});
const shd=(d,op=".24")=>el("path",{d,fill:"#08090e","fill-opacity":op,stroke:"none"});
const hi=(d,op=".34")=>el("path",{d,fill:"#ffffff","fill-opacity":op,stroke:"none"});
const SLOT_BOX={body:new Array(60,90,120,210),head:new Array(86,20,68,72),hair:new Array(74,10,92,125),torso:new Array(76,84,88,92),legs:new Array(80,170,80,122),footwear:new Array(72,284,96,30),accessory:new Array(54,54,132,165)};
let vtExpr="idle",vtTalk=0,micOn=false,chroma="dark";

export function renderCharacter(svg,c){
 svg.replaceChildren();const p=c.palette;
 const st=el("style");st.textContent="@keyframes vtBlink{0%,93%,100%{transform:scaleY(1)}96%{transform:scaleY(.06)}}@keyframes vtFloat{0%,100%{transform:translateY(0) rotate(0deg)}50%{transform:translateY(-3px) rotate(.6deg)}}#vt-eyes{transform-origin:122px 54px;animation:vtBlink 3.8s infinite}#vt-rig{transform-origin:120px 260px;animation:vtFloat 3.4s ease-in-out infinite}";
 svg.append(st);
 if(chroma!=="clear")svg.append(el("rect",{x:0,y:0,width:240,height:320,fill:chroma==="green"?"#00b140":"#12101c"}));
 if(chroma==="dark")svg.append(el("path",{d:"M0 248 L240 248 M35 248 L0 320 M120 248 L120 320 M205 248 L240 320","stroke":"#ff1e8a","stroke-opacity":".25","stroke-width":1.5}),el("circle",{cx:120,cy:125,r:86,fill:"#ff1e8a","fill-opacity":".07"}));
 const rig=el("g",{id:"vt-rig"});svg.append(rig);
 const sc=c.body==="broad"?"translate(-8 0) scale(1.08 1)":c.body==="compact"?"translate(0 12) scale(.91 .93)":"";
 if(sc)rig.setAttribute("transform",sc);

 if(c.hair==="long")rig.append(pth("M84 44 Q64 98 72 162 Q90 170 100 150 L140 150 Q150 170 168 162 Q176 98 156 44 Z",p.hair),shd("M84 44 Q72 100 80 160 L96 156 Q86 100 96 48 Z"));
 if(c.accessory==="cape")rig.append(pth("M82 88 L42 132 L34 272 L82 262 L114 136",p.accessory),shd("M82 88 L56 136 L50 266 L82 262 L114 136"));
 if(c.accessory==="wings")rig.append(pth("M84 94 L18 48 L36 160 L84 170",p.accessory),pth("M156 94 L222 48 L204 160 L156 170",p.accessory));
 rig.append(pth("M86 172 L116 172 L112 288 L80 288 Z",p.legs),pth("M124 172 L154 172 L160 288 L128 288 Z",p.legs),shd("M103 172 L116 172 L112 288 L100 288 Z"),shd("M124 172 L137 172 L140 288 L128 288 Z"));
 rig.append(pth("M84 218 L113 224 M82 254 L112 248 M127 224 L156 218 M128 248 L158 254","none","#101118",1.7));
 rig.append(pth("M78 286 L114 286 L116 310 L68 310 L73 295 Z",p.footwear),pth("M126 286 L162 286 L172 310 L124 310 Z",p.footwear),pth("M69 303 L116 303 M124 303 L171 303","none","#f8fafc",2.8));
 rig.append(pth("M80 86 Q120 76 160 86 L165 174 L75 174 Z",p.torso),shd("M136 86 L160 86 L165 174 L138 174 Z"),hi("M86 92 L102 88 L96 168 L82 168 Z",".18"));
 rig.append(pth("M120 106 L133 122 L120 140 L107 122 Z","#00f5d4","#ff1e8a",1.8));
 rig.append(pth("M80 88 L60 122 L66 176 L80 176 L84 124",p.skin),pth("M160 88 L180 122 L174 176 L160 176 L156 124",p.skin));
 rig.append(pth("M80 88 L63 118 L80 128 L86 98",p.torso),pth("M160 88 L177 118 L160 128 L154 98",p.torso));
 rig.append(pth("M109 72 L120 89 L131 72",p.skin),pth("M92 34 Q120 18 148 34 L147 64 Q138 83 121 86 Q103 83 93 64 Z",p.skin),shd("M133 34 L148 34 L147 64 Q138 83 121 86 Q131 72 133 60 Z",".18"));
 const eyes=el("g",{id:"vt-eyes"});
 eyes.append(pth("M99 52 Q108 45 116 52 Q108 58 99 52 Z","#ffffff","#101118",2),pth("M125 52 Q133 45 142 52 Q133 58 125 52 Z","#ffffff","#101118",2));
 eyes.append(el("circle",{cx:108,cy:52,r:3.4,fill:p.eyes}),el("circle",{cx:133,cy:52,r:3.4,fill:p.eyes}),el("circle",{cx:106.8,cy:50.5,r:1.3,fill:"#ffffff"}),el("circle",{cx:131.8,cy:50.5,r:1.3,fill:"#ffffff"}));
 rig.append(eyes,pth("M98 44 Q108 41 116 46 M143 44 Q133 41 125 46","none","#101118",2.4));
 const mOpen=vtTalk>0.2?Math.min(7,vtTalk*10):(vtExpr==="hype"?5:0);
 rig.append(mOpen>0?el("ellipse",{cx:121,cy:70,rx:5.8,ry:mOpen,fill:"#be123c",stroke:"#101118","stroke-width":1.8}):pth(vtExpr==="smirk"?"M113 70 Q123 73 130 65":"M114 69 Q121 73 128 69","none","#101118",2.1));
 if(c.head==="visor")rig.append(pth("M91 45 L149 45 L145 58 L95 58 Z","#00f5d4"),hi("M96 48 L142 48 L140 52 L98 52 Z",".5"));
 if(c.hair==="spiky"||c.hair==="mohawk")rig.append(pth("M88 46 L78 18 L100 30 L112 8 L125 28 L142 10 L152 46 L134 33 L121 44 L106 33 Z",p.hair),hi("M98 28 L111 12 L118 28 Z M130 28 L141 14 L145 30 Z",".28"));
 else rig.append(pth("M88 50 Q92 16 120 16 Q148 16 152 50 L136 35 L121 46 L106 35 Z",p.hair),hi("M98 26 Q120 19 142 26 Q130 23 120 25 Q110 23 98 26 Z",".28"));
 Object.entries(c.customLayers||new Object()).forEach(entry=>{const slot=entry.at(0),item=entry.at(1),b=Reflect.get(SLOT_BOX,slot);const uri=typeof item==="string"?item:item?.uri;if(!b||!uri)return;const ox=item?.x||0,oy=item?.y||0,sc=(item?.scale||100)/100,w=b.at(2)*sc,h=b.at(3)*sc;rig.append(el("image",{href:uri,x:b.at(0)+(b.at(2)-w)/2+ox,y:b.at(1)+(b.at(3)-h)/2+oy,width:w,height:h,preserveAspectRatio:"xMidYMid meet"}))});
 if(!document.getElementById("vt-bar")){const bar=document.createElement("div");bar.id="vt-bar";bar.style.cssText="display:flex;gap:4px;flex-wrap:wrap;margin-top:6px;";new Array("idle","smirk","hype","mic","obs").forEach(m=>{const b=document.createElement("button");b.textContent=m==="mic"?"Live Mic":m==="obs"?"OBS BG":"Expr: "+m;b.style.cssText="padding:4px 7px;font-size:11px;";b.onclick=()=>{if(m==="mic"){micOn=!micOn;b.textContent=micOn?"Mic ON":"Live Mic";if(micOn)navigator.mediaDevices?.getUserMedia({audio:true}).then(s=>{const ac=new AudioContext(),an=ac.createAnalyser();ac.createMediaStreamSource(s).connect(an);const d=new Uint8Array(an.frequencyBinCount);setInterval(()=>{if(!micOn){vtTalk=0;return;}an.getByteFrequencyData(d);vtTalk=d.reduce((a,v)=>a+v,0)/(d.length*90);renderCharacter(svg,c);},90);});}else if(m==="obs"){chroma=chroma==="dark"?"green":chroma==="green"?"clear":"dark";renderCharacter(svg,c);}else{vtExpr=m;renderCharacter(svg,c);}};bar.append(b);});svg.parentElement?.insertAdjacentElement("afterend",bar);}
}
