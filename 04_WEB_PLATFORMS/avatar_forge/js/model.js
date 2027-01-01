export const DEFAULT_CHARACTER = {
 schema:"ecchs.avatar/1", id:"av-sundance-001", name:"Sundance", origin:"Mutant", mode:"paper",
 body:"classic", head:"hero", hair:"mohawk", torso:"rebel-jacket", legs:"cargo", footwear:"boots", accessory:"cape",
 palette:{skin:"#d99a73",hair:"#29202d",torso:"#00bda5",legs:"#30394f",footwear:"#e8c44c",accessory:"#ec397f",eyes:"#f5f1dc"}
};
export const OPTIONS = {
 body:["classic","broad","compact","tall"],head:["hero","masked","visor","skull"],
 hair:["none","spiky","mohawk","long","afro"],torso:["tee","rebel-jacket","armor","hoodie","long-coat"],
 legs:["jeans","cargo","armor","leggings","shorts"],footwear:["boots","sneakers","tech-boots","high-tops","creepers","heels","platform-boots","loafers","geta","slip-ons"],
 accessory:["none","cape","wings","backpack","halo","antenna"]
};
export const PALETTE=["#00bda5","#ec397f","#e8c44c","#28202d","#e8e5df","#7a4fbd","#367fc4","#c45d37","#70b849","#171923","#d99a73","#777c89","#f4f4f4","#a2e7f0","#e72c2c"];
export function validateCharacter(c){
 if(!c||c.schema!=="ecchs.avatar/1")throw new Error("Unsupported character schema.");
 for(const k of ["body","head","hair","torso","legs","footwear","accessory"])if(!OPTIONS[k].includes(c[k]))throw new Error("Invalid character slot: "+k);
 if(!c.palette||!["skin","hair","torso","legs","footwear","accessory","eyes"].every(k=>/^#[0-9a-f]{6}$/i.test(c.palette[k]||"")))throw new Error("Character palette is incomplete or invalid.");
 return true;
}
