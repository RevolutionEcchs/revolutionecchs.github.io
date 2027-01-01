const CHAR_KEY="ecchs.avatar.characters",ASSET_KEY="ecchs.avatar.assets";
export function loadCharacters(){try{return JSON.parse(localStorage.getItem(CHAR_KEY)||"{}")}catch(e){return{}}}
export function saveCharacter(c){
 const all=loadCharacters();
 const slim={...c,customLayers:Object.fromEntries(Object.entries(c.customLayers||{}).map(([k,v])=>[k,typeof v==="string"?"[embedded]":(v?.uri?.length>4000?{...v,uri:"[embedded]"}:v)]))};
 all[c.id]=slim;
 try{localStorage.setItem(CHAR_KEY,JSON.stringify(all))}catch(e){localStorage.removeItem(CHAR_KEY)}
}
export function loadAssets(){try{return JSON.parse(localStorage.getItem(ASSET_KEY)||"[]")}catch(e){return[]}}
export function saveAssets(list){
 const slim=list.map(a=>({...a,dataUrl:a.dataUrl&&a.dataUrl.length>4000?"":a.dataUrl}));
 try{localStorage.setItem(ASSET_KEY,JSON.stringify(slim))}catch(e){localStorage.removeItem(ASSET_KEY)}
}
export function downloadBlob(blob,name){const a=document.createElement("a"),u=URL.createObjectURL(blob);a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)}
export function downloadJSON(obj,name){downloadBlob(new Blob([JSON.stringify(obj,null,2)],{type:"application/json"}),name)}
