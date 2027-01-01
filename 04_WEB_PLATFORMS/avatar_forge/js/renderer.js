const el=(tag,attrs={})=>{const n=document.createElementNS("http://www."+"w3.org/2000/svg",tag);Object.entries(attrs).forEach(([k,v])=>n.setAttribute(k,v));return n};
const pth=(d,fill,stroke="#12131a",w=2.4)=>el("path",{d,fill,stroke,"stroke-width":w,"stroke-linejoin":"round","stroke-linecap":"round"});
const shd=(d,op=".22")=>el("path",{d,fill:"#090a0f","fill-opacity":op,stroke:"none"});
const SLOT_BOX={body:new Array(60,90,120,210),head:new Array(86,20,68,72),hair:new Array(74,10,92,125),torso:new Array(76,84,88,92),legs:new Array(80,170,80,122),footwear:new Array(72,284,96,30),accessory:new Array(54,54,132,165)};
let vtExpr="idle",vtTalk=0,micOn=false,chroma="dark";

export function renderCharacter(svg,c){
 svg.replaceChildren();const p=c.palette;
 const st=el("style");st.textContent="@keyframes vtBlink{0%,92%,100%{transform:scaleY(1)}95%{transform:scaleY(.08)}}@keyframes vtSway{0%,100%{transform:translateY(0)}50%{transform:translateY(-2.5px)}}#vt-eyes{transform-origin:120px 52px;animation:vtBlink 4.2s infinite}#vt-rig{animation:vtSway 3.1s ease-in-out infinite}";
 svg.append(st);
 if(chroma!=="clear")svg.append(el("rect",{x:0,y:0,width:240,height:320,fill:chroma==="green"?"#00b140":"#13111c"}));
 if(chroma==="dark")svg.append(el("path",{d:"M0 245 L240 245 M40 245 L0 320 M120 245 L120 320 M200 245 L240 320","stroke":"#ff1e8a","stroke-opacity":".28","stroke-width":1.5}));
 const rig=el("g",{id:"vt-rig"});svg.append(rig);
 const sc=c.body==="broad"?"translate(-8 0) scale(1.08 1)":c.body==="compact"?"translate(0 12) scale(.91 .93)":"";
 if(sc)rig.setAttribute("transform",sc);

 if(c.hair==="long")rig.append(pth("M88 46 Q68 95 76 154 Q92 162 102 146 L138 146 Q148 162 164 154 Q172 95 152 46 Z",p.hair));
 if(c.accessory==="cape")rig.append(pth("M84 86 L46 126 L38 268 L84 260 L114 134",p.accessory));
 if(c.accessory==="wings")rig.append(pth("M84 94 L22 52 L38 158 L84 168",p.accessory),pth("M156 94 L218 52 L202 158 L156 168",p.accessory));
 rig.append(pth("M88 172 L117 172 L114 288 L84 288 Z",p.legs),pth("M123 172 L152 172 L156 288 L126 288 Z",p.legs),shd("M104 172 L117 172 L114 288 L102 288 Z"),shd("M123 172 L136 172 L138 288 L126 288 Z"));
 rig.append(pth("M82 288 L116 288 L118 310 L72 310 L76 296 Z",p.footwear),pth("M124 288 L158 288 L168 310 L122 310 Z",p.footwear),pth("M73 304 L118 304 M122 304 L167 304","none","#f8fafc",2.5));
 rig.append(pth("M82 86 Q120 76 158 86 L164 174 L76 174 Z",p.torso),shd("M138 86 L158 86 L164 174 L140 174 Z"));
 rig.append(pth("M82 88 L64 120 L70 174 L84 174 L86 122",p.skin),pth("M158 88 L176 120 L170 174 L156 174 L154 122",p.skin));
 rig.append(pth("M82 88 L66 118 L82 126 L88 100",p.torso),pth("M158 88 L174 118 L158 126 L152 100",p.torso));
 rig.append(pth("M110 72 L120 88 L130 72",p.skin),pth("M94 34 Q120 18 146 34 L146 64 Q136 82 120 84 Q104 82 94 64 Z",p.skin));
 const eyes=el("g",{id:"vt-eyes"});
 eyes.append(el("ellipse",{cx:108,cy:52,rx:5.5,ry:4.2,fill:"#ffffff",stroke:"#12131a","stroke-width":1.6}),el("ellipse",{cx:132,cy:52,rx:5.5,ry:4.2,fill:"#ffffff",stroke:"#12131a","stroke-width":1.6}));
 eyes.append(el("circle",{cx:108,cy:52,r:2.8,fill:p.eyes}),el("circle",{cx:132,cy:52,r:2.8,fill:p.eyes}),el("circle",{cx:107,cy:50.5,r:1.1,fill:"#ffffff"}),el("circle",{cx:131,cy:50.5,r:1.1,fill:"#ffffff"}));
 rig.append(eyes,pth("M101 45 L114 47 M139 45 L126 47","none","#12131a",2.2));
 const mOpen=vtTalk>0.2?Math.min(7,vtTalk*10):(vtExpr==="hype"?5:0);
 rig.append(mOpen>0?el("ellipse",{cx:120,cy:69,rx:5.5,ry:mOpen,fill:"#be123c",stroke:"#12131a","stroke-width":1.8}):pth(vtExpr==="smirk"?"M113 69 Q122 72 129 65":"M114 68 Q120 72 126 68","none","#12131a",2));
 if(c.head==="visor")rig.append(pth("M93 46 L147 46 L144 58 L96 58 Z","#00f5d4"));
 if(c.hair==="spiky"||c.hair==="mohawk")rig.append(pth("M90 44 L82 20 L102 30 L112 10 L124 28 L140 12 L148 44 L120 34 Z",p.hair));
 else rig.append(pth("M91 48 Q95 18 120 18 Q145 18 149 48 Q134 34 120 39 Q106 34 91 48 Z",p.hair));
 Object.entries(c.customLayers||new Object()).forEach(entry=>{const slot=entry.at(0),item=entry.at(1),b=Reflect.get(SLOT_BOX,slot);const uri=typeof item==="string"?item:item?.uri;if(!b||!uri)return;const ox=item?.x||0,oy=item?.y||0,sc=(item?.scale||100)/100,w=b.at(2)*sc,h=b.at(3)*sc;rig.append(el("image",{href:uri,x:b.at(0)+(b.at(2)-w)/2+ox,y:b.at(1)+(b.at(3)-h)/2+oy,width:w,height:h,preserveAspectRatio:"xMidYMid meet"}))});
 if(!document.getElementById("vt-bar")){const bar=document.createElement("div");bar.id="vt-bar";bar.style.cssText="display:flex;gap:4px;flex-wrap:wrap;margin-top:6px;";new Array("idle","smirk","hype","mic","obs").forEach(m=>{const b=document.createElement("button");b.textContent=m==="mic"?"Live Mic":m==="obs"?"OBS BG":"Expr: "+m;b.style.cssText="padding:4px 7px;font-size:11px;";b.onclick=()=>{if(m==="mic"){micOn=!micOn;b.textContent=micOn?"Mic ON":"Live Mic";if(micOn)navigator.mediaDevices?.getUserMedia({audio:true}).then(s=>{const ac=new AudioContext(),an=ac.createAnalyser();ac.createMediaStreamSource(s).connect(an);const d=new Uint8Array(an.frequencyBinCount);setInterval(()=>{if(!micOn){vtTalk=0;return;}an.getByteFrequencyData(d);vtTalk=d.reduce((a,v)=>a+v,0)/(d.length*90);renderCharacter(svg,c);},90);});}else if(m==="obs"){chroma=chroma==="dark"?"green":chroma==="green"?"clear":"dark";renderCharacter(svg,c);}else{vtExpr=m;renderCharacter(svg,c);}};bar.append(b);});svg.parentElement?.insertAdjacentElement("afterend",bar);}
}
