const el=(tag,attrs={})=>{const n=document.createElementNS("http://www."+"w3.org/2000/svg",tag);Object.entries(attrs).forEach(([k,v])=>n.setAttribute(k,v));return n};
const SLOT_BOX={body:new Array(48,80,144,225),head:new Array(78,16,84,82),hair:new Array(66,6,108,132),torso:new Array(68,82,104,98),legs:new Array(74,170,92,122),footwear:new Array(66,282,108,32),accessory:new Array(44,46,152,180)};
let vtExpr="idle",vtTalk=0,micOn=false,chroma="dark",lookX=0,lookY=0;

function shift(hex,amt){
 const v=parseInt((hex||"#888888").replace("#",""),16);
 const r=Math.max(0,Math.min(255,((v>>16)&255)+amt)),g=Math.max(0,Math.min(255,((v>>8)&255)+amt)),b=Math.max(0,Math.min(255,(v&255)+amt));
 return "rgb("+r+","+g+","+b+")";
}

function grad(defs,id,base){
 const g=el("radialGradient",{id,cx:"38%",cy:"30%",r:"70%"});
 g.append(el("stop",{offset:"0%","stop-color":shift(base,44)}),el("stop",{offset:"58%","stop-color":base}),el("stop",{offset:"100%","stop-color":shift(base,-52)}));
 defs.append(g);return "url(#"+id+")";
}

const pth=(d,fill,w=1.6,st="#1a1423")=>el("path",{d,fill,stroke:st,"stroke-width":w,"stroke-linejoin":"round","stroke-linecap":"round"});

