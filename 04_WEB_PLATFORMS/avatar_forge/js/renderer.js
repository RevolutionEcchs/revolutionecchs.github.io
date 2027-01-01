const el=(tag,attrs={})=>{const n=document.createElementNS("http://www."+"w3.org/2000/svg",tag);Object.entries(attrs).forEach(([k,v])=>n.setAttribute(k,v));return n};
const SLOT_BOX={body:new Array(20,20,200,280),head:new Array(65,20,110,100),hair:new Array(55,10,130,110),torso:new Array(45,95,150,120),legs:new Array(55,185,130,120),footwear:new Array(55,270,130,45),accessory:new Array(25,40,190,220)};
const CAST=new Array(
  {name:"Sundance (Lost Angels Op)",src:"../../assets/concepts_and_promo/Sundance_BeKinnie_Lost_Angels_Operator.png"},
  {name:"Sundance (Echo Park)",src:"../../assets/Sundance.jpg"},
  {name:"CachePenny (Heyoka)",src:"../../assets/concepts_and_promo/CachePenny_Heyoka_Ringmaster.png"},
  {name:"Toussaint WhiteSun",src:"../../assets/starship_no_limits/Char_01_Toussaint_WhiteSun.jpg"},
  {name:"Michelle WhiteSun",src:"../../assets/starship_no_limits/Char_02_Michelle_WhiteSun.png"},
  {name:"Doorthee",src:"../../assets/starship_no_limits/Char_03_Doorthee.png"},
  {name:"Georges",src:"../../assets/starship_no_limits/Char_04_Georges.jpg"},
  {name:"Big Mek",src:"../../assets/starship_no_limits/Char_05_Big_Mek.jpg"},
  {name:"Sarah",src:"../../assets/starship_no_limits/Char_06_Sarah.jpg"},
  {name:"Missy Beaudry",src:"../../assets/starship_no_limits/Char_07_Missy_Beaudry.png"},
  {name:"Bratpokalips 16-Bit Atlas",src:"../../assets/ecch_multiverse/bratpokalips_16bit_sprite_atlas.png"}
);
const ORIGIN_MAP={Mutant:0,Human:1,Occult:2,Cybernetic:7,Alien:5,Experimental:10};

export function renderCharacter(svg,c){
 svg.replaceChildren();
 let idx=Reflect.get(ORIGIN_MAP,c.origin)??0;
 if(c.torso==="rebel-jacket")idx=1;
 if(c.torso==="long-coat")idx=2;
 if(c.head==="visor")idx=7;
 if(c.hair==="long")idx=4;
 if(c.accessory==="wings"||c.accessory==="halo")idx=9;
 if(c.mode==="pixel")idx=10;
 const ch=CAST.at(idx%CAST.length)||CAST.at(0);
 svg.append(el("rect",{x:0,y:0,width:240,height:320,fill:"#0b0c12"}));
 const img=el("image",{href:ch.src,x:4,y:4,width:232,height:312,preserveAspectRatio:"xMidYMid slice"});
 const tint=c.body==="broad"?"contrast(1.1) saturate(1.2)":c.body==="compact"?"hue-rotate(24deg) saturate(1.18)":c.body==="tall"?"hue-rotate(-20deg) contrast(1.08)":"contrast(1.04) saturate(1.1)";
 img.style.filter=tint;
 svg.append(img);
 svg.append(el("rect",{x:3,y:3,width:234,height:314,fill:"none",stroke:"#ff1e8a","stroke-width":4}));
 svg.append(el("rect",{x:8,y:292,width:224,height:20,fill:"#090a10",stroke:"#ffe066","stroke-width":1.5}));
 svg.append(el("text",{x:120,y:305,"text-anchor":"middle",fill:"#ffe066","font-size":8.5,"font-family":"monospace","font-weight":"bold"},ch.name.toUpperCase()));
 Object.entries(c.customLayers||new Object()).forEach(entry=>{const slot=entry.at(0),item=entry.at(1),b=Reflect.get(SLOT_BOX,slot);const uri=typeof item==="string"?item:item?.uri;if(!b||!uri)return;const ox=item?.x||0,oy=item?.y||0,sc=(item?.scale||100)/100,w=b.at(2)*sc,h=b.at(3)*sc;svg.append(el("image",{href:uri,x:b.at(0)+(b.at(2)-w)/2+ox,y:b.at(1)+(b.at(3)-h)/2+oy,width:w,height:h,preserveAspectRatio:"xMidYMid meet"}))});
 if(c.mode==="pixel"){svg.setAttribute("shape-rendering","crispEdges");svg.style.imageRendering="pixelated"}else{svg.setAttribute("shape-rendering","geometricPrecision");svg.style.imageRendering="auto"}
}
