const el=(tag,attrs={})=>{const n=document.createElementNS("http://www."+"w3.org/2000/svg",tag);Object.entries(attrs).forEach(([k,v])=>n.setAttribute(k,v));return n};
const p=(d,fill,w=1.6,st="#15111e")=>el("path",{d,fill,stroke:st,"stroke-width":w,"stroke-linejoin":"round","stroke-linecap":"round"});

export function drawFootwear(rig,c,gBoot){
 const g=el("g",{id:"part-footwear"}),type=c.footwear||"boots";
 if(type==="sneakers"){
  g.append(p("M83 272 L111 272 L111 286 L83 286 Z","#f1f5f9"),p("M129 272 L157 272 L157 286 L129 286 Z","#f1f5f9"));
  g.append(p("M83 276 L111 276 M129 276 L157 276","none",1.8,"#ec397f"));
  g.append(p("M79 285 C74 285 62 296 63 305 L115 305 C117 296 114 286 110 285 Q96 290 79 285 Z",gBoot),p("M130 285 C126 286 123 296 125 305 L177 305 C178 296 166 285 161 285 Q144 290 130 285 Z",gBoot));
  g.append(p("M63 304 L115 304 L114 312 L64 312 Z","#f8fafc"),p("M125 304 L177 304 L176 312 L126 312 Z","#f8fafc"));
  g.append(p("M64 311 L114 311 M126 311 L176 311","none",2.2,"#15111e"),p("M77 291 L87 294 M74 296 L85 299 M163 291 L153 294 M166 296 L155 299","none",1.7,"#ffffff"));
 } else if(type==="tech-boots"){
  g.append(p("M79 262 L113 262 L115 296 C116 303 113 307 108 307 L64 307 C61 298 70 288 78 284 Z",gBoot),p("M127 262 L161 262 L162 284 C170 288 179 298 176 307 L132 307 C127 307 124 303 125 296 Z",gBoot));
  g.append(p("M63 306 L114 306 L113 313 L65 313 Z","#181524"),p("M126 306 L177 306 L175 313 L127 313 Z","#181524"));
  g.append(p("M77 271 L114 271 M76 280 L114 280 M126 271 L163 271 M126 280 L164 280","none",2.6,"#00f5d4"),p("M73 293 L94 295 M167 293 L146 295","none",2.2,"#ff1e8a"));
 } else {
  g.append(p("M80 266 L112 266 L115 296 C116 302 113 306 108 306 L65 306 C63 297 71 288 79 285 Z",gBoot),p("M128 266 L160 266 L161 285 C169 288 177 297 175 306 L132 306 C127 306 124 302 125 296 Z",gBoot));
  g.append(p("M64 305 L114 305 L113 313 L66 313 Z","#181524"),p("M126 305 L176 305 L174 313 L127 313 Z","#181524"));
  g.append(p("M66 305 L113 305 M127 305 L174 305","none",1.5,"#facc15"),p("M86 273 L97 276 M85 279 L96 282 M84 285 L95 288 M154 273 L143 276 M155 279 L144 282 M156 285 L145 288","none",1.6,"#f8fafc"));
 }
 rig.append(g);
}
