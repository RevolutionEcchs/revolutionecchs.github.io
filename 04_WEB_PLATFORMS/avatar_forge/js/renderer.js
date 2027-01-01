const el=(tag,attrs={})=>{const n=document.createElementNS("http://www."+"w3.org/2000/svg",tag);Object.entries(attrs).forEach(([k,v])=>n.setAttribute(k,v));return n};
const path=(d,fill,stroke="#171923",w=3)=>el("path",{d,fill,stroke,"stroke-width":w,"stroke-linejoin":"round","stroke-linecap":"round"});
const SLOT_BOX={body:[62,108,116,195],head:[86,34,68,88],hair:[80,18,80,115],torso:[88,126,64,64],legs:[76,208,88,92],footwear:[66,282,110,32],accessory:[56,75,128,150]};
export function renderCharacter(svg,c){
 svg.replaceChildren();const g=el("g");svg.append(g);
 const scale=c.body==="broad"?"translate(-8 0) scale(1.13 1)":c.body==="compact"?"translate(0 12) scale(.87 .91)":c.body==="tall"?"translate(0 -8) scale(.95 1.08)":"";
 g.setAttribute("transform",scale);const p=c.palette;
 g.append(el("ellipse",{cx:120,cy:312,rx:62,ry:8,fill:"#000","fill-opacity":".35"}));
 if(c.accessory==="cape")g.append(path("M91 119 L53 141 L47 275 L82 268 L116 158",p.accessory));
 if(c.accessory==="wings"){g.append(path("M89 126 L29 79 L43 177 L87 188",p.accessory),path("M151 126 L211 79 L197 177 L153 188",p.accessory))}
 if(c.accessory==="backpack")g.append(path("M79 128 L161 128 L174 214 L66 214 Z",p.accessory));
 if(c.torso==="hoodie")g.append(path("M85 104 Q120 86 155 104 L162 132 L78 132 Z",p.torso));
 if(c.hair==="long")g.append(path("M82 64 Q72 135 84 188 L156 188 Q168 135 158 64 Z",p.hair));
 const legL=c.legs==="shorts"?"M91 209 L116 209 L114 252 L85 252 Z":c.legs==="leggings"?"M93 209 L115 209 L110 294 L86 294 Z":"M91 209 L116 209 L113 292 L80 292 Z";
 const legR=c.legs==="shorts"?"M124 209 L150 209 L155 252 L126 252 Z":c.legs==="leggings"?"M125 209 L147 209 L154 294 L130 294 Z":"M124 209 L150 209 L160 292 L127 292 Z";
 if(c.legs==="shorts"||c.legs==="leggings")g.append(path("M86 250 L113 250 L110 292 L83 292 Z",p.skin),path("M127 250 L154 250 L157 292 L130 292 Z",p.skin));
 g.append(path(legL,p.legs),path(legR,p.legs));
 if(c.legs==="jeans")g.append(path("M102 212 L100 288 M138 212 L141 288 M86 226 L112 226 M128 226 L152 226","none","#171923",2));
 if(c.legs==="cargo")g.append(path("M82 242 L95 242 L94 264 L81 264 Z M145 242 L158 242 L159 264 L146 264 Z",p.legs,"#171923",2));
 if(c.legs==="armor")g.append(path("M87 236 L114 236 L112 262 L85 262 Z M126 236 L153 236 L155 262 L128 262 Z","#9aa5b6"));
 if(c.footwear==="sneakers")g.append(path("M79 294 L111 294 L112 309 L67 309 L69 300 Z",p.footwear),path("M129 294 L161 294 L173 309 L128 309 Z",p.footwear),path("M68 305 L111 305 M129 305 L172 305","none","#f4f4f4",3));
 else if(c.footwear==="tech-boots")g.append(path("M78 272 L114 272 L113 310 L65 310 L68 298 Z",p.footwear),path("M126 272 L162 272 L175 310 L127 310 Z",p.footwear),path("M82 281 L110 281 M130 281 L158 281","none","#78e4ed",3));
 else g.append(path("M79 280 L113 280 L112 310 L67 310 L69 299 Z",p.footwear),path("M127 280 L161 280 L173 310 L128 310 Z",p.footwear));
 const torso=c.torso==="long-coat"?"M83 117 Q120 101 157 117 L178 258 L120 238 L62 258 L71 208 Z":"M83 117 Q120 101 157 117 L169 208 Q120 225 71 208 Z";
 g.append(path(torso,p.torso));
 if(c.torso==="tee"){g.append(path("M84 124 L65 135 L58 164 L75 168 L96 151",p.torso),path("M156 124 L175 135 L182 164 L165 168 L144 151",p.torso),path("M60 163 L48 205 L64 212 L74 167",p.skin),path("M180 163 L192 205 L176 212 L166 167",p.skin))}
 else{g.append(path("M84 124 L65 135 L48 205 L64 212 L96 151",p.torso),path("M156 124 L175 135 L192 205 L176 212 L144 151",p.torso))}
 g.append(path("M48 195 L65 202 L59 228 L43 224 Z",p.skin),path("M176 202 L192 195 L198 224 L182 228 Z",p.skin));
 if(c.torso==="armor")g.append(path("M88 127 L120 139 L152 127 L144 178 L120 194 L96 178 Z","#9aa5b6"));
 if(c.torso==="rebel-jacket")g.append(path("M120 124 L120 214 M102 122 L117 148 L105 154 M138 122 L123 148 L135 154","none","#171923",3));
 if(c.torso==="hoodie")g.append(path("M94 182 L146 182 L150 207 L90 207 Z",p.torso,"#171923",2),path("M113 130 L113 158 M127 130 L127 158","none","#f4f4f4",2));
 g.append(path("M104 114 L120 131 L136 114",p.skin),path("M92 50 Q120 25 148 50 L150 95 Q142 119 120 122 Q98 119 90 95 Z",p.skin));
 if(c.head==="masked")g.append(path("M91 75 L149 75 L145 99 L95 99 Z",p.accessory));
 if(c.head==="visor")g.append(path("M90 70 L150 70 L147 91 L93 91 Z","#78e4ed"));
 if(c.head==="skull")g.append(path("M94 55 Q120 37 146 55 L142 106 L98 106 Z","#ddd8cb"));
 if(c.hair==="spiky")g.append(path("M91 63 L83 42 L102 50 L108 25 L122 46 L143 25 L143 51 L159 43 L147 72 L96 72 Z",p.hair));
 if(c.hair==="mohawk")g.append(path("M110 53 L107 22 L120 12 L133 53 Z",p.hair));
 if(c.hair==="long")g.append(path("M86 64 Q90 26 120 26 Q150 26 154 64 Q138 52 120 58 Q102 52 86 64 Z",p.hair));
 if(c.hair==="afro")g.append(path("M86 65 Q73 28 105 32 Q120 12 135 32 Q168 26 154 69 Z",p.hair));
 g.append(path("M104 82 Q110 78 114 82 M126 82 Q132 78 137 82","none","#171923",2),path("M113 102 Q120 108 128 102","none","#171923",2));
 if(c.accessory==="halo")g.append(el("ellipse",{cx:120,cy:31,rx:33,ry:8,fill:"none",stroke:p.accessory,"stroke-width":5}));
 if(c.accessory==="antenna")g.append(path("M120 28 L120 8 L135 4","none",p.accessory,4),el("circle",{cx:136,cy:4,r:5,fill:p.accessory}));
 Object.entries(c.customLayers||{}).forEach(([slot,item])=>{const b=SLOT_BOX[slot];const uri=typeof item==="string"?item:item?.uri;if(!b||!uri)return;const ox=item?.x||0,oy=item?.y||0,sc=(item?.scale||100)/100,w=b[2]*sc,h=b[3]*sc;g.append(el("image",{href:uri,x:b[0]+(b[2]-w)/2+ox,y:b[1]+(b[3]-h)/2+oy,width:w,height:h,preserveAspectRatio:"xMidYMid meet"}))});
 if(c.mode==="pixel"){svg.setAttribute("shape-rendering","crispEdges");svg.style.imageRendering="pixelated"}else svg.setAttribute("shape-rendering","geometricPrecision");
}


