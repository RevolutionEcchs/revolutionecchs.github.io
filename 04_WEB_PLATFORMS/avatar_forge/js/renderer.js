const el=(tag,attrs={})=>{const n=document.createElementNS("http://www."+"w3.org/2000/svg",tag);Object.entries(attrs).forEach(([k,v])=>n.setAttribute(k,v));return n};
const path=(d,fill,stroke="#11131a",w=3.2)=>el("path",{d,fill,stroke,"stroke-width":w,"stroke-linejoin":"round","stroke-linecap":"round"});
const shade=(d,op=".22")=>el("path",{d,fill:"#090a0f","fill-opacity":op,stroke:"none"});
const shine=(d,op=".34")=>el("path",{d,fill:"#ffffff","fill-opacity":op,stroke:"none"});
const SLOT_BOX={body:new Array(62,108,116,195),head:new Array(82,28,76,92),hair:new Array(72,10,96,120),torso:new Array(82,122,76,72),legs:new Array(70,198,100,98),footwear:new Array(56,276,128,40),accessory:new Array(50,70,140,155)};

export function renderCharacter(svg,c){
 svg.replaceChildren();const g=el("g");svg.append(g);
 const scale=c.body==="broad"?"translate(-10 0) scale(1.14 1)":c.body==="compact"?"translate(0 14) scale(.86 .9)":"";
 g.setAttribute("transform",scale);const p=c.palette;
 g.append(el("ellipse",{cx:120,cy:311,rx:72,ry:9,fill:"#000","fill-opacity":".38"}));
 if(c.accessory==="cape")g.append(path("M86 118 L36 148 L26 276 L76 266 L112 162",p.accessory),shade("M86 118 L54 152 L46 271 L76 266 L112 162",".28"));
 if(c.accessory==="wings")g.append(path("M86 124 L18 68 L34 176 L84 186",p.accessory),path("M154 124 L222 68 L206 176 L156 186",p.accessory));
 if(c.accessory==="backpack")g.append(path("M74 126 L166 126 L180 214 L60 214 Z",p.accessory));
 if(c.torso==="hoodie")g.append(path("M78 100 Q120 78 162 100 L170 134 L70 134 Z",p.torso));
 if(c.hair==="long")g.append(path("M76 58 Q60 136 74 196 L166 196 Q180 136 164 58 Z",p.hair),shade("M76 58 Q68 136 82 196 L102 196 Q92 136 96 58 Z"));

 const legL=c.legs==="shorts"?"M86 198 L117 198 L113 248 L76 248 Z":c.legs==="leggings"?"M90 198 L116 198 L108 286 L80 286 Z":"M86 198 L117 198 L112 284 L68 284 Z";
 const legR=c.legs==="shorts"?"M123 198 L154 198 L164 248 L127 248 Z":c.legs==="leggings"?"M124 198 L150 198 L160 286 L132 286 Z":"M123 198 L154 198 L172 284 L128 284 Z";
 if(c.legs==="shorts"||c.legs==="leggings")g.append(path("M80 246 L112 246 L108 286 L78 286 Z",p.skin),path("M128 246 L160 246 L162 286 L132 286 Z",p.skin));
 g.append(path(legL,p.legs),path(legR,p.legs),shade("M102 198 L117 198 L112 284 L96 284 Z"),shade("M123 198 L138 198 L144 284 L128 284 Z"));
 if(c.legs==="cargo")g.append(path("M73 232 L92 232 L89 260 L70 260 Z M148 232 L167 232 L170 260 L151 260 Z",p.legs,"#11131a",2.5));
 g.append(path("M66 280 L112 280 L114 309 L54 309 L58 293 Z",p.footwear),path("M128 280 L174 280 L186 309 L126 309 Z",p.footwear));
 g.append(path("M55 301 L114 301 L114 309 L54 309 Z M126 301 L185 301 L186 309 L126 309 Z","#f8fafc","#11131a",2.5),path("M74 288 L104 288 M136 288 L166 288","none","#ffe066",3));
 const torso=c.torso==="long-coat"?"M78 114 Q120 96 162 114 L186 254 L120 232 L54 254 L66 202 Z":"M78 114 Q120 96 162 114 L172 204 Q120 220 68 204 Z";
 g.append(path(torso,p.torso),shade("M132 112 L162 114 L172 204 L138 212 Z"),shine("M84 120 L102 116 L94 198 L76 196 Z",".22"));
 g.append(path("M78 122 L54 138 L42 198 L62 205 L90 150",p.torso),path("M162 122 L186 138 L198 198 L178 205 L150 150",p.torso));
 g.append(path("M42 190 L62 197 L56 226 L36 220 Z",p.skin),path("M178 197 L198 190 L204 220 L184 226 Z",p.skin));
 g.append(path("M100 110 L120 132 L140 110",p.skin),path("M86 48 Q120 22 154 48 L156 88 Q144 116 120 122 Q96 116 84 88 Z",p.skin),shade("M134 48 L154 48 L156 88 Q144 116 120 122 Q132 104 134 84 Z",".18"));
 if(c.head==="masked")g.append(path("M86 74 L154 74 L148 102 L92 102 Z",p.accessory));
 if(c.head==="visor")g.append(path("M84 66 L156 66 L152 90 L88 90 Z","#00f5d4"),shine("M90 70 L146 70 L142 76 L92 76 Z",".55"));
 if(c.hair==="spiky"||c.hair==="mohawk")g.append(path("M82 64 L66 32 L96 46 L104 12 L122 42 L148 10 L148 46 L176 30 L158 68 L138 54 L120 66 L102 54 Z",p.hair),shine("M98 44 L106 18 L118 42 Z M136 42 L146 16 L146 44 Z",".32"));
 else if(c.hair==="afro")g.append(path("M80 64 Q64 22 102 26 Q120 6 138 26 Q176 20 160 66 Z",p.hair));
 else g.append(path("M80 64 Q86 20 120 20 Q154 20 160 64 L142 50 L120 62 L98 50 Z",p.hair));
 g.append(path("M94 74 L112 78 L110 90 L94 88 Z M146 74 L128 78 L130 90 L146 88 Z","#ffffff","#11131a",2.2));
 g.append(el("ellipse",{cx:104,cy:82,rx:4.5,ry:5.5,fill:p.eyes}),el("ellipse",{cx:136,cy:82,rx:4.5,ry:5.5,fill:p.eyes}));
 g.append(el("circle",{cx:102.5,cy:80,r:2,fill:"#ffffff"}),el("circle",{cx:134.5,cy:80,r:2,fill:"#ffffff"}));
 g.append(path("M92 70 L114 75 M148 70 L126 75","none","#11131a",3),path("M111 102 Q121 109 131 99","none","#11131a",2.6));
 if(c.accessory==="halo")g.append(el("ellipse",{cx:120,cy:22,rx:36,ry:8,fill:"none",stroke:p.accessory,"stroke-width":5}));
 if(c.accessory==="antenna")g.append(path("M120 22 L120 4 L138 2","none",p.accessory,4),el("circle",{cx:139,cy:2,r:5,fill:p.accessory}));
 Object.entries(c.customLayers||new Object()).forEach(entry=>{const slot=entry.at(0),item=entry.at(1),b=Reflect.get(SLOT_BOX,slot);const uri=typeof item==="string"?item:item?.uri;if(!b||!uri)return;const ox=item?.x||0,oy=item?.y||0,sc=(item?.scale||100)/100,w=b.at(2)*sc,h=b.at(3)*sc;g.append(el("image",{href:uri,x:b.at(0)+(b.at(2)-w)/2+ox,y:b.at(1)+(b.at(3)-h)/2+oy,width:w,height:h,preserveAspectRatio:"xMidYMid meet"}))});
 if(c.mode==="pixel"){svg.setAttribute("shape-rendering","crispEdges");svg.style.imageRendering="pixelated"}else svg.setAttribute("shape-rendering","geometricPrecision");
}
