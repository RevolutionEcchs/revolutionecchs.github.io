(function(){
  let stream=null,raf=null,avImg=null,memeImg=null,rec=null,chunks=[],ccText="",brandTag="@sundance // TECHNYE BBS";
  const bus=typeof BroadcastChannel!=="undefined"?new BroadcastChannel("technye_signal_bus"):null;
  function loadAvatarSvg(svgText){if(!svgText)return;const i=new Image();i.onload=()=>{avImg=i};i.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(svgText)}
  if(bus)bus.onmessage=e=>{if(e.data?.type==="TECHNYE_AVATAR_UPDATE")loadAvatarSvg(e.data.svg);if(e.data?.text)ccText=e.data.text};
  function mountCamStudio(){
    if(document.getElementById("technye-cam-deck"))return;
    const deck=document.createElement("section");deck.id="technye-cam-deck";
    deck.style.cssText="margin:14px auto;max-width:1180px;background:#171923;color:#f4f4f4;border:3px solid #00bda5;padding:12px;font-family:monospace;";
    deck.innerHTML=`<div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-bottom:8px;"><b>LIVE REMIX / WEBM MEME DROP &amp; [CC] DECK</b><button id="camStartBtn" style="background:#00bda5;color:#171923;border:0;padding:4px 8px;font-weight:bold;cursor:pointer;">WEBCAM</button><button id="scrStartBtn" style="background:#e8c44c;color:#171923;border:0;padding:4px 8px;font-weight:bold;cursor:pointer;">TAB/STREAM</button><label style="background:#7a4fbd;color:#fff;padding:4px 8px;font-weight:bold;cursor:pointer;">LOAD VIDEO<input id="vidFileIn" type="file" accept="video/*" style="display:none;"></label><button id="recWebmBtn" style="background:#e72c2c;color:#fff;border:0;padding:4px 8px;font-weight:bold;cursor:pointer;">REC WEBM</button><button id="snapCamBtn" style="background:#70b849;color:#171923;border:0;padding:4px 8px;font-weight:bold;cursor:pointer;">SNAP PNG</button><button id="exportEggBtn" style="background:#a2e7f0;color:#171923;border:0;padding:4px 8px;font-weight:bold;cursor:pointer;">EXPORT EGG JSON</button><select id="camKeyMode"><option value="none">Key: Off</option><option value="green">Green</option><option value="blue">Blue</option><option value="black">Black&rarr;Alpha</option><option value="white">White&rarr;Alpha</option></select><input id="camKeyTol" type="range" min="15" max="170" value="95" style="width:65px;"></div><div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-bottom:8px;"><button id="vidPlayBtn" style="background:#30394f;color:#fff;border:0;padding:3px 8px;cursor:pointer;">PLAY/PAUSE</button><input id="vidScrub" type="range" min="0" max="1000" value="0" style="flex:1;min-width:160px;"><span id="vidTime" style="font-size:11px;">0:00</span><input id="ccInput" placeholder="Throw up [CC] translation or corpus quote..." style="flex:1;min-width:180px;padding:3px;"><input id="brandInput" value="@sundance // TECHNYE BBS" style="width:170px;padding:3px;"><button id="memeItBtn" style="background:#ec397f;color:#fff;border:0;padding:4px 9px;font-weight:bold;cursor:pointer;">MEME IT!</button></div><div style="display:flex;flex-wrap:wrap;gap:12px;"><canvas id="streamCompCanvas" width="640" height="360" style="background:#0d0f14;border:2px solid #30394f;max-width:100%;"></canvas><div style="font-size:12px;line-height:1.7;"><div><b>OVERLAYS:</b> <button id="grabMemeBtn" style="background:#367fc4;color:#fff;border:0;padding:2px 7px;cursor:pointer;">STAMP SIDE-B MEME</button> <button id="clearOverlaysBtn" type="button" style="background:#e72c2c;color:#fff;border:0;padding:2px 7px;cursor:pointer;">CLEAR ALL</button></div><div>Avatar X <input id="avX" type="range" min="0" max="540" value="16" style="width:70px;"> Y <input id="avY" type="range" min="0" max="240" value="16" style="width:70px;"> Size <input id="avS" type="range" min="60" max="280" value="130" style="width:70px;"></div><div>Meme X <input id="mmX" type="range" min="0" max="500" value="410" style="width:70px;"> Y <input id="mmY" type="range" min="0" max="260" value="16" style="width:70px;"> Size <input id="mmS" type="range" min="80" max="360" value="190" style="width:70px;"></div><div style="color:#a2e7f0;">Drop any corpus/Dewey hit or [CC] caption above &rarr; hit <b>MEME IT!</b> &rarr; <b>REC WEBM</b>.</div></div></div>`;
    document.body.insertBefore(deck,document.body.firstChild);
    const vid=document.createElement("video");vid.autoplay=true;vid.playsInline=true;vid.crossOrigin="anonymous";
    const cvs=document.getElementById("streamCompCanvas"),ctx=cvs.getContext("2d");
    const off=document.createElement("canvas");off.width=640;off.height=360;const octx=off.getContext("2d");
    function loop(){
      ctx.fillStyle="#171923";ctx.fillRect(0,0,640,360);
      if(vid.readyState>=2){
        octx.drawImage(vid,0,0,640,360);
        const km=document.getElementById("camKeyMode").value;
        if(km!=="none"&&window.TechnyeChromaKey){const id=octx.getImageData(0,0,640,360);octx.putImageData(window.TechnyeChromaKey.keyImageData(id,window.TechnyeChromaKey.PRESETS[km],Number(document.getElementById("camKeyTol").value),30),0,0)}
        ctx.drawImage(off,0,0,640,360);
        if(vid.duration&&!isNaN(vid.duration)){document.getElementById("vidScrub").value=Math.round((vid.currentTime/vid.duration)*1000);document.getElementById("vidTime").textContent=Math.floor(vid.currentTime/60)+":"+String(Math.floor(vid.currentTime%60)).padStart(2,"0")}
      }
      if(avImg)ctx.drawImage(avImg,Number(avX.value),Number(avY.value),Number(avS.value),Number(avS.value)*1.33);
      if(memeImg)ctx.drawImage(memeImg,Number(mmX.value),Number(mmY.value),Number(mmS.value),Number(mmS.value));
      if(brandTag){ctx.fillStyle="rgba(23,25,35,0.82)";ctx.fillRect(10,10,ctx.measureText(brandTag).width+18,22);ctx.fillStyle="#00bda5";ctx.font="bold 13px monospace";ctx.fillText(brandTag,18,25)}
      if(ccText){ctx.fillStyle="rgba(23,25,35,0.88)";ctx.fillRect(16,294,608,52);ctx.strokeStyle="#e8c44c";ctx.strokeRect(16,294,608,52);ctx.fillStyle="#f4f4f4";ctx.font="bold 15px monospace";ctx.fillText(ccText.slice(0,66),26,317);if(ccText.length>66)ctx.fillText(ccText.slice(66,132),26,337)}
      raf=requestAnimationFrame(loop);
    }
    async function startSrc(fn){if(stream)stream.getTracks().forEach(t=>t.stop());vid.src="";stream=await fn();vid.muted=true;vid.srcObject=stream}
    document.getElementById("camStartBtn").onclick=()=>startSrc(()=>navigator.mediaDevices.getUserMedia({video:{width:640,height:360},audio:true})).catch(e=>alert(e.message));
    document.getElementById("scrStartBtn").onclick=()=>startSrc(()=>navigator.mediaDevices.getDisplayMedia({video:true,audio:true})).catch(e=>alert(e.message));
    document.getElementById("vidFileIn").onchange=e=>{const f=e.target.files?.[0];if(!f)return;if(stream)stream.getTracks().forEach(t=>t.stop());stream=null;vid.srcObject=null;vid.muted=false;vid.src=URL.createObjectURL(f);vid.play()};
    document.getElementById("vidPlayBtn").onclick=()=>vid.paused?vid.play():vid.pause();
    document.getElementById("vidScrub").oninput=e=>{if(vid.duration)vid.currentTime=(Number(e.target.value)/1000)*vid.duration};
    document.getElementById("memeItBtn").onclick=()=>{ccText=document.getElementById("ccInput").value.trim();brandTag=document.getElementById("brandInput").value.trim()};
    document.getElementById("clearOverlaysBtn").onclick=()=>{memeImg=null;avImg=null;ccText="";brandTag="";if(document.getElementById("ccInput"))document.getElementById("ccInput").value="";if(document.getElementById("brandInput"))document.getElementById("brandInput").value="";};
document.getElementById("grabMemeBtn").onclick=()=>{const mc=[...document.querySelectorAll("canvas")].find(c=>c.id!=="streamCompCanvas");if(!mc)return;const i=new Image();i.onload=()=>{memeImg=i};i.src=mc.toDataURL("image/png")};
    document.getElementById("snapCamBtn").onclick=()=>{const a=document.createElement("a");a.href=cvs.toDataURL("image/png");a.download="technye_meme_frame.png";a.click()};
    document.getElementById("recWebmBtn").onclick=e=>{
      if(rec&&rec.state==="recording"){rec.stop();e.target.textContent="REC WEBM";return}
      chunks=[];const cs=cvs.captureStream(30);rec=new MediaRecorder(cs,{mimeType:"video/webm"});
      rec.ondataavailable=ev=>{if(ev.data.size)chunks.push(ev.data)};
      rec.onstop=()=>{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob(chunks,{type:"video/webm"}));a.download="technye_remix.webm";a.click()};
      rec.start();e.target.textContent="STOP & SAVE WEBM";
    };
    document.getElementById("exportEggBtn").onclick=()=>{
      const egg={schema:"technye.eggdrop/1",brand:brandTag,cc:ccText,webring:"https://revolutionecchs.com",avatar:JSON.parse(localStorage.getItem("technye_active_avatar")||"null"),exportedAt:new Date().toISOString()};
      const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(egg,null,2)],{type:"application/json"}));a.download="eggdrop_seed.json";a.click();
    };
    loop();
  }
  window.addEventListener("DOMContentLoaded",mountCamStudio);
  setTimeout(mountCamStudio,400);
})();