export function renderCharacter(svg,c){
 svg.replaceChildren();const p=c.palette,defs=el("defs"),isPx=c.mode==="pixel";
 const st=el("style");st.textContent="@keyframes daFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-2px)}}@keyframes daBlink{0%,93%,100%{transform:scaleY(1)}96%{transform:scaleY(.05)}}#da-rig{animation:daFloat 3s ease-in-out infinite}#da-eyes{transform-origin:120px 52px;animation:daBlink 4s infinite}";
 defs.append(st);svg.append(defs);
 const gSk=grad(defs,"gSk",p.skin),gHr=grad(defs,"gHr",p.hair),gTr=grad(defs,"gTr",p.torso),gLg=grad(defs,"gLg",p.legs),gBt=grad(defs,"gBt",p.footwear),gAc=grad(defs,"gAc",p.accessory);
 if(chroma!=="clear")svg.append(el("rect",{x:0,y:0,width:240,height:320,fill:chroma==="green"?"#00b140":"#171322"}));
 if(chroma==="dark")svg.append(el("ellipse",{cx:120,cy:298,rx:96,ry:18,fill:"#29203a"}),el("ellipse",{cx:120,cy:307,rx:54,ry:7,fill:"#08060d","fill-opacity":".6"}));
 const rig=el("g",{id:"da-rig"});svg.append(rig);
 const sc=isPx?"translate(24 58) scale(.8 .8)":c.body==="broad"?"translate(-10 0) scale(1.09 1)":c.body==="compact"?"translate(0 16) scale(.89 .91)":"";
 if(sc)rig.setAttribute("transform",sc);
 if(c.hair==="long")rig.append(pth("M82 44 C58 92 60 158 78 190 C94 196 104 168 108 148 L132 148 C136 168 146 196 162 190 C180 158 182 92 158 44 Z",gHr));
 if(c.accessory==="cape")rig.append(pth("M80 90 C48 130 36 208 38 278 C64 282 86 268 96 250 L114 134 Z",gAc));
 if(c.accessory==="wings")rig.append(pth("M82 96 C38 56 12 72 22 138 C36 162 64 166 86 162 Z",gAc),pth("M158 96 C202 56 228 72 218 138 C204 162 176 166 154 162 Z",gAc));
 if(c.accessory==="backpack")rig.append(pth("M70 96 L170 96 L178 176 L62 176 Z",gAc));
 const legY=c.legs==="shorts"?236:286;
 if(c.legs==="shorts")rig.append(pth("M84 234 L112 234 L110 286 L82 286 Z",gSk),pth("M128 234 L156 234 L158 286 L130 286 Z",gSk));
 rig.append(pth("M84 172 C82 204 80 "+legY+" 82 "+legY+" L112 "+legY+" C114 204 116 172 118 172 Z",gLg),pth("M122 172 C124 204 126 "+legY+" 128 "+legY+" L158 "+legY+" C160 204 158 172 156 172 Z",gLg));
 const bootTop=c.footwear==="tech-boots"?266:284;
 rig.append(pth("M75 "+bootTop+" C71 294 65 308 73 311 L115 311 C117 300 115 288 112 "+bootTop+" Z",gBt),pth("M128 "+bootTop+" C125 288 123 300 125 311 L167 311 C175 308 169 294 165 "+bootTop+" Z",gBt));
 if(c.footwear==="tech-boots")rig.append(pth("M75 276 L113 276 M127 276 L165 276","none",2.2,"#00f5d4"));
 rig.append(pth("M80 88 C96 78 144 78 160 88 C166 118 164 152 159 178 C134 184 106 184 81 178 C76 152 74 118 80 88 Z",gTr));
 if(c.torso==="rebel-jacket"||c.torso==="long-coat")rig.append(pth("M80 88 L104 88 L112 178 L81 178 Z M160 88 L136 88 L128 178 L159 178 Z",gTr),pth("M104 88 L136 88 L128 178 L112 178 Z","#241e33"));
 if(c.torso==="hoodie")rig.append(pth("M86 84 Q120 108 154 84 L146 102 Q120 116 94 102 Z",gTr));
 rig.append(pth("M80 90 C64 114 58 148 64 180 C70 184 78 180 79 172 C77 146 81 122 88 104 Z",gSk),pth("M160 90 C176 114 182 148 176 180 C170 184 162 180 161 172 C163 146 159 122 152 104 Z",gSk));
 rig.append(pth("M80 90 C66 106 62 124 66 136 L81 138 L88 104 Z",gTr),pth("M160 90 C174 106 178 124 174 136 L159 138 L152 104 Z",gTr));
 const hdG=el("g",{transform:"translate("+lookX+" "+lookY+")"});rig.append(hdG);
 hdG.append(pth("M110 74 L110 88 Q120 95 130 88 L130 74 Z",gSk),pth("M90 36 C90 16 150 16 150 36 C151 60 142 80 120 84 C98 80 89 60 90 36 Z",c.head==="skull"?"#e2e8f0":gSk));
 if(c.head==="skull")hdG.append(el("ellipse",{cx:107,cy:53,rx:7,ry:6,fill:"#181320"}),el("ellipse",{cx:133,cy:53,rx:7,ry:6,fill:"#181320"}),pth("M117 62 L120 57 L123 62 Z","#181320"),pth("M108 73 L132 73 M113 70 L113 76 M120 70 L120 76 M127 70 L127 76","none",1.5));
 else{const eyes=el("g",{id:"da-eyes"});eyes.append(pth("M96 53 C102 45 113 45 118 53 C113 60 102 60 96 53 Z","#ffffff",1.5),pth("M122 53 C127 45 138 45 144 53 C138 60 127 60 122 53 Z","#ffffff",1.5),el("ellipse",{cx:108+lookX*.5,cy:53+lookY*.4,rx:4.2,ry:5,fill:p.eyes}),el("ellipse",{cx:132+lookX*.5,cy:53+lookY*.4,rx:4.2,ry:5,fill:p.eyes}),el("circle",{cx:106.4,cy:51,r:1.6,fill:"#ffffff"}),el("circle",{cx:130.4,cy:51,r:1.6,fill:"#ffffff"}));hdG.append(eyes,pth("M95 43 Q107 39 118 44 M145 43 Q133 39 122 44","none",1.9));const mOpen=vtTalk>0.2?Math.min(6.5,vtTalk*10):(vtExpr==="hype"?4.5:0);hdG.append(mOpen>0?el("ellipse",{cx:120,cy:70,rx:5.5,ry:mOpen,fill:"#be123c"}):pth(vtExpr==="smirk"?"M112 70 Q122 73 130 65":"M113 69 Q120 73 127 69","none",1.7));}
 if(c.head==="visor")hdG.append(pth("M89 45 C110 42 130 42 151 45 L148 59 C130 57 110 57 92 59 Z","#00f5d4",1.6));
 if(c.head==="masked")hdG.append(pth("M92 58 L148 58 L142 79 L98 79 Z",gAc));
 if(c.hair==="afro")hdG.append(pth("M76 54 C64 20 96 4 120 8 C144 4 176 20 164 54 C150 38 134 36 120 40 C106 36 90 38 76 54 Z",gHr));
 else if(c.hair==="spiky"||c.hair==="mohawk")hdG.append(pth("M86 48 C78 30 82 14 98 24 C104 8 114 6 120 22 C128 6 138 8 144 24 C158 14 162 30 154 48 C142 35 130 33 120 42 C110 33 98 35 86 48 Z",gHr));
 else hdG.append(pth("M86 50 C86 14 154 14 154 50 C140 35 130 33 120 40 C110 33 100 35 86 50 Z",gHr));
 if(c.accessory==="halo")hdG.append(el("ellipse",{cx:120,cy:12,rx:32,ry:6,fill:"none",stroke:p.accessory,"stroke-width":4}));
 Object.entries(c.customLayers||new Object()).forEach(entry=>{const slot=entry.at(0),item=entry.at(1),b=Reflect.get(SLOT_BOX,slot);const uri=typeof item==="string"?item:item?.uri;if(!b||!uri)return;const ox=item?.x||0,oy=item?.y||0,sc=(item?.scale||100)/100,w=b.at(2)*sc,h=b.at(3)*sc;rig.append(el("image",{href:uri,x:b.at(0)+(b.at(2)-w)/2+ox,y:b.at(1)+(b.at(3)-h)/2+oy,width:w,height:h,preserveAspectRatio:"xMidYMid meet"}))});
 svg.onmousemove=e=>{const r=svg.getBoundingClientRect();lookX=Math.max(-3,Math.min(3,((e.clientX-r.left)/r.width-.5)*7));lookY=Math.max(-2,Math.min(2,((e.clientY-r.top)/r.height-.5)*5));renderCharacter(svg,c);};
 if(!document.getElementById("vt-bar")){const bar=document.createElement("div");bar.id="vt-bar";bar.style.cssText="display:flex;gap:4px;flex-wrap:wrap;margin-top:6px;";new Array("idle","smirk","hype","mic","obs").forEach(m=>{const b=document.createElement("button");b.textContent=m==="mic"?"Live Mic":m==="obs"?"OBS BG":"Expr: "+m;b.style.cssText="padding:4px 7px;font-size:11px;";b.onclick=()=>{if(m==="mic"){micOn=!micOn;b.textContent=micOn?"Mic ON":"Live Mic";if(micOn)navigator.mediaDevices?.getUserMedia({audio:true}).then(s=>{const ac=new AudioContext(),an=ac.createAnalyser();ac.createMediaStreamSource(s).connect(an);const d=new Uint8Array(an.frequencyBinCount);setInterval(()=>{if(!micOn){vtTalk=0;return;}an.getByteFrequencyData(d);vtTalk=d.reduce((a,v)=>a+v,0)/(d.length*90);renderCharacter(svg,c);},90);});}else if(m==="obs"){chroma=chroma==="dark"?"green":chroma==="green"?"clear":"dark";renderCharacter(svg,c);}else{vtExpr=m;renderCharacter(svg,c);}};bar.append(b);});svg.parentElement?.insertAdjacentElement("afterend",bar);}
}
