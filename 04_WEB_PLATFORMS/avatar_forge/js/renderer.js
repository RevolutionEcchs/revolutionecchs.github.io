const el=(tag,attrs={})=>{const n=document.createElementNS("http://www."+"w3.org/2000/svg",tag);Object.entries(attrs).forEach(([k,v])=>n.setAttribute(k,v));return n};
const SLOT_BOX={body:new Array(56,86,128,216),head:new Array(84,18,72,74),hair:new Array(72,8,96,128),torso:new Array(74,82,92,94),legs:new Array(78,168,84,124),footwear:new Array(70,282,100,32),accessory:new Array(50,50,140,170)};
let vtExpr="idle",vtTalk=0,micOn=false,chroma="dark";

function shift(hex,amt){
 const v=parseInt((hex||"#888888").replace("#",""),16);
 const r=Math.max(0,Math.min(255,((v>>16)&255)+amt)),g=Math.max(0,Math.min(255,((v>>8)&255)+amt)),b=Math.max(0,Math.min(255,(v&255)+amt));
 return "rgb("+r+","+g+","+b+")";
}

function makeGrad(defs,id,base){
 const g=el("linearGradient",{id,x1:"0%",y1:"0%",x2:"100%",y2:"20%"});
 g.append(el("stop",{offset:"0%","stop-color":shift(base,38)}),el("stop",{offset:"52%","stop-color":base}),el("stop",{offset:"100%","stop-color":shift(base,-46)}));
 defs.append(g);return "url(#"+id+")";
}

const pth=(d,fill,w=2.1)=>el("path",{d,fill,stroke:"#181320","stroke-width":w,"stroke-linejoin":"round","stroke-linecap":"round"});