function mountConsentCorpus(){
  const deck=document.getElementById("technye-cam-deck");if(!deck||document.getElementById("consentCorpusBox"))return;
  const box=document.createElement("div");box.id="consentCorpusBox";
  box.style.cssText="margin-top:8px;padding-top:8px;border-top:1px dashed #30394f;display:flex;flex-wrap:wrap;gap:6px;align-items:center;font-size:12px;";
  box.innerHTML=`<b>CONSENTED METADATA &amp; CORPUS:</b><input id="metaUrl" placeholder="Direct Twitch/YT/Vimeo/TikTok URL or Norea JSON ID" style="width:230px;padding:3px;"><input id="metaBio" placeholder="Visible channel bio / description / citation note" style="flex:1;min-width:180px;padding:3px;"><button id="btnIndexCorpus" style="background:#7a4fbd;color:#fff;border:0;padding:4px 8px;font-weight:bold;cursor:pointer;">CONFIRM &amp; INDEX TO CORPUS</button><input id="corpusSearchIn" placeholder="Search saved corpus..." style="width:150px;padding:3px;"><span id="corpusHitOut" style="color:#e8c44c;"></span>`;
  deck.appendChild(box);
  document.getElementById("btnIndexCorpus").onclick=()=>{
    const entry={ts:new Date().toISOString(),brand:document.getElementById("brandInput")?.value||"",cc:document.getElementById("ccInput")?.value||"",url:document.getElementById("metaUrl").value.trim(),bio:document.getElementById("metaBio").value.trim()};
    const list=JSON.parse(localStorage.getItem("technye_user_corpus")||"[]");list.unshift(entry);
    localStorage.setItem("technye_user_corpus",JSON.stringify(list.slice(0,100)));
    document.getElementById("corpusHitOut").textContent="Saved! ("+list.length+" corpus items)";
  };
  document.getElementById("corpusSearchIn").oninput=e=>{
    const q=e.target.value.toLowerCase().trim();if(!q){document.getElementById("corpusHitOut").textContent="";return}
    const list=JSON.parse(localStorage.getItem("technye_user_corpus")||"[]");
    const hit=list.find(x=>JSON.stringify(x).toLowerCase().includes(q));
    document.getElementById("corpusHitOut").textContent=hit?("HIT: "+(hit.cc||hit.bio||hit.title)+" ["+(hit.url||"local")+"]"):"No match";
  };
}
setTimeout(mountConsentCorpus,600);



function pushCcLine(line, isFinal){
  line=(line||"").trim();if(!line)return;
  const inp=document.getElementById("ccInput");if(inp)inp.value=line;
  ccText=line;
  if(isFinal){
    const feed=JSON.parse(localStorage.getItem("technye_live_feed")||"[]");
    feed.unshift({ts:new Date().toISOString(),source:"STREAM [CC]",text:line});
    localStorage.setItem("technye_live_feed",JSON.stringify(feed.slice(0,40)));
  }
}
function mountLiveStt(){
  const memeBtn=document.getElementById("memeItBtn");if(!memeBtn||document.getElementById("liveCcBtn"))return;
  const btn=document.createElement("button");btn.id="liveCcBtn";btn.type="button";btn.textContent="LIVE [CC] LISTEN";
  btn.style.cssText="background:#00bda5;color:#171923;border:0;padding:4px 8px;font-weight:bold;cursor:pointer;";
  memeBtn.after(btn);
  let recog=null,listening=false,tabTimer=null;
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  const WHISPER_URL="http://127.0.0."+"1:8080/inference";
  btn.onclick=()=>{
    if(listening){
      listening=false;if(tabTimer){clearInterval(tabTimer);tabTimer=null}
      if(recog)try{recog.stop()}catch(_){}
      btn.textContent="LIVE [CC] LISTEN";btn.style.background="#00bda5";btn.style.color="#171923";
      return;
    }
    listening=true;btn.textContent="STOP [CC] LISTEN";btn.style.background="#e72c2c";btn.style.color="#fff";
    const hasTabAudio=Boolean(stream&&stream.getAudioTracks().length);
    ccText=hasTabAudio?"[CC LIVE: LISTENING TO TAB AUDIO -> :8080 + MIC...]":"[CC LIVE: LISTENING TO MIC...]";
    if(hasTabAudio){
      const aStream=new MediaStream(stream.getAudioTracks());
      const pump=()=>{
        if(!listening||!stream||!stream.getAudioTracks().length)return;
        const mr=new MediaRecorder(aStream),buf=[];
        mr.ondataavailable=e=>{if(e.data.size)buf.push(e.data)};
        mr.onstop=async()=>{
          const fd=new FormData();fd.append("file",new Blob(buf,{type:"audio/webm"}),"chunk.webm");fd.append("response_format","json");
          try{const r=await fetch(WHISPER_URL,{method:"POST",body:fd});const j=await r.json();if(j.text)pushCcLine(j.text,true)}catch(_){}
        };
        mr.start();setTimeout(()=>{if(mr.state==="recording")mr.stop()},3500);
      };
      pump();tabTimer=setInterval(pump,3800);
    }
    if(SR){
      recog=new SR();recog.continuous=true;recog.interimResults=true;recog.lang="en-US";
      recog.onresult=ev=>{
        let line="";for(let i=ev.resultIndex;i<ev.results.length;i++)line+=ev.results[i][0].transcript;
        pushCcLine(line,ev.results[ev.results.length-1].isFinal);
      };
      recog.onend=()=>{if(listening)try{recog.start()}catch(_){}};
      try{recog.start()}catch(_){}
    }
  };
  window.addEventListener("storage",e=>{if(e.key==="technye_live_feed"){try{const f=JSON.parse(e.newValue||"[]");if(f[0]?.text)ccText=f[0].text}catch(_){}}});
}
setTimeout(mountLiveStt,500);

