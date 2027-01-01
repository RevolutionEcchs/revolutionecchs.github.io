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
