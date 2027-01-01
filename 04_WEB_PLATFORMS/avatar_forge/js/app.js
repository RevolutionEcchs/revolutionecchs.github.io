import {DEFAULT_CHARACTER,OPTIONS,PALETTE,validateCharacter} from "./model.js";
import {renderCharacter} from "./renderer.js?v=snk_feet2";
import {saveCharacter,downloadJSON,downloadBlob,loadCharacters} from "./storage.js";
import {registerAsset,listAssets,exportManifest,attributionMarkdown,validateManifest} from "./commons.js";
let character={...structuredClone(DEFAULT_CHARACTER),torso:"tee",customLayers:{}},channel="torso",artworkDataUrl="",artworkName="";
const bus=typeof BroadcastChannel!=="undefined"?new BroadcastChannel("technye_signal_bus"):null;
const $=id=>document.getElementById(id);
const labels={body:"Body build",head:"Head",hair:"Hair",torso:"Torso / outfit",legs:"Legs",footwear:"Footwear",accessory:"Accessory / power"};
function exportSvg(){const clone=$("avatar").cloneNode(true);clone.setAttribute("xmlns","http://www."+"w3.org/2000/svg");return new XMLSerializer().serializeToString(clone)}
function syncBus(){if(bus)bus.postMessage({type:"TECHNYE_AVATAR_UPDATE",character,svg:exportSvg()});try{localStorage.setItem("technye_active_avatar",JSON.stringify(character))}catch(e){}}
function mountOverlayTuner(){
 if($("overlayTuner"))return;const box=document.createElement("div");box.id="overlayTuner";box.style.cssText="margin-top:8px;padding:8px;border:1px dashed #00bda5;border-radius:6px;";
 box.innerHTML=`<small>EMBLEM / OVERLAY POSITION (TORSO / ACTIVE SLOT)</small><div style="display:flex;gap:6px;margin-top:4px;"><label>X <input id="ovX" type="range" min="-50" max="50" value="0"></label><label>Y <input id="ovY" type="range" min="-60" max="60" value="0"></label><label>Size <input id="ovS" type="range" min="30" max="180" value="95"></label></div>`;
 $("assetStatus").after(box);
 ["ovX","ovY","ovS"].forEach(id=>$(id).oninput=()=>{const slot=$("assetSlot").value||"torso";const cur=character.customLayers[slot];if(!cur)return;character.customLayers[slot]={uri:typeof cur==="string"?cur:cur.uri,x:Number($("ovX").value),y:Number($("ovY").value),scale:Number($("ovS").value)};renderCharacter($("avatar"),character);syncBus()});
}
function renderControls(){
 $("controls").innerHTML=Object.entries(OPTIONS).map(([key,opts])=>`<div class="control"><label for="c-${key}">${labels[key]}</label><select id="c-${key}">${opts.map(v=>`<option value="${v}" ${character[key]===v?"selected":""}>${v.replaceAll("-"," ")}</option>`).join("")}</select></div>`).join("");
 Object.keys(OPTIONS).forEach(key=>$("c-"+key).addEventListener("change",e=>{character[key]=e.target.value;draw()}));
}
let rawArtworkDataUrl="",ckMode="none",ckColor="#000000",ckTol=60;
async function applyCkAndEquip(){
  const slot=$("assetSlot").value||"torso";
  const src=rawArtworkDataUrl||artworkDataUrl; if(!src)return;
  const keyed=window.TechnyeChromaKey?await window.TechnyeChromaKey.keyDataUrl(src,{mode:ckMode,color:ckMode==="custom"?ckColor:null,tol:ckTol}):src;
  artworkDataUrl=keyed;
  character.customLayers[slot]={uri:keyed,x:Number($("ovX")?.value||0),y:Number($("ovY")?.value||0),scale:Number($("ovS")?.value||95)};
  draw();
}
function mountChromaBar(){
  if($("ckBar")||!$("overlayTuner"))return;
  const bar=document.createElement("div");bar.id="ckBar";
  bar.style.cssText="margin-top:6px;padding-top:6px;border-top:1px dotted #00bda5;display:flex;flex-wrap:wrap;gap:6px;align-items:center;";
  bar.innerHTML=`<small>CHROMAKEY:</small><select id="ckMode"><option value="none">Off (Raw)</option><option value="black">Black &rarr; Alpha</option><option value="white">White &rarr; Alpha</option><option value="green">Green Screen</option><option value="blue">Blue Screen</option><option value="custom">Custom Hex</option></select><input id="ckColor" type="color" value="#000000" title="Custom Key Color"><label style="font-size:11px;">Tol <input id="ckTol" type="range" min="10" max="170" value="60"></label>`;
  $("overlayTuner").appendChild(bar);
  $("ckMode").onchange=e=>{ckMode=e.target.value;applyCkAndEquip()};
  $("ckColor").oninput=e=>{ckColor=e.target.value;ckMode="custom";$("ckMode").value="custom";applyCkAndEquip()};
  $("ckTol").oninput=e=>{ckTol=Number(e.target.value);applyCkAndEquip()};
}
function draw(){mountChromaBar();mountOverlayTuner();renderCharacter($("avatar"),character);$("characterName").value=character.name;$("origin").value=character.origin;renderControls();renderPalette();renderAssetList();syncBus()}
function renderPalette(){
 $("channels").innerHTML=Object.keys(character.palette).map(k=>`<button data-channel="${k}" class="${channel===k?"selected":""}">${k}</button>`).join("");
 $("channels").querySelectorAll("button").forEach(b=>b.onclick=()=>{channel=b.dataset.channel;renderPalette()});
 $("palette").innerHTML=PALETTE.map(c=>`<button class="swatch ${character.palette[channel]===c?"active":""}" data-color="${c}" title="${c}" style="background:${c}"></button>`).join("");
 $("palette").querySelectorAll("button").forEach(b=>b.onclick=()=>{character.palette[channel]=b.dataset.color;renderPalette();renderCharacter($("avatar"),character);syncBus()});
 $("customColor").value=character.palette[channel];
}
$("customColor").oninput=e=>{character.palette[channel]=e.target.value;renderPalette();renderCharacter($("avatar"),character);syncBus()};
$("characterName").oninput=e=>{character.name=e.target.value;syncBus()};
$("origin").onchange=e=>{character.origin=e.target.value;syncBus()};
document.querySelectorAll("[data-mode]").forEach(b=>b.onclick=()=>{character.mode=b.dataset.mode;document.querySelectorAll("[data-mode]").forEach(x=>x.classList.toggle("selected",x===b));renderCharacter($("avatar"),character);syncBus()});
$("saveBtn").onclick=()=>{try{validateCharacter(character);saveCharacter(character);syncBus();alert("Character saved & synced.")}catch(e){alert(e.message)}};
$("exportPackBtn").onclick=()=>downloadJSON(character,"avatar-"+character.id+".json");
$("svgBtn").onclick=()=>downloadBlob(new Blob([exportSvg()],{type:"image/svg+xml"}),"avatar.svg");
$("pngBtn").onclick=()=>{const img=new Image(),url=URL.createObjectURL(new Blob([exportSvg()],{type:"image/svg+xml"}));img.onload=()=>{const c=document.createElement("canvas");c.width=720;c.height=960;c.getContext("2d").drawImage(img,0,0,720,960);c.toBlob(b=>downloadBlob(b,"avatar.png"));URL.revokeObjectURL(url)};img.src=url};
$("randomBtn").onclick=()=>{for(const [k,v] of Object.entries(OPTIONS))character[k]=v[Math.floor(Math.random()*v.length)];draw()};
$("resetBtn").onclick=()=>{character={...structuredClone(DEFAULT_CHARACTER),torso:"tee",customLayers:{}};draw()};
$("assetSlot").value="torso";
$("assetFiles").onchange=e=>{const f=e.target.files?.[0];if(!f)return;const r=new FileReader();r.onload=()=>{rawArtworkDataUrl=r.result;artworkDataUrl=r.result;artworkName=f.name;const slot=$("assetSlot").value||"torso";character.customLayers[slot]={uri:artworkDataUrl,x:Number($("ovX")?.value||0),y:Number($("ovY")?.value||0),scale:Number($("ovS")?.value||95)};setStatus("Previewing on "+slot+": "+f.name+" (click Register to save in list)");draw()};r.readAsDataURL(f)};
function setStatus(t){$("assetStatus").textContent=t}
$("registerAssetBtn").onclick=()=>{try{if(!artworkDataUrl)throw new Error("Import a PNG, JPG, or SVG first.");const slot=$("assetSlot").value||"torso";const title=$("assetName").value.trim()||artworkName;const asset={id:"user-"+crypto.randomUUID(),title,slot,creator:$("assetCreator").value.trim()||"Sundance",source:$("assetSource").value.trim()||"local-upload",license:$("assetLicense").value,fileName:artworkName,dataUrl:artworkDataUrl};registerAsset(asset);character.customLayers[slot]={uri:artworkDataUrl,x:Number($("ovX")?.value||0),y:Number($("ovY")?.value||0),scale:Number($("ovS")?.value||95)};artworkDataUrl="";artworkName="";$("assetFiles").value="";setStatus("Registered & equipped on "+slot+": "+title);draw()}catch(e){setStatus(e.message)}};
function renderAssetList(){const assets=listAssets();$("assetCount").textContent=assets.length+" registered";$("assetList").innerHTML=assets.map((a,idx)=>`<div class="asset-item" style="cursor:pointer" data-idx="${idx}"><strong>${a.title}</strong><small>${a.slot} · ${a.license} (click to toggle)</small></div>`).join("");$("assetList").querySelectorAll(".asset-item").forEach(el=>el.onclick=()=>{const a=assets[Number(el.dataset.idx)];if(!a?.dataUrl)return;if(character.customLayers[a.slot])delete character.customLayers[a.slot];else character.customLayers[a.slot]={uri:a.dataUrl,x:0,y:0,scale:95};draw()})}
$("manifestFile").onchange=async e=>{
  const f=e.target.files?.[0];if(!f)return;
  try{
    const m=JSON.parse(await f.text());
    let box=$("manifestConfirmBox");
    if(!box){box=document.createElement("div");box.id="manifestConfirmBox";box.style.cssText="margin-top:8px;padding:8px;border:2px solid #e8c44c;background:#171923;color:#f4f4f4;";$("assetStatus").after(box)}
    const isEgg=m.schema==="technye.eggdrop/1"||m.avatar;
    const count=isEgg?1:(m.assets?.length||0);
    const previewTitle=isEgg?(m.brand||"Eggdrop Character Seed"):(m.assets?.map(a=>a.title).join(", ")||"Pack Manifest");
    box.innerHTML=`<div><b>READY TO LOAD (${count} item):</b> ${previewTitle}</div><div style="display:flex;gap:6px;margin-top:6px;"><button id="btnConfirmImport" type="button" style="background:#00bda5;color:#171923;font-weight:bold;border:0;padding:4px 9px;cursor:pointer;">CONFIRM &amp; DROP INTO EDITOR</button><button id="btnSendCorpus" type="button" style="background:#7a4fbd;color:#fff;font-weight:bold;border:0;padding:4px 9px;cursor:pointer;">SAVE TO SEARCHABLE CORPUS</button></div>`;
    $("btnConfirmImport").onclick=()=>{
      if(isEgg&&m.avatar){character={...structuredClone(DEFAULT_CHARACTER),...m.avatar,customLayers:m.avatar.customLayers||{}};draw();setStatus("Confirmed & loaded Eggdrop avatar into editor!")}
      else if(Array.isArray(m.assets)){m.assets.forEach(a=>{try{registerAsset(a);if(a.dataUrl)character.customLayers[a.slot]={uri:a.dataUrl,x:0,y:0,scale:95}}catch(_){}});draw();setStatus("Confirmed & equipped "+m.assets.length+" manifest assets!")}
      box.remove();
    };
    $("btnSendCorpus").onclick=()=>{
      const corpus=JSON.parse(localStorage.getItem("technye_user_corpus")||"[]");
      corpus.unshift({ts:new Date().toISOString(),type:isEgg?"eggdrop_seed":"asset_manifest",title:previewTitle,source:m.webring||"local-json",data:m});
      try{localStorage.setItem("technye_user_corpus",JSON.stringify(corpus.slice(0,50)))}catch(_){}
      setStatus("Indexed into searchable local corpus ("+corpus.length+" entries).");
    };
  }catch(err){setStatus("JSON error: "+err.message)}
};
$("exportCommonsBtn").onclick=exportManifest;
$("creditsBtn").onclick=()=>downloadBlob(new Blob([attributionMarkdown()],{type:"text/markdown"}),"THIRD_PARTY_ASSETS.md");
draw();
















