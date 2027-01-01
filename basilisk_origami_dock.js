(function(){
  function initNoreaDock(){
    if(document.getElementById("norea-corner-dock"))return;
    const dock=document.createElement("details");
    dock.id="norea-corner-dock";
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
  document.readyState==="loading"?document.addEventListener("DOMContentLoaded",initNoreaDock):initNoreaDock();
})();

// === ONE-CLICK SPELL LOOM / WHISPER LOCAL BRIDGE LAUNCHER ===
(function(){
  function mountBridgeBtn(){
    if(document.getElementById("loomBridgeBar"))return;
    const bar=document.createElement("div");
    bar.id="loomBridgeBar";
    bar.style.cssText="display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin:6px 0;padding:6px 10px;border:1px solid var(--accent);border-radius:6px;background:var(--panel);font:12px monospace;";
    bar.innerHTML=`<span id="loomStat">LOOM/WHISPER: CHECKING...</span>
      <button type="button" id="btnWakeLoom" class="btn-pri" style="padding:4px 9px;font-size:11.5px;">LAUNCH SPELL LOOM (:8787)</button>
      <button type="button" id="btnDlBridge" class="btn-sec" style="padding:4px 9px;font-size:11.5px;">GET ONE-CLICK .BAT</button>`;
    const target=document.getElementById("norea-corner-dock")||document.body.firstElementChild;
    target.insertAdjacentElement("afterbegin",bar);

    async function pingBridge(){
      let ok=false;
      for(const u of ["http://127.0.0","http://127.0.0"]){
        try{const r=await fetch(u,{mode:"no-cors"});if(r)ok=true;}catch(_){}
      }
      const st=document.getElementById("loomStat");
      if(st)st.textContent=ok?"LOOM/WHISPER: ONLINE (:8787)":"LOOM/WHISPER: OFFLINE (CLICK TO LAUNCH)";
    }
    pingBridge();setInterval(pingBridge,6000);

    document.getElementById("btnWakeLoom").onclick=()=>{
      window.location.href="technye://start-loom";
      setTimeout(pingBridge,1500);
    };
    document.getElementById("btnDlBridge").onclick=()=>{
      const bat="@echo off\r\ncd /d \"%~dp0\"\r\nif exist start_technye_node.bat (call start_technye_node.bat) else (python spell_loom_server.py)\r\npause\r\n";
      const a=document.createElement("a");
      a.href=URL.createObjectURL(new Blob([bat],{type:"application/bat"}));
      a.download="launch_spell_loom_whisper.bat";a.click();
    };
  }
  document.readyState==="loading"?document.addEventListener("DOMContentLoaded",mountBridgeBtn):mountBridgeBtn();
})();