export function renderCharacter(svg,c){
 svg.replaceChildren();const p=c.palette,defs=el("defs"),px=c.mode==="pixel";
 const st=el("style");st.textContent="@keyframes ff9Breathe{0%,100%{transform:translateY(0) scaleY(1)}50%{transform:translateY(-2px) scaleY(1.006)}}@keyframes ff9Blink{0%,93%,100%{transform:scaleY(1)}96%{transform:scaleY(.05)}}#ff9-rig{transform-origin:120px 305px;animation:ff9Breathe 2.8s ease-in-out infinite}#ff9-eyes{transform-origin:120px 54px;animation:ff9Blink 3.9s infinite}";
 defs.append(st);svg.append(defs);
 const gSkin=makeGrad(defs,"gSkin",p.skin),gHair=makeGrad(defs,"gHair",p.hair),gTorso=makeGrad(defs,"gTorso",p.torso),gLegs=makeGrad(defs,"gLegs",p.legs),gBoot=makeGrad(defs,"gBoot",p.footwear),gAcc=makeGrad(defs,"gAcc",p.accessory);
 if(chroma!=="clear")svg.append(el("rect",{x:0,y:0,width:240,height:320,fill:chroma==="green"?"#00b140":"#1a1626"}));
 if(chroma==="dark")svg.append(el("ellipse",{cx:120,cy:296,rx:94,ry:20,fill:"#2b233d"}),el("ellipse",{cx:120,cy:306,rx:56,ry:8,fill:"#09070f","fill-opacity":".55"}));
 const rig=el("g",{id:"ff9-rig"});svg.append(rig);
 const sc=px?"translate(12 36) scale(.9 .86)":c.body==="broad"?"translate(-8 0) scale(1.08 1)":c.body==="compact"?"translate(0 14) scale(.9 .92)":"";
 if(sc)rig.setAttribute("transform",sc);
 if(c.hair==="long")rig.append(pth("M86 46 C64 92 66 154 82 184 C96 190 104 166 108 148 L132 148 C136 166 144 190 158 184 C174 154 176 92 154 46 Z",gHair));
 if(c.accessory==="cape")rig.append(pth("M84 90 C54 128 42 204 44 274 C68 278 86 266 96 250 L114 134 Z",gAcc));
 if(c.accessory==="wings")rig.append(pth("M84 96 C44 62 18 76 26 136 C38 158 64 164 86 162 Z",gAcc),pth("M156 96 C196 62 222 76 214 136 C202 158 176 164 154 162 Z",gAcc));
 rig.append(pth("M86 172 C84 212 80 250 82 286 L112 286 C114 248 116 210 118 172 Z",gLegs),pth("M122 172 C124 210 126 248 128 286 L158 286 C160 250 156 212 154 172 Z",gLegs));
 rig.append(pth("M83 226 Q98 232 113 225 M127 225 Q142 232 157 226","none",1.5),pth("M76 284 C72 296 66 308 74 311 L115 311 C117 302 115 290 112 284 Z",gBoot),pth("M128 284 C125 290 123 302 125 311 L166 311 C174 308 168 296 164 284 Z",gBoot));
 rig.append(pth("M82 88 C96 80 144 80 158 88 C164 118 162 150 158 176 C134 182 106 182 82 176 C78 150 76 118 82 88 Z",gTorso),pth("M81 168 Q120 176 159 168 L158 177 Q120 185 82 177 Z","#2a2136",1.6));
 rig.append(pth("M82 90 C66 112 60 146 66 178 C72 182 79 178 80 172 C78 146 82 122 88 104 Z",gSkin),pth("M158 90 C174 112 180 146 174 178 C168 182 161 178 160 172 C162 146 158 122 152 104 Z",gSkin));
 rig.append(pth("M82 90 C68 106 64 122 68 134 L82 136 L88 104 Z",gTorso),pth("M158 90 C172 106 176 122 172 134 L158 136 L152 104 Z",gTorso));
 rig.append(pth("M110 74 L110 88 Q120 94 130 88 L130 74 Z",gSkin),pth("M92 36 C92 18 148 18 148 36 C149 58 142 78 120 82 C98 78 91 58 92 36 Z",gSkin));
 const eyes=el("g",{id:"ff9-eyes"});
 eyes.append(pth("M98 53 C103 46 113 46 117 53 C113 59 103 59 98 53 Z","#ffffff",1.7),pth("M123 53 C127 46 137 46 142 53 C137 59 127 59 123 53 Z","#ffffff",1.7));
 eyes.append(el("ellipse",{cx:108,cy:53,rx:3.6,ry:4.4,fill:p.eyes}),el("ellipse",{cx:132,cy:53,rx:3.6,ry:4.4,fill:p.eyes}),el("circle",{cx:106.6,cy:51.2,r:1.4,fill:"#ffffff"}),el("circle",{cx:130.6,cy:51.2,r:1.4,fill:"#ffffff"}));
 rig.append(eyes,pth("M97 44 Q108 40 117 45 M143 44 Q132 40 123 45","none",2));
 const mOpen=vtTalk>0.2?Math.min(6.5,vtTalk*10):(vtExpr==="hype"?4.5:0);
 rig.append(mOpen>0?el("ellipse",{cx:120,cy:69,rx:5.2,ry:mOpen,fill:"#be123c",stroke:"#181320","stroke-width":1.6}):pth(vtExpr==="smirk"?"M113 69 Q122 72 129 65":"M114 68 Q120 72 126 68","none",1.8));
 if(c.head==="visor")rig.append(pth("M91 45 C110 42 130 42 149 45 L146 58 C130 56 110 56 94 58 Z","#00f5d4",1.8));
 if(c.hair==="spiky"||c.hair==="mohawk")rig.append(pth("M88 48 C82 32 84 18 98 26 C104 10 114 8 120 22 C128 8 138 10 144 26 C156 18 158 32 152 48 C142 36 130 34 120 42 C110 34 98 36 88 48 Z",gHair));
 else rig.append(pth("M88 50 C88 16 152 16 152 50 C140 36 130 34 120 40 C110 34 100 36 88 50 Z",gHair));
 Object.entries(c.customLayers||new Object()).forEach(entry=>{const slot=entry.at(0),item=entry.at(1),b=Reflect.get(SLOT_BOX,slot);const uri=typeof item==="string"?item:item?.uri;if(!b||!uri)return;const ox=item?.x||0,oy=item?.y||0,sc=(item?.scale||100)/100,w=b.at(2)*sc,h=b.at(3)*sc;rig.append(el("image",{href:uri,x:b.at(0)+(b.at(2)-w)/2+ox,y:b.at(1)+(b.at(3)-h)/2+oy,width:w,height:h,preserveAspectRatio:"xMidYMid meet"}))});
 if(!document.getElementById("vt-bar")){const bar=document.createElement("div");bar.id="vt-bar";bar.style.cssText="display:flex;gap:4px;flex-wrap:wrap;margin-top:6px;";new Array("idle","smirk","hype","mic","obs").forEach(m=>{const b=document.createElement("button");b.textContent=m==="mic"?"Live Mic":m==="obs"?"OBS BG":"Expr: "+m;b.style.cssText="padding:4px 7px;font-size:11px;";b.onclick=()=>{if(m==="mic"){micOn=!micOn;b.textContent=micOn?"Mic ON":"Live Mic";if(micOn)navigator.mediaDevices?.getUserMedia({audio:true}).then(s=>{const ac=new AudioContext(),an=ac.createAnalyser();ac.createMediaStreamSource(s).connect(an);const d=new Uint8Array(an.frequencyBinCount);setInterval(()=>{if(!micOn){vtTalk=0;return;}an.getByteFrequencyData(d);vtTalk=d.reduce((a,v)=>a+v,0)/(d.length*90);renderCharacter(svg,c);},90);});}else if(m==="obs"){chroma=chroma==="dark"?"green":chroma==="green"?"clear":"dark";renderCharacter(svg,c);}else{vtExpr=m;renderCharacter(svg,c);}};bar.append(b);});svg.parentElement?.insertAdjacentElement("afterend",bar);}
}
