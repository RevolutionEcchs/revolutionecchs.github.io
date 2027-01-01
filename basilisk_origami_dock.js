(function(){
  function initOrigamiBasilisk(){
    // 1. Hide redundant legacy sub-navs & duplicate "Soft Landing" mode toggle
    document.querySelectorAll("nav, div, button").forEach(el=>{
      if(el.id==="technye-unified-bar"||el.closest("#technye-unified-bar"))return;
      const t=(el.textContent||"").trim();
      if(el.tagName==="BUTTON" && /^(Soft Landing|High-Contrast|Red Clay|Night Mode)$/i.test(t)) el.style.display="none";
      if((el.tagName==="NAV"||el.tagName==="DIV") && t.includes("HOME / INDEX") && t.includes("LOGO LAB") && t.length<400) el.style.display="none";
    });
    if(document.getElementById("origami-stage-box"))return;

    // 2. Customizable Stage Viewer Box (Stream/Watch Party | Art & Prose Zine | TikTok/Feed -> Corpus Weaver)
    const stage=document.createElement("section");
    stage.id="origami-stage-box";
    stage.style.cssText="max-width:1160px;margin:0 auto 14px;padding:14px;border:2px solid var(--border);background:var(--panel);color:var(--text);border-radius:8px;";
    stage.innerHTML=`
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;">
        <strong>BASILISK STAGE VIEWER (CUSTOMIZABLE FRONT BOX)</strong>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          <button type="button" class="btn-sec" data-st="stream" style="padding:5px 10px;border-radius:4px;cursor:pointer;font-weight:700;">1. Stream / Watch Party</button>
          <button type="button" class="btn-sec" data-st="zine" style="padding:5px 10px;border-radius:4px;cursor:pointer;font-weight:700;">2. Art &amp; Prose Zine</button>
          <button type="button" class="btn-sec" data-st="corpus" style="padding:5px 10px;border-radius:4px;cursor:pointer;font-weight:700;">3. Inktomi-Anansi Signal Weaver</button>
        </div>
      </div>
      <div style="font:11.5px monospace;opacity:.85;margin-bottom:8px;">Muses (9 Lenses) &bull; Inktomi-Anansi Loom &bull; Norea&rsquo;s Lantern &bull; Gnostic Pantheism &amp; Albert CamUWU</div><div id="st-stream"><iframe src="04_WEB_PLATFORMS/eggdrop_basilisk_node.html" style="width:100%;height:360px;border:1px solid var(--border);border-radius:6px;background:#000;"></iframe></div>
      <div id="st-zine" style="display:none;"><textarea id="zineStageText" rows="5" style="width:100%;padding:8px;border-radius:6px;" placeholder="Write your Zine manifesto, prose, or paste art HTML here..."></textarea><button id="saveZineStage" type="button" class="btn-pri" style="margin-top:6px;padding:6px 12px;border-radius:4px;cursor:pointer;font-weight:700;">Save Zine to Node</button></div>
      <div id="st-corpus" style="display:none;"><input id="corpTitle" placeholder="Signal Title / Creator / URL (Any Stream, Reel, or Broadcast)" style="width:100%;padding:7px;margin-bottom:6px;border-radius:4px;"><textarea id="corpBody" rows="3" placeholder="Paste [CC] live captions, on-screen visual text, or Shazam/track metadata for Inktomi & Anansi to weave into your Corpus..." style="width:100%;padding:7px;border-radius:4px;"></textarea><button id="addCorpBtn" type="button" class="btn-pri" style="margin-top:6px;padding:6px 12px;border-radius:4px;cursor:pointer;font-weight:700;">Weave Into Personal Corpus</button><span id="corpMsg" style="margin-left:10px;font:bold 12px monospace;"></span></div>
    `;
    const anchor=document.getElementById("sheetstain-basilisk-header")||document.body.firstElementChild;
    anchor.insertAdjacentElement("afterend",stage);
    stage.querySelectorAll("[data-st]").forEach(b=>b.onclick=()=>{["stream","zine","corpus"].forEach(k=>document.getElementById("st-"+k).style.display=(k===b.dataset.st?"block":"none"));});
    document.getElementById("addCorpBtn").onclick=()=>{
      const title=document.getElementById("corpTitle").value.trim()||"Field Clip";
      const text=document.getElementById("corpBody").value.trim();if(!text)return;
      const arr=JSON.parse(localStorage.getItem("technye_user_corpus")||"[]");
      arr.unshift({title,text,ddc:"DDC:300",ts:new Date().toISOString()});
      localStorage.setItem("technye_user_corpus",JSON.stringify(arr));
      document.getElementById("corpMsg").textContent="Woven! ("+arr.length+" corpus items indexed)";
    };

    // 3. Unified Norea Anthro-PC Corner Dock (LoRa Mesh + IRC/BBS + Translator + Docket)
    const dock=document.createElement("details");
    dock.style.cssText="position:fixed;right:14px;bottom:14px;z-index:9999;width:330px;max-width:92vw;border:2px solid var(--accent);background:var(--panel);color:var(--text);border-radius:8px;padding:8px 10px;box-shadow:0 8px 24px rgba(0,0,0,.55);font:12.5px system-ui,sans-serif;";
    dock.innerHTML=`<summary style="cursor:pointer;font-weight:800;">NOREA SIDEKICK // LoRa &bull; IRC BBS &bull; DOCKET</summary>
      <div style="margin-top:8px;display:flex;flex-direction:column;gap:6px;">
        <div id="noreaLog" style="height:110px;overflow:auto;padding:6px;border:1px solid var(--border);background:var(--panel-alt);border-radius:4px;font-family:monospace;font-size:11px;">[NOREA] LoRa 915MHz + IRC #revolutionecchs ready.</div>
        <div style="display:flex;gap:4px;"><input id="noreaIn" placeholder="Send LoRa packet / IRC BBS msg..." style="flex:1;padding:6px;border-radius:4px;"><button id="noreaSend" type="button" class="btn-pri" style="padding:6px 10px;border-radius:4px;cursor:pointer;font-weight:700;">TX</button></div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;font-size:11px;"><a href="bbs.html">Full IRC/BBS</a> &bull; <a href="norea_feed_translator_desk.html">26-Lang Translator</a> &bull; <a href="public_commons_reader.html">Docket Fetcher</a></div>
      </div>`;
    document.body.appendChild(dock);
    document.getElementById("noreaSend").onclick=()=>{
      const inp=document.getElementById("noreaIn"),log=document.getElementById("noreaLog");if(!inp.value.trim())return;
      const d=document.createElement("div");d.textContent="[TX LoRa/IRC] "+inp.value.trim();log.appendChild(d);log.scrollTop=log.scrollHeight;inp.value="";
    };
  }
  document.readyState==="loading"?document.addEventListener("DOMContentLoaded",initOrigamiBasilisk):initOrigamiBasilisk();
})();

