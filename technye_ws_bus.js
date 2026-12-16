/* ============================================================================
   TECHNYE // UNIVERSAL WEBSOCKET PASSTHROUGH & MULTI-TAB MESH BUS
   Passes BBS chat, Norea Lantern serial/LoRa telemetry, MESH drops & IRC frames
   ============================================================================ */
(function () {
  const DEFAULT_WS = localStorage.getItem("technye_ws_endpoint") || "ws://127.0.0.1:8765";
  const bc = ("BroadcastChannel" in window) ? new BroadcastChannel("technye_universal_bus") : null;
  let ws = null;
  let retryDelay = 1500;

  window.TechnyeBus = {
    endpoint: DEFAULT_WS,
    status: "LOCAL_MESH",
    listeners: [],

    onMessage(fn) {
      if (typeof fn === "function") this.listeners.push(fn);
    },

    emitLocal(packet) {
      this.listeners.forEach(fn => {
        try { fn(packet); } catch (e) {}
      });
    },

    send(type, payload, channel = "#town-square") {
      const packet = {
        proto: "TECHNYE_WS_V1",
        type,
        channel,
        ts: new Date().toISOString(),
        origin: window.location.pathname.split("/").pop() || "index.html",
        payload
      };
      if (bc) bc.postMessage(packet);
      if (ws && ws.readyState === WebSocket.OPEN) {
        ws.send(JSON.stringify(packet));
      }
      this.emitLocal(packet);
      return packet;
    },

    setEndpoint(newUrl) {
      if (!newUrl) return;
      this.endpoint = newUrl.trim();
      localStorage.setItem("technye_ws_endpoint", this.endpoint);
      if (ws) { try { ws.close(); } catch (e) {} }
      connect();
    }
  };

  if (bc) {
    bc.onmessage = (ev) => {
      if (ev.data && ev.data.proto === "TECHNYE_WS_V1") {
        window.TechnyeBus.emitLocal(ev.data);
      }
    };
  }

  function connect() {
    try {
      ws = new WebSocket(window.TechnyeBus.endpoint);
      ws.onopen = () => {
        window.TechnyeBus.status = "WS_PASSTHROUGH_LIVE";
        retryDelay = 1500;
        window.TechnyeBus.send("NODE_HELLO", { ua: navigator.platform || "web-node" });
      };
      ws.onmessage = (ev) => {
        try {
          const data = JSON.parse(ev.data);
          window.TechnyeBus.emitLocal(data);
        } catch (_) {
          window.TechnyeBus.emitLocal({
            proto: "TECHNYE_WS_V1",
            type: "RAW_IRC_OR_SERIAL",
            channel: "#norea-mesh",
            ts: new Date().toISOString(),
            payload: { text: String(ev.data) }
          });
        }
      };
      ws.onclose = () => {
        window.TechnyeBus.status = "LOCAL_MESH";
        setTimeout(connect, retryDelay);
        retryDelay = Math.min(retryDelay * 1.5, 15000);
      };
      ws.onerror = () => {
        window.TechnyeBus.status = "LOCAL_MESH";
      };
    } catch (e) {
      window.TechnyeBus.status = "LOCAL_MESH";
    }
  }

  connect();
})();
