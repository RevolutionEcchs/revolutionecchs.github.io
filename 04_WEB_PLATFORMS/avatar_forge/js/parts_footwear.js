const el=(tag,attrs={})=>{const n=document.createElementNS("http://www."+"w3.org/2000/svg",tag);Object.entries(attrs).forEach(([k,v])=>n.setAttribute(k,v));return n};
const p=(d,fill,w=2.2,st="#120f1a")=>el("path",{d,fill,stroke:st,"stroke-width":w,"stroke-linejoin":"round","stroke-linecap":"round"});
const ln=(d,w=1.8,st="#ffffff")=>el("path",{d,fill:"none",stroke:st,"stroke-width":w,"stroke-linecap":"round"});
const hi=(d)=>el("path",{d,fill:"#ffffff","fill-opacity":".42",stroke:"none"});
const socks=(g,st="#ec397f")=>{g.append(p("M83 256 L112 256 L111 280 L82 280 Z","#f8fafc",2),p("M128 256 L157 256 L158 280 L129 280 Z","#f8fafc",2));if(st)g.append(ln("M83 263 L112 263 M128 263 L157 263",2.4,st));};

function shoeBase(g,fill,soleCol="#181524",trim="#facc15",topY=258){
 g.append(p("M81 "+topY+" L112 "+topY+" L114 292 L114 303 L100 303 L96 298 L83 298 L79 303 L56 303 C54 290 66 282 79 278 Z",fill));
 g.append(p("M128 "+topY+" L159 "+topY+" L161 278 C174 282 186 290 184 303 L161 303 L157 298 L144 298 L140 303 L126 303 Z",fill));
 g.append(p("M56 303 L80 303 L82 313 L58 313 Z M98 300 L114 300 L114 313 L100 313 Z M126 300 L142 300 L140 313 L126 313 Z M160 303 L184 303 L182 313 L158 313 Z",soleCol,2));
 g.append(hi("M62 293 Q73 284 86 285 Q75 290 62 293 Z"),hi("M154 285 Q167 284 178 293 Q165 290 154 285 Z"));
 if(trim)g.append(ln("M58 303 L80 303 M100 303 L113 303 M127 303 L140 303 M160 303 L182 303",1.8,trim));
}

export function drawFootwear(rig,c,gBoot){
 const g=el("g",{id:"part-footwear"}),t=c.footwear||"boots",custom=c.customLayers?.footwear;
 if(custom){
  const uri=typeof custom==="string"?custom:custom.uri,ox=custom.x||0,oy=custom.y||0,sc=(custom.scale||100)/100,w=62*sc,h=54*sc;
  if(uri){g.append(el("image",{href:uri,x:56+ox,y:258+oy,width:w,height:h,preserveAspectRatio:"xMidYMid meet"}),el("image",{href:uri,x:122-ox,y:258+oy,width:w,height:h,transform:"translate("+(244-2*ox+w)+" 0) scale(-1 1)",preserveAspectRatio:"xMidYMid meet"}));rig.append(g);return;}
 }
 if(t==="sneakers"){socks(g);shoeBase(g,gBoot,"#f8fafc","#120f1a",278);g.append(p("M76 274 L88 274 L86 286 L74 286 Z M152 274 L164 274 L166 286 L154 286 Z","#f8fafc",1.8),ln("M68 288 L83 292 M65 294 L80 298 M172 288 L157 292 M175 294 L160 298",2.1,"#ffffff"));}
 else if(t==="high-tops"){shoeBase(g,gBoot,"#f8fafc","#120f1a",258);g.append(p("M56 296 Q67 289 74 303 L56 303 Z M184 296 Q173 289 166 303 L184 303 Z","#f8fafc",1.8),ln("M84 266 L98 270 M83 274 L97 278 M81 282 L95 286 M156 266 L142 270 M157 274 L143 278 M159 282 L145 286",2,"#ffffff"));}
 else if(t==="creepers"){socks(g,"#120f1a");shoeBase(g,gBoot,"#15111e","#00f5d4",276);g.append(ln("M68 287 L86 287 M154 287 L172 287",2.6,"#e2e8f0"));}
 else if(t==="heels"){g.append(p("M83 276 L111 276 L114 313 L107 313 L103 292 Q80 298 56 308 C56 296 70 286 83 276 Z",gBoot),p("M129 276 L157 276 C170 286 184 296 184 308 Q160 298 137 292 L133 313 L126 313 Z",gBoot));}
 else if(t==="ankle-heels"){g.append(p("M81 258 L111 258 L114 313 L106 313 L103 293 Q80 299 56 308 C56 295 69 285 81 276 Z",gBoot),p("M129 258 L159 258 C171 285 184 295 184 308 Q160 299 137 293 L134 313 L126 313 Z",gBoot),ln("M80 268 L112 268 M128 268 L160 268",2.6,"#facc15"));}
 else if(t==="mary-janes"){socks(g,"#ec397f");shoeBase(g,gBoot,"#181524",null,278);g.append(ln("M78 283 L112 283 M128 283 L162 283",2.8,"#f8fafc"));}
 else if(t==="loafers"){socks(g,null);shoeBase(g,gBoot,"#181524",null,278);g.append(ln("M74 287 L104 287 M136 287 L166 287",3,"#f8fafc"));}
 else if(t==="slip-ons"){shoeBase(g,gBoot,"#f8fafc","#120f1a",279);g.append(p("M68 290 L78 290 L78 298 L68 298 Z M162 290 L172 290 L172 298 L162 298 Z","#f8fafc",1.6));}
 else if(t==="geta-sandals"){socks(g,null);g.append(p("M56 294 L114 294 L114 301 L56 301 Z M66 301 L75 301 L75 313 L66 313 Z M96 301 L105 301 L105 313 L96 313 Z","#b45309",2),p("M126 294 L184 294 L184 301 L126 301 Z M135 301 L144 301 L144 313 L135 313 Z M165 301 L174 301 L174 313 L165 313 Z","#b45309",2),ln("M68 294 Q85 280 103 294 M137 294 Q155 280 172 294",3.2,gBoot));}
 else if(t==="moon-boots"){shoeBase(g,gBoot,"#181524","#f8fafc",248);g.append(ln("M78 264 L113 264 M72 280 L113 280 M127 264 L162 264 M127 280 L168 280",2.2,"#f8fafc"));}
 else if(t==="wingtips"){shoeBase(g,gBoot,"#181524",null,278);g.append(p("M56 303 Q67 287 79 303 Z M184 303 Q173 287 161 303 Z","#f8fafc",1.8));}
 else if(t==="roller-skates"){socks(g,"#00f5d4");shoeBase(g,gBoot,"#181524",null,258);new Array(64,84,104,136,156,176).forEach(cx=>g.append(el("circle",{cx,cy:308,r:6,fill:"#ff1e8a",stroke:"#120f1a","stroke-width":2}),el("circle",{cx,cy:308,r:2.2,fill:"#f8fafc"})));}
 else if(t==="tech-boots"){shoeBase(g,gBoot,"#181524","#00f5d4",252);g.append(ln("M80 262 L113 262 M79 273 L113 273 M127 262 L160 262 M127 273 L161 273",3,"#00f5d4"),ln("M68 290 L91 293 M172 290 L149 293",2.6,"#ff1e8a"));}
 else{shoeBase(g,gBoot,"#181524","#facc15",256);g.append(ln("M85 264 L99 268 M84 272 L98 276 M82 280 L96 284 M155 264 L141 268 M156 272 L142 276 M158 280 L144 284",2,"#f8fafc"));}
 rig.append(g);
}