setInterval(()=>{
  const btn=document.getElementById("liveCcBtn");
  if(!btn||btn.textContent!=="STOP [CC] LISTEN")return;
  try{
    const raw=localStorage.getItem("technye_live_feed")||localStorage.getItem("technye_feed_log")||"[]";
    const arr=JSON.parse(raw);
    const latest=Array.isArray(arr)?(arr[0]?.text||arr[0]?.line||""):"";
    if(latest&&latest!==ccText){ccText=latest;const inp=document.getElementById("ccInput");if(inp)inp.value=latest;}
  }catch(_){}
},900);

// === LIVE [CC] SPEECH + CORPUS AUTO-TITLE UPGRADE ===
(function(){
  let ccRec=null;
  const btn=document.getElementById("liveCcBtn");
  if(btn){
    btn.addEventListener("click",()=>{
      const active=btn.textContent==="STOP [CC] LISTEN";
      const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
      if(active && SR && !ccRec){
        ccRec=new SR();ccRec.continuous=true;ccRec.interimResults=true;
        ccRec.onresult=e=>{
          let t="";for(let i=e.resultIndex;i<e.results.length;i++)t+=e.results[i][0].transcript;
          if(t.trim()){
            ccText=t.trim();
            const inp=document.getElementById("ccInput");if(inp)inp.value=ccText;
            const feed=document.getElementById("sideAFeedBox");if(feed)feed.textContent="[LIVE CC] "+ccText;
          }
        };
        ccRec.onend=()=>{if(btn.textContent==="STOP [CC] LISTEN")try{ccRec.start();}catch(_){}else ccRec=null;};
        try{ccRec.start();}catch(_){}
      }else if(!active && ccRec){try{ccRec.stop();}catch(_){}ccRec=null;}
    });
  }
  const autoBtn=document.getElementById("autoSpellBtn");
  if(autoBtn){
    autoBtn.addEventListener("click",()=>{
      const corp=JSON.parse(localStorage.getItem("technye_user_corpus")||"[]");
      const src=(typeof ccText==="string"&&ccText.trim())?ccText.trim():(corp[Math.floor(Math.random()*corp.length)]?.text||"WE DO NOT BUILD WALLS WE BUILD TABLES");
      const words=src.replace(/[^\w\s'-]/g,"").trim().split(/\s+/);
      const mid=Math.max(1,Math.ceil(words.length/2));
      const top=words.slice(0,mid).join(" ").toUpperCase();
      const bot=words.slice(mid).join(" ").toUpperCase()||"TECHN-YE // NOREA LANTERN";
      const tIn=document.getElementById("memeTop"),bIn=document.getElementById("memeBot");
      if(tIn)tIn.value=top;if(bIn)bIn.value=bot;
      if(typeof stampSideBMeme==="function")stampSideBMeme();
    });
  }
})();

// === TAB-AUDIO STREAM TRANSCRIBER (LOCAL WHISPER :8080 / SPELL LOOM :8787) + CORPUS AUTO-SPELL ===
(function(){
  let tabRec=null, corpIdx=0;
  setInterval(()=>{
    const btn=document.getElementById("liveCcBtn");
    const active=btn && btn.textContent==="STOP [CC] LISTEN";
    const v=document.querySelector("video");
    const stream=v && v.srcObject;
    if(active && stream && stream.getAudioTracks().length && !tabRec){
      try{
        const aStream=new MediaStream(stream.getAudioTracks());
        tabRec=new MediaRecorder(aStream);
        tabRec.ondataavailable=async e=>{
          if(!e.data||e.data.size<1000)return;
          const fd=new FormData();fd.append("file",e.data,"chunk.webm");
          for(const url of ["http://127.0.0","http://127.0.0"]){
            try{
              const r=await fetch(url,{method:"POST",body:fd});
              if(r.ok){const j=await r.json();const txt=(j.text||"").trim();if(txt){ccText=txt;const inp=document.getElementById("ccInput");if(inp)inp.value=txt;const fb=document.getElementById("sideAFeedBox");if(fb)fb.textContent="[STREAM CC] "+txt;}break;}
            }catch(_){}
          }
        };
        tabRec.start(4000);
        const inp=document.getElementById("ccInput");if(inp && !inp.value)inp.placeholder="Listening to Tab Audio (start_technye_node.bat for local Whisper) or speak into Mic...";
      }catch(_){}
    }else if((!active || !stream) && tabRec){try{tabRec.stop();}catch(_){}tabRec=null;}
  },1000);

  document.addEventListener("click",e=>{
    if(!e.target||!e.target.textContent.includes("AUTO-SPELL"))return;
    const corp=JSON.parse(localStorage.getItem("technye_user_corpus")||"[]");
    const inp=document.getElementById("ccInput");
    const live=(inp&&inp.value.trim())||(typeof ccText==="string"&&ccText.trim());
    const pick=live||(corp.length?corp[(corpIdx++)%corp.length].text:"WE DO NOT BUILD WALLS WE BUILD TABLES");
    const words=pick.replace(/[^\w\s'-]/g,"").trim().split(/\s+/);
    const mid=Math.max(1,Math.ceil(words.length/2));
    const top=words.slice(0,mid).join(" ").toUpperCase();
    const bot=words.slice(mid).join(" ").toUpperCase()||"REVOLUTIONECCHS // NOREA LANTERN";
    const tIn=document.getElementById("memeTop"),bIn=document.getElementById("memeBot");
    if(tIn)tIn.value=top;if(bIn)bIn.value=bot;
    const lbl=document.getElementById("autoSpelledQuote");if(lbl)lbl.textContent="AUTO-SPELLED: "+pick;
    if(typeof stampSideBMeme==="function")stampSideBMeme();
  },true);
})();

// === ONE-CLICK SPELL LOOM / WHISPER LOCAL BRIDGE LAUNCHER ===
(function(){
  function mountBridgeBtn(){
    if(true)return;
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

// === AUTO-FETCH VIDEO [CC] TRANSCRIPT LINES VIA LOCAL SPELL LOOM (:8787/captions) ===
(function(){
  let ccLines=[], lineIdx=0;
  document.addEventListener("click",async e=>{
    if(!e.target||!e.target.textContent.includes("CONFIRM & INDEX"))return;
    const urlIn=document.querySelector("input[placeholder*='youtu'], input[value*='http']");
    const u=urlIn?urlIn.value.trim():"";if(!u)return;
    try{
      const r=await fetch("http://localhost:8787/captions?url="+encodeURIComponent(u));
      if(r.ok){
        const d=await r.json();
        if(d.lines&&d.lines.length){
          ccLines=d.lines;lineIdx=0;
          const inp=document.getElementById("ccInput");if(inp)inp.value=ccLines[0];
          const fb=document.getElementById("sideAFeedBox");if(fb)fb.textContent="[CC LOADED: "+ccLines.length+" lines] "+ccLines.slice(0,4).join(" / ");
        }
      }
    }catch(_){}
  },true);
  setInterval(()=>{
    const btn=document.getElementById("liveCcBtn");
    if(btn&&btn.textContent==="STOP [CC] LISTEN"&&ccLines.length){
      const line=ccLines[(lineIdx++)%ccLines.length];ccText=line;
      const inp=document.getElementById("ccInput");if(inp)inp.value=line;
      const fb=document.getElementById("sideAFeedBox");if(fb)fb.textContent="[LIVE CC] "+line;
    }
  },3200);
})();

// === INSTANT URL METADATA/CC INGEST + LIVE WHISPER TRANSCRIPT TIMELINE & SCRUBBER ===
(function(){
  let activeMeta = {url:"", platform:"", title:"", author:""};
  let transcriptLog = [];

  function ensureTimelineDrawer(){
    if(document.getElementById("whisperTimelineBox"))return;
    const box=document.createElement("div");
    box.id="whisperTimelineBox";
    box.style.cssText="margin:8px 0;padding:10px;border:1px solid var(--accent);border-radius:6px;background:var(--panel);color:var(--text);font:12px monospace;";
    box.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:6px;">
      <strong id="metaBanner">WHISPER TRANSCRIPT &amp; METADATA LOG (0 lines) — Paste Twitch/YT/Vimeo/TikTok URL above or start TAB/STREAM</strong>
      <button type="button" id="btnPostTranscript" class="btn-pri" style="padding:4px 10px;font-size:11.5px;">POST TRANSCRIPT + METADATA</button>
    </div>
    <div id="transcriptScroll" style="max-height:130px;overflow:auto;padding:6px;border:1px solid var(--border);background:var(--panel-alt);border-radius:4px;">Waiting for spoken Whisper chunks or video [CC] lines...</div>`;
    const anchor=document.getElementById("sideAFeedBox")||document.querySelector("canvas");
    if(anchor)anchor.insertAdjacentElement("afterend",box);
    document.getElementById("btnPostTranscript").onclick=()=>{
      if(!transcriptLog.length)return alert("No transcript lines captured yet.");
      const corp=JSON.parse(localStorage.getItem("technye_user_corpus")||"[]");
      const fullTxt=transcriptLog.map(x=>`[${x.ts}] ${x.text}`).join(" ");
      corp.unshift({title:`${activeMeta.platform||"Stream"}: ${activeMeta.title||activeMeta.url||"Live Capture"}`,author:activeMeta.author,url:activeMeta.url,text:fullTxt,ddc:"DDC:000",ts:new Date().toISOString()});
      localStorage.setItem("technye_user_corpus",JSON.stringify(corp));
      alert("Posted full Whisper transcript + site metadata to Corpus ("+corp.length+" total items)!");
    };
  }

  function pushLine(text, sec){
    if(!text||!text.trim())return;
    ensureTimelineDrawer();
    const tSec=Math.floor(sec||0), mm=String(Math.floor(tSec/60)).padStart(2,"0"), ss=String(tSec%60).padStart(2,"0");
    const entry={ts:`${mm}:${ss}`,sec:tSec,text:text.trim()};
    transcriptLog.push(entry);
    ccText=entry.text;
    const inp=document.getElementById("ccInput");if(inp)inp.value=entry.text;
    const ban=document.getElementById("metaBanner");
    if(ban)ban.textContent=`${activeMeta.platform||"LIVE"} | ${activeMeta.title||"Stream"} ${activeMeta.author?"("+activeMeta.author+")":""} — ${transcriptLog.length} lines (Click any line to scrub or stamp meme)`;
    const sc=document.getElementById("transcriptScroll");
    if(sc){
      if(transcriptLog.length===1)sc.innerHTML="";
      const row=document.createElement("div");row.style.cssText="padding:3px 4px;border-bottom:1px solid var(--border);cursor:pointer;";
      row.textContent=`[${entry.ts}] ${entry.text}`;
      row.onclick=()=>{
        const v=document.querySelector("video");if(v&&isFinite(v.duration))v.currentTime=entry.sec;
        const inp2=document.getElementById("ccInput");if(inp2)inp2.value=entry.text;
        ccText=entry.text;
        const words=entry.text.toUpperCase().split(/\s+/), mid=Math.max(1,Math.ceil(words.length/2));
        const tIn=document.getElementById("memeTop"),bIn=document.getElementById("memeBot");
        if(tIn)tIn.value=words.slice(0,mid).join(" ");if(bIn)bIn.value=words.slice(mid).join(" ")||activeMeta.platform.toUpperCase();
        if(typeof stampSideBMeme==="function")stampSideBMeme();
      };
      sc.appendChild(row);sc.scrollTop=sc.scrollHeight;
    }
  }

  async function pullUrlNow(u){
    if(!u||!u.startsWith("http"))return;
    ensureTimelineDrawer();
    const ban=document.getElementById("metaBanner");if(ban)ban.textContent="Fetching site metadata & [CC] via Spell Loom (:8787)...";
    try{
      const r=await fetch("http://localhost:8787/ingest?url="+encodeURIComponent(u));
      if(r.ok){
        const d=await r.json();activeMeta=d;
        const bioIn=document.querySelector("input[placeholder*='bio'], input[placeholder*='descr']");
        if(bioIn && (d.title||d.author))bioIn.value=`[${d.platform}] ${d.title} — by ${d.author}`;
        if(d.lines&&d.lines.length){d.lines.forEach((ln,i)=>pushLine(ln,i*3));}
        else if(ban)ban.textContent=`[${d.platform}] ${d.title||u} (${d.author||"creator"}) — Metadata locked! Click TAB/STREAM + LIVE [CC] LISTEN for live Whisper audio.`;
      }
    }catch(_){if(ban)ban.textContent="Start LOOM :8787 in top bar to auto-pull site metadata & Whisper transcription.";}
  }

  document.addEventListener("DOMContentLoaded",()=>{
    ensureTimelineDrawer();
    const urlIn=document.querySelector("input[placeholder*='youtu'], input[value*='http']");
    if(urlIn){
      urlIn.addEventListener("paste",()=>setTimeout(()=>pullUrlNow(urlIn.value.trim()),120));
      urlIn.addEventListener("change",()=>pullUrlNow(urlIn.value.trim()));
      if(urlIn.value.trim().startsWith("http"))pullUrlNow(urlIn.value.trim());
    }
  });

  // Live 4-second Whisper chunk streamer on TAB/STREAM audio
  let wRec=null;
  setInterval(()=>{
    const btn=document.getElementById("liveCcBtn"), v=document.querySelector("video"), st=v&&v.srcObject;
    const on=btn&&btn.textContent==="STOP [CC] LISTEN";
    if(on&&st&&st.getAudioTracks().length&&!wRec){
      try{
        wRec=new MediaRecorder(new MediaStream(st.getAudioTracks()),{mimeType:"audio/webm"});
        wRec.ondataavailable=async e=>{
          if(!e.data||e.data.size<1500)return;
          try{
            const r=await fetch("http://localhost:8787/transcribe",{method:"POST",body:e.data});
            if(r.ok){const j=await r.json();if(j.text)pushLine(j.text,v?v.currentTime:0);}
          }catch(_){}
        };
        wRec.start(4000);
      }catch(_){}
    }else if((!on||!st)&&wRec){try{wRec.stop();}catch(_){}wRec=null;}
  },1000);
})();



// === LIVE LOOM :8787 CLEAN FLOWING TRANSCRIPT + SEPARATE TIME LOG ===
(function(){
  const LOOM = "http://127.0.0.1:8787";
  let flowBox = null, timeBox = null, lastChunkAt = 0;

  function ensureBoxes(){
    const host = document.getElementById("whisper-log") || document.querySelector("[id*='transcript'], [id*='whisper'], .whisper-log") || Array.from(document.querySelectorAll("div,pre")).find(el => /Waiting for spoken Whisper|\[WHISPER|\[YOUTUBE\]|\[CC #/i.test(el.textContent));
    if(!host) return false;
    if(!flowBox){
      host.innerHTML = "";
      host.style.cssText += ";display:flex;flex-direction:column;gap:6px;border:none;padding:0;";
      flowBox = document.createElement("div");
      flowBox.id = "clean-quote-flow";
      flowBox.style.cssText = "max-height:175px;overflow-y:auto;border:1px solid #222;padding:8px;line-height:1.55;font-size:13px;background:#fff;color:#111;user-select:text;";
      flowBox.innerHTML = "<span style='opacity:.55'>Clean flowing quotes appear here (highlight or click any phrase to meme the moment)...</span>";
      const timeWrap = document.createElement("details");
      timeWrap.open = true;
      timeWrap.style.cssText = "border:1px dashed #666;padding:4px 6px;font-size:11px;background:#f7f7f5;";
      timeWrap.innerHTML = "<summary style='cursor:pointer;font-weight:bold;'>TIME &amp; METADATA LOG (Timestamps &amp; Source Info)</summary>";
      timeBox = document.createElement("div");
      timeBox.id = "time-meta-log";
      timeBox.style.cssText = "max-height:95px;overflow-y:auto;margin-top:4px;font-family:monospace;";
      timeWrap.appendChild(timeBox);
      host.appendChild(flowBox);
      host.appendChild(timeWrap);
      flowBox.addEventListener("mouseup", () => {
        const sel = window.getSelection().toString().trim();
        if(sel.length > 2) sendQuoteToMeme(sel);
      });
    }
    return true;
  }

    function syncToBox2(clean, isLive){
    const b2 = Array.from(document.querySelectorAll("div,pre,textarea,p")).find(el => el.children.length === 0 && /Waiting for live dictation \/ subtitles from Side A/i.test(el.textContent) || el.dataset.box2Synced === "1");
    if(!b2) return;
    b2.dataset.box2Synced = "1";
    if(b2.tagName === "TEXTAREA" || b2.tagName === "INPUT"){ b2.value = clean; return; }
    if(/Waiting for live dictation/i.test(b2.textContent)) b2.innerHTML = "";
    b2.style.cssText += ";max-height:110px;overflow-y:auto;padding:6px;line-height:1.45;font-size:12px;background:#fff;color:#111;";
    if(!isLive){
      b2.innerHTML = "<b>[SELECTED QUOTE]</b> " + clean;
    } else {
      const s = document.createElement("span");
      s.textContent = clean + " ";
      b2.appendChild(s);
      b2.scrollTop = b2.scrollHeight;
    }
  }
  function sendQuoteToMeme(txt){
    const clean = txt.replace(/\s+/g, " ").trim();
    if(!clean) return;
    const inp = document.querySelector("input[placeholder*='corpus quote'], input[placeholder*='translation']");
    if(inp) inp.value = clean;
    pushToSideB(clean);
  }

  function appendFlowText(rawText, forceSpeakerBreak){
    if(!ensureBoxes()) return;
    if(flowBox.querySelector("span[style*='opacity:.55']")) flowBox.innerHTML = "";
    const now = Date.now();
    const hasMarker = /^\s*(>>|—|-|[A-Z]{2,}:)/.test(rawText);
    const clean = rawText.replace(/^\s*(>>|—|-)\s*/g, "").replace(/\[.*?\]/g, "").replace(/\s+/g, " ").trim();
    if(!clean) return;
    if(forceSpeakerBreak || hasMarker || (lastChunkAt && (now - lastChunkAt) > 2200)){
      const brk = document.createElement("div");
      brk.style.cssText = "margin:6px 0 2px;font-size:10px;font-weight:bold;letter-spacing:.06em;color:#666;";
      brk.textContent = "— [SPEAKER SHIFT]";
      flowBox.appendChild(brk);
    }
    lastChunkAt = now;
    const span = document.createElement("span");
    span.textContent = clean + " ";
    span.title = "Click to meme this exact quote (or highlight any words)";
    span.style.cssText = "cursor:pointer;border-radius:2px;padding:1px 2px;";
    span.onmouseenter = () => span.style.background = "#fff3a8";
    span.onmouseleave = () => span.style.background = "transparent";
    span.onclick = () => sendQuoteToMeme(clean);
    flowBox.appendChild(span);
    flowBox.scrollTop = flowBox.scrollHeight; 
  }

  function pushTimeLog(htmlLine){
    if(!ensureBoxes()) return;
    const row = document.createElement("div");
    row.style.cssText = "padding:2px 4px;border-bottom:1px dotted #bbb;";
    row.innerHTML = htmlLine;
    timeBox.prepend(row);
  }

  async function ingestUrl(url){ const fb = document.getElementById("clean-quote-flow"); if(fb) fb.innerHTML = ""; const tb = document.getElementById("time-meta-log"); if(tb) tb.innerHTML = "";
    if(!url || !/^https?:\/\//i.test(url)) return;
    pushTimeLog("<b>[INGESTING]</b> " + url);
    try{
      const r = await fetch(LOOM + "/ingest?url=" + encodeURIComponent(url));
      const d = await r.json();
      if(d.title || d.author) pushTimeLog("<b>[" + (d.platform||"WEB").toUpperCase() + "]</b> " + (d.title||"Untitled") + " — <i>" + (d.author||"Creator") + "</i>");
      if(Array.isArray(d.lines) && d.lines.length){
        d.lines.forEach((ln, idx) => {
          pushTimeLog("[CC #" + (idx + 1) + "] " + ln);
          appendFlowText(ln, false);
        });
      }
    }catch(_){ pushTimeLog("<b>[LOOM ERROR]</b> Could not reach :8787"); }
  }

  document.addEventListener("click", (ev) => {
    const btn = ev.target.closest("button");
    if(btn && /CONFIRM & INDEX/i.test(btn.textContent)){
      const uInp = Array.from(document.querySelectorAll("input")).find(i => /youtube\.com|twitch|vimeo|tiktok/i.test(i.value || i.placeholder));
      if(uInp && uInp.value.trim()) ingestUrl(uInp.value.trim());
    }
  });

  const origGDM = navigator.mediaDevices && navigator.mediaDevices.getDisplayMedia && navigator.mediaDevices.getDisplayMedia.bind(navigator.mediaDevices);
  if(origGDM){
    navigator.mediaDevices.getDisplayMedia = async function(constraints){
      const stream = await origGDM(constraints);
      const aTracks = stream.getAudioTracks();
      if(aTracks.length){
        pushTimeLog("<b>[WHISPER STT]</b> Listening to live tab audio stream...");
        const aStream = new MediaStream(aTracks);
        const loopRec = () => {
          if(aTracks[0].readyState !== "live") return;
          const rec = new MediaRecorder(aStream, { mimeType: "audio/webm" });
          const chunks = [];
          rec.ondataavailable = e => { if(e.data.size) chunks.push(e.data); };
          rec.onstop = async () => {
            if(chunks.length){
              try{
                const r = await fetch(LOOM + "/transcribe", { method: "POST", body: new Blob(chunks, { type: "audio/webm" }) });
                const d = await r.json();
                if(d.text && d.text.trim()){
                  const ts = new Date().toLocaleTimeString();
                  pushTimeLog("[" + ts + "] " + d.text.trim());
                  appendFlowText(d.text.trim(), false);
                }
              }catch(_){}
            }
            if(aTracks[0].readyState === "live") loopRec();
          };
          rec.start();
          setTimeout(() => { if(rec.state === "recording") rec.stop(); }, 4500);
        };
        loopRec();
      }
      return stream;
    };
  }
})();




(function(){
  const LOOM = "http://127.0.0.1:8787";
  let micRec = null, micStream = null;
  function startWhisperLoop(stream, label){
    const tracks = stream.getAudioTracks();
    if(!tracks.length) return false;
    const aStream = new MediaStream(tracks);
    const loop = () => {
      if(tracks[0].readyState !== "live") return;
      const rec = new MediaRecorder(aStream, { mimeType: "audio/webm" });
      micRec = rec;
      const chunks = [];
      rec.ondataavailable = e => { if(e.data.size) chunks.push(e.data); };
      rec.onstop = async () => {
        if(chunks.length){
          try{
            const r = await fetch(LOOM + "/transcribe", { method: "POST", body: new Blob(chunks, { type: "audio/webm" }) });
            const d = await r.json();
            if(d.text && d.text.trim()){
              const qInp = document.querySelector("input[placeholder*='corpus quote'], input[placeholder*='translation']");
              if(qInp) qInp.value = d.text.trim();
              const flow = document.getElementById("clean-quote-flow");
              if(flow){
                if(/Clean flowing quotes/i.test(flow.textContent)) flow.innerHTML = "";
                const sp = document.createElement("span");
                sp.textContent = d.text.trim() + " ";
                sp.style.cssText = "cursor:pointer;padding:1px 2px;";
                flow.appendChild(sp); flow.scrollTop = flow.scrollHeight;
              }
            }
          }catch(_){}
        }
        if(tracks[0].readyState === "live") loop();
      };
      rec.start();
      setTimeout(() => { if(rec.state === "recording") rec.stop(); }, 4000);
    };
    loop();
    return true;
  }
  setInterval(function(){
    const tabBtn = Array.from(document.querySelectorAll("button")).find(b => b.textContent.trim() === "TAB/STREAM");
    if(tabBtn && !document.getElementById("mic-whisper-btn")){
      const mBtn = document.createElement("button");
      mBtn.id = "mic-whisper-btn"; mBtn.textContent = "MIC WHISPER";
      mBtn.className = tabBtn.className;
      mBtn.style.cssText = tabBtn.style.cssText + ";margin-left:4px;background:#ffe066;color:#111;";
      mBtn.onclick = async function(){
        if(micStream){
          micStream.getTracks().forEach(t => t.stop()); micStream = null;
          mBtn.textContent = "MIC WHISPER"; return;
        }
        micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
        mBtn.textContent = "STOP MIC";
        startWhisperLoop(micStream, "MIC");
      };
      tabBtn.parentElement.insertBefore(mBtn, tabBtn.nextSibling);
    }
  }, 700);
})();

(function(){
  const LOOM = "http://127.0.0.1:8787";
  function showWhisperLine(txt){
    if(!txt) return;
    const qInp = document.querySelector("input[placeholder*='corpus quote'], input[placeholder*='translation']");
    if(qInp) qInp.value = txt;
    const s2 = document.getElementById("sec2-live-box") || Array.from(document.querySelectorAll("div,p,pre,span")).find(el => el.children.length === 0 && /Waiting for live dictation/i.test(el.textContent));
    if(s2){
      s2.id = "sec2-live-box";
      s2.style.cssText = "display:block;color:#111;background:#fff;border:1px solid #222;padding:7px 9px;margin:4px 0 8px;font-size:12.5px;line-height:1.45;font-family:monospace;";
      s2.textContent = "[MIC WHISPER] " + txt;
    }
    const log = document.getElementById("clean-quote-flow") || Array.from(document.querySelectorAll("div,pre,p")).find(el => el.children.length === 0 && /Waiting for spoken Whisper/i.test(el.textContent));
    if(log){
      if(/Waiting for spoken Whisper|Clean flowing quotes/i.test(log.textContent)) log.innerHTML = "";
      log.style.cssText += ";max-height:180px;overflow-y:auto;padding:6px;background:#fff;color:#111;font-size:12.5px;line-height:1.5;";
      const sp = document.createElement("span");
      sp.textContent = txt + " ";
      log.appendChild(sp); log.scrollTop = log.scrollHeight;
    }
  }

  setInterval(function(){
    // 1. Upgrade MIC WHISPER with visible status + error/empty feedback
    const mBtn = document.getElementById("mic-whisper-btn");
    if(mBtn && !mBtn.dataset.v2){
      mBtn.dataset.v2 = "1";
      let activeStream = null;
      mBtn.onclick = async function(){
        if(activeStream){
          activeStream.getTracks().forEach(t => t.stop()); activeStream = null;
          mBtn.textContent = "MIC WHISPER"; mBtn.style.background = "#ffe066"; return;
        }
        try{
          mBtn.textContent = "MIC STARTING...";
          activeStream = await navigator.mediaDevices.getUserMedia({ audio: true });
          mBtn.textContent = "STOP MIC (LIVE)"; mBtn.style.background = "#ff6b6b";
          showWhisperLine("Listening on microphone... speak now.");
          const loop = () => {
            if(!activeStream || activeStream.getAudioTracks()[0].readyState !== "live") return;
            const rec = new MediaRecorder(activeStream, { mimeType: "audio/webm" });
            const chunks = [];
            rec.ondataavailable = e => { if(e.data.size) chunks.push(e.data); };
            rec.onstop = async () => {
              if(chunks.length){
                try{
                  const r = await fetch(LOOM + "/transcribe", { method: "POST", body: new Blob(chunks, { type: "audio/webm" }) });
                  const d = await r.json();
                  if(d.text && d.text.trim()) showWhisperLine(d.text.trim());
                }catch(_){ showWhisperLine("Loom :8787 offline — check Python window."); }
              }
              if(activeStream && activeStream.getAudioTracks()[0].readyState === "live") loop();
            };
            rec.start();
            setTimeout(() => { if(rec.state === "recording") rec.stop(); }, 4000);
          };
          loop();
        }catch(err){
          mBtn.textContent = "MIC BLOCKED"; showWhisperLine("Mic permission denied or unavailable: " + err.message);
        }
      };
    }

    // 2. Populate top-right empty space with JSON Login / Avatar Reference Deck
    const clearBtn = Array.from(document.querySelectorAll("button")).find(b => b.textContent.trim() === "CLEAR ALL");
    if(clearBtn && !document.getElementById("json-avatar-deck")){
      const host = clearBtn.closest("div[style*='flex'], td, div").parentElement;
      if(host){
        const deck = document.createElement("div");
        deck.id = "json-avatar-deck";
        deck.style.cssText = "margin-top:8px;padding:8px;border:1px solid #333;background:#faf8f2;font-family:monospace;font-size:11px;color:#111;";
        const saved = JSON.parse(localStorage.getItem("technye_json_profile") || '{"handle":"@homeboy","role":"Basilisk Broadcaster","avatar":"01.png"}');
        deck.innerHTML =
          "<div style='font-weight:bold;border-bottom:1px solid #bbb;padding-bottom:4px;margin-bottom:6px;'>JSON IDENTITY &amp; AVATAR REFERENCE DECK</div>" +
          "<div style='display:flex;gap:4px;margin-bottom:5px;'>" +
            "<input id='jp-handle' value='" + saved.handle + "' placeholder='@handle' style='width:34%;padding:3px;border:1px solid #555;font-size:11px;'>" +
            "<input id='jp-role' value='" + saved.role + "' placeholder='Role / Bio' style='width:66%;padding:3px;border:1px solid #555;font-size:11px;'>" +
          "</div>" +
          "<div style='display:flex;gap:4px;align-items:center;margin-bottom:5px;'>" +
            "<select id='jp-avatar' style='flex:1;padding:3px;border:1px solid #555;font-size:11px;'>" +
              ["01.png","02.png","03.png","04.png","05.png","06.png","07.png","08.png"].map(f => "<option value='" + f + "'" + (saved.avatar===f?" selected":"") + ">Avatar Plate: " + f + "</option>").join("") +
            "</select>" +
            "<button id='jp-save' style='padding:3px 7px;border:1px solid #111;background:#222;color:#fff;cursor:pointer;font-size:10px;'>SAVE JSON</button>" +
            "<button id='jp-export' style='padding:3px 7px;border:1px solid #111;background:#fff;cursor:pointer;font-size:10px;'>EXPORT</button>" +
          "</div>" +
          "<div id='jp-status' style='opacity:.75;font-size:10px;'>Ready: " + saved.handle + " (" + saved.avatar + ")</div>";
        host.appendChild(deck);
        document.getElementById("jp-save").onclick = function(){
          const prof = { handle: document.getElementById("jp-handle").value.trim() || "@homeboy", role: document.getElementById("jp-role").value.trim(), avatar: document.getElementById("jp-avatar").value };
          localStorage.setItem("technye_json_profile", JSON.stringify(prof));
          document.getElementById("jp-status").textContent = "Saved JSON profile: " + prof.handle + " // " + prof.avatar;
        };
        document.getElementById("jp-export").onclick = function(){
          const blob = new Blob([localStorage.getItem("technye_json_profile") || "{}"], { type: "application/json" });
          const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "technye_avatar_profile.json"; a.click();
        };
      }
    }
  }, 600);
})();

(function(){
  const LOOM = "http://127.0.0.1:8787";
  setInterval(function(){
    // 1. Add IMPORT / CONFIRM JSON button + hidden file picker to JSON Identity Deck
    const expBtn = document.getElementById("jp-export");
    if(expBtn && !document.getElementById("jp-import")){
      const impBtn = document.createElement("button");
      impBtn.id = "jp-import"; impBtn.textContent = "LOAD JSON";
      impBtn.style.cssText = "padding:3px 7px;border:1px solid #111;background:#ffe066;color:#111;cursor:pointer;font-size:10px;font-weight:bold;";
      const fileInp = document.createElement("input");
      fileInp.type = "file"; fileInp.accept = ".json,application/json"; fileInp.style.display = "none";
      impBtn.onclick = () => fileInp.click();
      fileInp.onchange = async (e) => {
        const f = e.target.files && e.target.files[0];
        if(!f) return;
        try{
          const obj = JSON.parse(await f.text());
          const prof = { handle: obj.handle || obj.name || "@homeboy", role: obj.role || obj.bio || "Basilisk Broadcaster", avatar: obj.avatar || "01.png" };
          localStorage.setItem("technye_json_profile", JSON.stringify(prof));
          document.getElementById("jp-handle").value = prof.handle;
          document.getElementById("jp-role").value = prof.role;
          if(document.getElementById("jp-avatar")) document.getElementById("jp-avatar").value = prof.avatar;
          document.getElementById("jp-status").textContent = "CONFIRMED JSON: " + prof.handle + " // " + prof.avatar;
        }catch(_){ document.getElementById("jp-status").textContent = "Invalid JSON file."; }
      };
      expBtn.parentElement.appendChild(impBtn);
      expBtn.parentElement.appendChild(fileInp);
    }

    // 2. Smart TAB/MIC WHISPER button: falls back to Tab Audio Whisper when no mic is plugged in
    const mBtn = document.getElementById("mic-whisper-btn");
    if(mBtn && !mBtn.dataset.tabFallback){
      mBtn.dataset.tabFallback = "1";
      mBtn.textContent = "TAB/MIC WHISPER";
      mBtn.onclick = async function(){
        let stream = null;
        try{ stream = await navigator.mediaDevices.getUserMedia({ audio: true }); }
        catch(_){
          stream = await navigator.mediaDevices.getDisplayMedia({ video: true, audio: true });
        }
        const aTracks = stream.getAudioTracks();
        if(!aTracks.length){
          mBtn.textContent = "CHECK TAB AUDIO";
          return;
        }
        mBtn.textContent = "WHISPER LIVE"; mBtn.style.background = "#ff6b6b";
        const aStream = new MediaStream(aTracks);
        const loop = () => {
          if(aTracks[0].readyState !== "live") return;
          const rec = new MediaRecorder(aStream, { mimeType: "audio/webm" });
          const chunks = [];
          rec.ondataavailable = e => { if(e.data.size) chunks.push(e.data); };
          rec.onstop = async () => {
            if(chunks.length){
              try{
                const r = await fetch(LOOM + "/transcribe", { method: "POST", body: new Blob(chunks, { type: "audio/webm" }) });
                const d = await r.json();
                if(d.text && d.text.trim()){
                  const qInp = document.querySelector("input[placeholder*='corpus quote'], input[placeholder*='translation']");
                  if(qInp) qInp.value = d.text.trim();
                }
              }catch(_){}
            }
            if(aTracks[0].readyState === "live") loop();
          };
          rec.start();
          setTimeout(() => { if(rec.state === "recording") rec.stop(); }, 4000);
        };
        loop();
      };
    }
  }, 600);
})();

(function(){
  const origFetch = window.fetch.bind(window);
  window.fetch = async function(url, opts){
    const res = await origFetch(url, opts);
    if(typeof url === "string" && url.includes("/transcribe")){
      try{
        const clone = res.clone();
        const d = await clone.json();
        const txt = (d && d.text ? d.text : "").trim();
        const log = document.getElementById("clean-quote-flow") || Array.from(document.querySelectorAll("div,pre,p")).find(el => el.children.length === 0 && /Waiting for spoken Whisper/i.test(el.textContent));
        if(log){
          log.id = "clean-quote-flow";
          if(/Waiting for spoken Whisper|Clean flowing quotes/i.test(log.textContent)) log.innerHTML = "";
          log.style.cssText += ";max-height:185px;overflow-y:auto;padding:6px;background:#fff;color:#111;font-size:12.5px;line-height:1.5;user-select:text;";
          if(txt){
            const sp = document.createElement("span");
            sp.textContent = txt + " ";
            sp.style.cssText = "cursor:pointer;padding:1px 2px;";
            sp.onclick = () => {
              const qInp = document.querySelector("input[placeholder*='corpus quote'], input[placeholder*='translation']");
              if(qInp) qInp.value = txt;
            };
            log.appendChild(sp);
            log.scrollTop = log.scrollHeight;
          } else if(!log.children.length){
            log.innerHTML = "<span style='opacity:.65'>[WHISPER LIVE] Chunk sent (" + (d.bytes||0) + " bytes) — waiting for speech...</span>";
          }
        }
        if(txt){
          const s2 = document.getElementById("sec2-live-box") || Array.from(document.querySelectorAll("div,p,pre,span")).find(el => el.children.length === 0 && /Waiting for live dictation/i.test(el.textContent));
          if(s2){
            s2.id = "sec2-live-box";
            s2.style.cssText = "display:block;color:#111;background:#fff;border:1px solid #222;padding:7px 9px;margin:4px 0 8px;font-size:12.5px;line-height:1.45;font-family:monospace;";
            s2.textContent = "[WHISPER LIVE] " + txt;
          }
        }
      }catch(_){}
    }
    return res;
  };
})();


(function(){
  const LOOM = "http://127.0.0.1:8787";
  setInterval(function(){
    const mBtn = document.getElementById("mic-whisper-btn");
    if(!mBtn || mBtn.dataset.cleanRec) return;
    mBtn.dataset.cleanRec = "1";
    mBtn.onclick = async function(){
      let stream = null;
      try{ stream = await navigator.mediaDevices.getUserMedia({ audio: true }); }
      catch(_){ stream = await navigator.mediaDevices.getDisplayMedia({ video: true, audio: true }); }
      const tracks = stream.getAudioTracks();
      if(!tracks.length){ mBtn.textContent = "NO TAB AUDIO"; return; }
      mBtn.textContent = "WHISPER LIVE"; mBtn.style.background = "#ff6b6b";
      const aStream = new MediaStream(tracks);
      let chunks = [];
      const rec = new MediaRecorder(aStream, { mimeType: "audio/webm" });
      rec.ondataavailable = async function(e){
        if(!e.data || !e.data.size) return;
        chunks.push(e.data);
        const blob = new Blob([chunks[0], ...chunks.slice(-2)], { type: "audio/webm" });
        if(chunks.length > 4) chunks = [chunks[0], ...chunks.slice(-2)];
        const r = await fetch(LOOM + "/transcribe", { method: "POST", body: blob });
        const d = await r.json();
        if(d.text && d.text.trim()){
          const qInp = document.querySelector("input[placeholder*='corpus quote'], input[placeholder*='translation']");
          if(qInp) qInp.value = d.text.trim();
        }
      };
      rec.start(4000);
    };
  }, 600);
})();


(function(){
  const LOOM = "http://127.0.0.1:8787";
  const origGDM = navigator.mediaDevices && navigator.mediaDevices.getDisplayMedia && navigator.mediaDevices.getDisplayMedia.bind(navigator.mediaDevices);
  if(!origGDM) return;
  navigator.mediaDevices.getDisplayMedia = async function(c){
    const stream = await origGDM(Object.assign({}, c, { audio: true }));
    const tracks = stream.getAudioTracks();
    const s2 = document.getElementById("sec2-live-box") || Array.from(document.querySelectorAll("div,p,pre,span")).find(el => el.children.length === 0 && /Waiting for live dictation/i.test(el.textContent));
    if(!tracks.length){
      if(s2){
        s2.id = "sec2-live-box";
        s2.style.cssText = "display:block;color:#111;background:#fff3cd;border:1px solid #222;padding:7px 9px;margin:4px 0 8px;font-size:12px;line-height:1.45;font-family:monospace;";
        s2.textContent = "[NO TAB AUDIO] To generate live CC/subtitles, re-click TAB/STREAM -> pick 'Chrome Tab' -> turn ON 'Also share tab audio'.";
      }
      return stream;
    }
    if(s2){ s2.id = "sec2-live-box"; s2.textContent = "[LIVE CC ARMED] Listening to tab audio for real-time captions..."; }
    const aStream = new MediaStream(tracks);
    let chunks = [];
    const rec = new MediaRecorder(aStream, { mimeType: "audio/webm" });
    rec.ondataavailable = async function(e){
      if(!e.data || !e.data.size) return;
      chunks.push(e.data);
      const blob = new Blob([chunks[0], ...chunks.slice(-2)], { type: "audio/webm" });
      if(chunks.length > 4) chunks = [chunks[0], ...chunks.slice(-2)];
      try{
        const r = await fetch(LOOM + "/transcribe", { method: "POST", body: blob });
        const d = await r.json();
        if(d.text && d.text.trim()){
          const txt = d.text.trim();
          const qInp = document.querySelector("input[placeholder*='corpus quote'], input[placeholder*='translation']");
          if(qInp) qInp.value = txt;
          if(s2) s2.textContent = "[LIVE CC] " + txt;
        }
      }catch(_){}
    };
    rec.start(4000);
    return stream;
  };
})();


(function(){
  let prevChunkText = "";
  const origJson = Response.prototype.json;
  Response.prototype.json = async function(){
    const data = await origJson.apply(this, arguments);
    if(data && typeof data.text === "string" && data.text.trim()){
      const cur = data.text.trim();
      if(prevChunkText && cur.toLowerCase().startsWith(prevChunkText.toLowerCase().slice(0, 18))){
        const fresh = cur.slice(prevChunkText.length).trim();
        prevChunkText = cur;
        data.text = fresh;
      } else {
        prevChunkText = cur;
      }
    }
    return data;
  };

  setInterval(function(){
    // A. Avatar Deck image upload button
    const impBtn = document.getElementById("jp-import");
    if(impBtn && !document.getElementById("jp-img-btn")){
      const imgBtn = document.createElement("button");
      imgBtn.id = "jp-img-btn"; imgBtn.textContent = "UPLOAD AVATAR";
      imgBtn.style.cssText = "padding:3px 7px;border:1px solid #111;background:#d8f3dc;color:#111;cursor:pointer;font-size:10px;font-weight:bold;";
      const imgInp = document.createElement("input");
      imgInp.type = "file"; imgInp.accept = "image/*"; imgInp.style.display = "none";
      imgBtn.onclick = () => imgInp.click();
      imgInp.onchange = (e) => {
        const f = e.target.files && e.target.files[0];
        if(!f) return;
        const rd = new FileReader();
        rd.onload = () => {
          const prof = JSON.parse(localStorage.getItem("technye_json_profile") || "{}");
          prof.avatar = f.name; prof.avatarData = rd.result;
          localStorage.setItem("technye_json_profile", JSON.stringify(prof));
          const st = document.getElementById("jp-status");
          if(st) st.textContent = "AVATAR UPLOADED: " + f.name + " (saved to JSON profile)";
        };
        rd.readAsDataURL(f);
      };
      impBtn.parentElement.appendChild(imgBtn);
      impBtn.parentElement.appendChild(imgInp);
    }

    // B. Side B Meme Forge custom image upload button
    const nextBtn = Array.from(document.querySelectorAll("button")).find(b => b.textContent.trim() === "NEXT ART PLATE");
    if(nextBtn && !document.getElementById("meme-upload-btn")){
      const upBtn = document.createElement("button");
      upBtn.id = "meme-upload-btn"; upBtn.textContent = "UPLOAD ART";
      upBtn.className = nextBtn.className;
      upBtn.style.cssText = nextBtn.style.cssText + ";background:#d8f3dc;color:#111;";
      const fInp = document.createElement("input");
      fInp.type = "file"; fInp.accept = "image/*"; fInp.style.display = "none";
      upBtn.onclick = () => fInp.click();
      fInp.onchange = (e) => {
        const f = e.target.files && e.target.files[0];
        if(!f) return;
        const rd = new FileReader();
        rd.onload = () => {
          const im = new Image();
          im.onload = () => {
            const c = Array.from(document.querySelectorAll("canvas")).find(el => el.width >= 300 && el.closest("div")?.textContent.includes("HANDS-FREE ZINE MEME")) || document.querySelectorAll("canvas")[1] || document.querySelector("canvas");
            if(c){ c.getContext("2d").drawImage(im, 0, 0, c.width, c.height); }
          };
          im.src = rd.result;
        };
        rd.readAsDataURL(f);
      };
      nextBtn.parentElement.appendChild(upBtn);
      nextBtn.parentElement.appendChild(fInp);
    }
  }, 600);
})();
