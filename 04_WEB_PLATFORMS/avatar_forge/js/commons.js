import {loadAssets,saveAssets,downloadJSON} from "./storage.js";
const sessionArt=new Map();
export const LICENSES={"CC0-1.0":"https://creativecommons.org/publicdomain/zero/1.0/","CC-BY-4.0":"https://creativecommons.org/licenses/by/4.0/","CC-BY-SA-4.0":"https://creativecommons.org/licenses/by-sa/4.0/","CC-BY-NC-4.0":"https://creativecommons.org/licenses/by-nc/4.0/","CUSTOM":null,"UNKNOWN":null};
export function listAssets(){return loadAssets().map(a=>({...a,dataUrl:sessionArt.get(a.id)||a.dataUrl||""}))}
export function registerAsset(asset){
 if(!asset.id||!asset.title||!asset.slot)throw new Error("Asset ID, title, and slot are required.");
 if(asset.dataUrl)sessionArt.set(asset.id,asset.dataUrl);
 const all=loadAssets();
 all.push({...asset,registeredAt:new Date().toISOString(),status:asset.dataUrl?"embedded-local":"local-only"});
 saveAssets(all);return asset;
}
export function validateManifest(m){if(!m||m.schema!=="ecchs.asset-commons/1"||!Array.isArray(m.assets))throw new Error("Not an ECCHS Asset Commons v1 manifest.");return true}
export function exportManifest(){downloadJSON({schema:"ecchs.asset-commons/1",name:"ECCHS Asset Commons local collection",assets:listAssets()},"ecchs-asset-commons-manifest.json")}
export function attributionMarkdown(){return listAssets().map(a=>`## ${a.title}\n- Creator: ${a.creator||"Local"}\n- License: ${a.license}\n`).join("\n")}
