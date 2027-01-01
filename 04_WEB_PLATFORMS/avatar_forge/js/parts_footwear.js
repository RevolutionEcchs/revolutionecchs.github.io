const el=(tag,attrs={})=>{const n=document.createElementNS("http://www."+"w3.org/2000/svg",tag);Object.entries(attrs).forEach(([k,v])=>n.setAttribute(k,v));return n};
const p=(d,fill,w=1.4,st="#120f1a")=>el("path",{d,fill,stroke:st,"stroke-width":w,"stroke-linejoin":"round","stroke-linecap":"round"});
const sh=(d,op=".32")=>el("path",{d,fill:"#09070e","fill-opacity":op,stroke:"none"});
const hi=(d,op=".38")=>el("path",{d,fill:"#ffffff","fill-opacity":op,stroke:"none"});
const socks=(g,st="#ec397f")=>{g.append(p("M87 268 L109 268 L108 286 L86 286 Z","#f1f5f9"),p("M131 268 L153 268 L155 286 L133 286 Z","#f1f5f9"));if(st)g.append(p("M87 273 L109 273 M131 273 L153 273","none",1.8,st));};

function snkBoot(g,fill,soleCol="#181524",welt="#facc15",h=266){
 g.append(p("M85 "+h+" L109 "+h+" L110 294 L111 306 L101 306 L99 302 L87 302 L84 306 L67 306 C66 297 75 291 84 287 Z",fill));
 g.append(p("M130 "+h+" L154 "+h+" L157 288 C166 292 175 298 174 307 L156 307 L153 303 L141 303 L139 307 L129 307 Z",fill));
 g.append(p("M67 306 L84 306 L86 312 L68 312 Z M99 303 L111 303 L111 312 L100 312 Z M129 307 L140 307 L140 313 L129 313 Z M155 304 L174 304 L173 313 L156 313 Z",soleCol));
 g.append(sh("M97 "+h+" L109 "+h+" L110 303 L98 303 Z"),sh("M143 "+h+" L154 "+h+" L156 303 L144 303 Z"),hi("M71 298 Q79 292 88 292 Q80 296 71 298 Z"),hi("M158 293 Q167 294 171 299 Q165 297 158 293 Z"));
 if(welt)g.append(p("M68 305 L84 305 M100 305 L110 305 M130 306 L140 306 M156 306 L173 306","none",1.4,welt));
}

export function drawFootwear(rig,c,gBoot){
 const g=el("g",{id:"part-footwear"}),t=c.footwear||"boots",custom=c.customLayers?.footwear;
 if(custom){
  const uri=typeof custom==="string"?custom:custom.uri,ox=custom.x||0,oy=custom.y||0,sc=(custom.scale||100)/100,w=54*sc,h=46*sc;
  if(uri){g.append(el("image",{href:uri,x:62+ox,y:268+oy,width:w,height:h,preserveAspectRatio:"xMidYMid meet"}),el("image",{href:uri,x:124-ox,y:268+oy,width:w,height:h,transform:"translate("+(248-2*ox+w)+" 0) scale(-1 1)",preserveAspectRatio:"xMidYMid meet"}));rig.append(g);return;}
 }
 if(t==="sneakers"){socks(g);snkBoot(g,gBoot,"#f8fafc","#120f1a",284);g.append(p("M76 293 L89 296 M73 298 L86 301 M164 294 L151 297 M167 299 L154 302","none",1.6,"#ffffff"));}
 else if(t==="high-tops"){snkBoot(g,gBoot,"#f8fafc","#120f1a",268);g.append(p("M67 299 Q75 294 80 305 L67 305 Z M174 300 Q166 295 161 306 L174 306 Z","#f8fafc"),p("M88 274 L98 277 M87 281 L97 284 M152 275 L142 278 M153 282 L143 285","none",1.5,"#ffffff"));}
 else if(t==="creepers"){socks(g,"#120f1a");snkBoot(g,gBoot,"#161320","#00f5d4",283);g.append(p("M75 292 L89 292 M151 292 L165 292","none",2,"#e2e8f0"));}
 else if(t==="heels"){g.append(p("M86 282 L108 282 L110 313 L105 313 L102 296 Q84 301 66 309 C66 300 76 292 86 282 Z",gBoot),p("M131 282 L153 282 C163 292 173 300 173 309 Q155 301 137 296 L134 313 L129 313 Z",gBoot));}
 else if(t==="ankle-heels"){g.append(p("M85 268 L109 268 L111 313 L105 313 L102 297 Q84 302 66 309 C66 299 76 291 85 284 Z",gBoot),p("M130 268 L154 268 C163 291 173 299 173 309 Q155 302 137 297 L134 313 L128 313 Z",gBoot),p("M84 276 L110 276 M129 276 L155 276","none",2,"#facc15"));}
 else if(t==="mary-janes"){socks(g,"#ec397f");snkBoot(g,gBoot,"#181524",null,284);g.append(p("M83 288 L109 288 M130 288 L156 288","none",2.2,"#f8fafc"));}
 else if(t==="loafers"){socks(g,null);snkBoot(g,gBoot,"#181524",null,284);g.append(p("M81 292 L104 292 M135 292 L158 292","none",2.4,"#f8fafc"));}
 else if(t==="slip-ons"){snkBoot(g,gBoot,"#f8fafc","#120f1a",285);g.append(p("M74 295 L82 295 L82 301 L74 301 Z M157 295 L165 295 L165 301 L157 301 Z","#f8fafc"));}
 else if(t==="geta-sandals"){socks(g,null);g.append(p("M66 298 L112 298 L112 303 L66 303 Z M73 303 L80 303 L80 313 L73 313 Z M98 303 L105 303 L105 313 L98 313 Z","#b45309"),p("M128 299 L174 299 L174 304 L128 304 Z M135 304 L142 304 L142 313 L135 313 Z M160 304 L167 304 L167 313 L160 313 Z","#b45309"),p("M75 298 Q89 287 104 298 M136 299 Q150 288 165 299","none",2.5,gBoot));}
 else if(t==="moon-boots"){snkBoot(g,gBoot,"#181524","#f8fafc",258);g.append(p("M82 272 L110 272 M78 286 L110 286 M129 272 L157 272 M129 286 L161 286","none",1.8,"#f8fafc"));}
 else if(t==="wingtips"){snkBoot(g,gBoot,"#181524",null,284);g.append(p("M67 305 Q75 293 84 305 Z M174 306 Q166 294 157 306 Z","#f8fafc"));}
 else if(t==="roller-skates"){socks(g,"#00f5d4");snkBoot(g,gBoot,"#181524",null,268);new Array(72,88,104,135,151,167).forEach(cx=>g.append(el("circle",{cx,cy:309,r:5,fill:"#ff1e8a",stroke:"#120f1a","stroke-width":1.5}),el("circle",{cx,cy:309,r:1.8,fill:"#f8fafc"})));}
 else if(t==="tech-boots"){snkBoot(g,gBoot,"#181524","#00f5d4",262);g.append(p("M84 271 L110 271 M83 280 L110 280 M129 271 L155 271 M129 280 L156 280","none",2.4,"#00f5d4"),p("M76 294 L94 296 M163 295 L145 297","none",2,"#ff1e8a"));}
 else{snkBoot(g,gBoot,"#181524","#facc15",266);g.append(p("M89 273 L99 276 M88 279 L98 282 M87 285 L97 288 M150 274 L140 277 M151 280 L141 283 M152 286 L142 289","none",1.5,"#f8fafc"));}
 rig.append(g);
}
