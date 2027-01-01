const el=(tag,attrs={})=>{const n=document.createElementNS("http://www."+"w3.org/2000/svg",tag);Object.entries(attrs).forEach(([k,v])=>n.setAttribute(k,v));return n};
const path=(d,fill,stroke="#14161f",w=2.2)=>el("path",{d,fill,stroke,"stroke-width":w,"stroke-linejoin":"round","stroke-linecap":"round"});
const shade=(d,op=".22")=>el("path",{d,fill:"#090a10","fill-opacity":op,stroke:"none"});
const shine=(d,op=".32")=>el("path",{d,fill:"#ffffff","fill-opacity":op,stroke:"none"});
const SLOT_BOX={body:new Array(62,108,116,195),head:new Array(92,24,56,64),hair:new Array(80,14,80,120),torso:new Array(82,86,76,84),legs:new Array(84,166,72,126),footwear:new Array(76,286,88,26),accessory:new Array(60,60,120,160)};

export function renderCharacter(svg,c){
 svg.replaceChildren();const p=c.palette;
 const defs=el("defs");
 const bgGrad=el("linearGradient",{id:"epBg",x1:"0",y1:"0",x2:"0",y2:"1"});
 bgGrad.append(el("stop",{offset:"0%","stop-color":"#1e1633"}),el("stop",{offset:"62%","stop-color":"#3b2647"}),el("stop",{offset:"100%","stop-color":"#1c1926"}));
 defs.append(bgGrad);svg.append(defs);
 svg.append(el("rect",{x:0,y:0,width:240,height:320,fill:"url(#epBg)"}));
 svg.append(el("rect",{x:10,y:16,width:62,height:26,rx:3,fill:"#11131d",stroke:"#f59e0b","stroke-width":1.6}),el("text",{x:41,y:33,"text-anchor":"middle",fill:"#fbbf24","font-size":9,"font-family":"monospace","font-weight":"bold"},"ECHO PARK"));
 svg.append(el("rect",{x:164,y:24,width:68,height:24,rx:3,fill:"#11131d",stroke:"#ec4899","stroke-width":1.6}),el("text",{x:198,y:39,"text-anchor":"middle",fill:"#f472b6","font-size":8,"font-family":"monospace","font-weight":"bold"},"BRATPOKALIPS"));

 const g=el("g");svg.append(g);
 const scale=c.body==="broad"?"translate(-8 0) scale(1.08 1)":c.body==="compact"?"translate(0 12) scale(.92 .94)":"";
 g.setAttribute("transform",scale);
 g.append(el("ellipse",{cx:120,cy:310,rx:52,ry:6,fill:"#000","fill-opacity":".48"}));
 if(c.hair==="long")g.append(path("M92 44 Q74 88 80 144 Q92 152 100 138 L140 138 Q148 152 160 144 Q166 88 148 44 Z",p.hair),path("M85 68 Q80 105 86 138 M155 68 Q160 105 154 138","none","#ffffff",1.2));
 if(c.accessory==="cape")g.append(path("M88 86 L56 122 L50 264 L86 258 L112 130",p.accessory));
 if(c.accessory==="wings")g.append(path("M88 94 L30 56 L44 156 L86 164",p.accessory),path("M152 94 L210 56 L196 156 L154 164",p.accessory));
 g.append(path("M90 166 L118 166 L115 288 L88 288 Z",p.legs),path("M122 166 L150 166 L152 288 L125 288 Z",p.legs),shade("M105 166 L118 166 L115 288 L104 288 Z"),shade("M122 166 L135 166 L136 288 L125 288 Z"));
 g.append(path("M91 218 L114 222 M90 256 L114 252 M126 222 L149 218 M126 252 L150 256","none","#0f172a",1.5));
 g.append(path("M86 288 L116 288 L117 308 L78 308 L81 296 Z",p.footwear),path("M124 288 L154 288 L162 308 L123 308 Z",p.footwear),path("M79 303 L117 303 M123 303 L161 303","none","#e2e8f0",2.5));
 g.append(path("M86 86 Q120 78 154 86 L158 168 L82 168 Z",p.torso),shade("M136 86 L154 86 L158 168 L138 168 Z"));
 g.append(path("M120 104 L134 122 L120 142 L106 122 Z","#06b6d4","#ec4899",1.8));
 g.append(path("M86 88 L70 116 L76 168 L88 168 L90 118",p.skin),path("M154 88 L170 116 L164 168 L152 168 L150 118",p.skin));
 g.append(path("M86 88 L72 114 L86 122 L92 98",p.torso),path("M154 88 L168 114 L154 122 L148 98",p.torso));
 g.append(path("M111 72 L120 86 L129 72",p.skin),path("M98 36 Q120 22 142 36 L142 62 Q134 78 120 80 Q106 78 98 62 Z",p.skin));
 if(c.head==="masked")g.append(path("M98 54 L142 54 L138 74 L102 74 Z",p.accessory));
 if(c.head==="visor")g.append(path("M98 48 L142 48 L140 58 L100 58 Z","#22d3ee"));
 if(c.hair==="spiky"||c.hair==="mohawk")g.append(path("M96 42 L90 22 L106 30 L114 12 L124 28 L138 14 L144 42 L120 34 Z",p.hair));
 else g.append(path("M95 46 Q98 20 120 20 Q142 20 145 46 Q132 34 120 38 Q108 34 95 46 Z",p.hair));
 g.append(el("ellipse",{cx:110,cy:51,rx:3.2,ry:2.2,fill:"#ffffff"}),el("ellipse",{cx:130,cy:51,rx:3.2,ry:2.2,fill:"#ffffff"}),el("circle",{cx:110,cy:51,r:1.6,fill:p.eyes}),el("circle",{cx:130,cy:51,r:1.6,fill:p.eyes}));
 g.append(path("M104 47 L115 47 M125 47 L136 47 M114 66 Q120 70 126 66","none","#14161f",1.6));
 if(c.mode==="pixel"){svg.setAttribute("shape-rendering","crispEdges");svg.style.imageRendering="pixelated"}else svg.setAttribute("shape-rendering","geometricPrecision");
}
