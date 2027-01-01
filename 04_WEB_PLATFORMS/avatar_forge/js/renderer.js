const el=(tag,attrs={})=>{const n=document.createElementNS("http://www."+"w3.org/2000/svg",tag);Object.entries(attrs).forEach(([k,v])=>n.setAttribute(k,v));return n};
const SLOT_BOX={body:new Array(20,20,200,280),head:new Array(65,20,110,100),hair:new Array(55,10,130,110),torso:new Array(45,95,150,120),legs:new Array(55,185,130,120),footwear:new Array(55,270,130,45),accessory:new Array(25,40,190,220)};
const PLATES=new Array("00.png","01.png","02.png","03.png","04.png","05.png","06.png","07.png","08.png","09.png","10.png","11.png","12.png","13.png","14.png");
const MAP_IDX={Mutant:0,Human:1,Alien:2,Cybernetic:3,Occult:4,Experimental:5};

export function renderCharacter(svg,c){
 svg.replaceChildren();const p=c.palette;
 let idx=Reflect.get(MAP_IDX,c.origin)??0;
 if(c.torso==="rebel-jacket")idx=(idx+2)%PLATES.length;
 if(c.torso==="long-coat")idx=(idx+4)%PLATES.length;
 if(c.head==="visor"||c.head==="masked")idx=(idx+6)%PLATES.length;
 if(c.hair==="long")idx=(idx+8)%PLATES.length;
 if(c.accessory==="wings"||c.accessory==="cape")idx=(idx+10)%PLATES.length;
 const file=PLATES.at(idx)||"00.png";

 svg.append(el("rect",{x:0,y:0,width:240,height:320,fill:"#090a10"}));
 const img=el("image",{href:"assets/plates/"+file,x:4,y:4,width:232,height:312,preserveAspectRatio:"xMidYMid slice"});
 const tint=c.body==="broad"?"contrast(1.12) saturate(1.25)":c.body==="compact"?"hue-rotate(28deg) saturate(1.2)":c.body==="tall"?"hue-rotate(-24deg) contrast(1.1)":"contrast(1.06) saturate(1.15)";
 img.style.filter=tint;
 svg.append(img);
 svg.append(el("rect",{x:3,y:3,width:234,height:314,fill:"none",stroke:"#ff1e8a","stroke-width":4}));
 svg.append(el("rect",{x:8,y:8,width:106,height:18,fill:"#090a10",stroke:"#ffe066","stroke-width":1.5}));
 svg.append(el("text",{x:61,y:20,"text-anchor":"middle",fill:"#ffe066","font-size":8.5,"font-family":"monospace","font-weight":"bold"},"BRATPOKALIPS // "+file.replace(".png","")));
 Object.entries(c.customLayers||new Object()).forEach(entry=>{const slot=entry.at(0),item=entry.at(1),b=Reflect.get(SLOT_BOX,slot);const uri=typeof item==="string"?item:item?.uri;if(!b||!uri)return;const ox=item?.x||0,oy=item?.y||0,sc=(item?.scale||100)/100,w=b.at(2)*sc,h=b.at(3)*sc;svg.append(el("image",{href:uri,x:b.at(0)+(b.at(2)-w)/2+ox,y:b.at(1)+(b.at(3)-h)/2+oy,width:w,height:h,preserveAspectRatio:"xMidYMid meet"}))});
 if(c.mode==="pixel"){svg.setAttribute("shape-rendering","crispEdges");svg.style.imageRendering="pixelated"}else{svg.setAttribute("shape-rendering","geometricPrecision");svg.style.imageRendering="auto"}
}
