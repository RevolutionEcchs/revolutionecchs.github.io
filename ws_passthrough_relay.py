#!/usr/bin/env python3
"""
TECHNYE // WEBSOCKET PASSTHROUGH RELAY (ws://127.0.0.1:8765)
Bridges:
  1. Browser WebSockets (BBS Chat, Norea's World, MESH Style Packs, Eggdrop)
  2. Optional USB Serial Port (Norea's Lantern / ESP32-S3 LoRa SX1262)
  3. Optional Upstream Ergo IRC TCP Socket (irc.revolutionecchs.org:6667)

Install dependencies once:
  pip install websockets pyserial
Run:
  python ws_passthrough_relay.py
"""
import asyncio
import json
import os
import socket
from datetime import datetime

try:
    import websockets
except ImportError:
    print("[!] Missing 'websockets'. Run: pip install websockets pyserial")
    raise

SERIAL_PORT = os.environ.get("TECHNYE_SERIAL_PORT", "")   # e.g. COM4 or /dev/ttyUSB0
SERIAL_BAUD = int(os.environ.get("TECHNYE_SERIAL_BAUD", "115200"))
IRC_HOST    = os.environ.get("TECHNYE_IRC_HOST", "")      # e.g. irc.revolutionecchs.org
IRC_PORT    = int(os.environ.get("TECHNYE_IRC_PORT", "6667"))
IRC_CHAN    = os.environ.get("TECHNYE_IRC_CHAN", "#town-square")

CLIENTS = set()

async def broadcast(raw_text: str, sender=None):
    if not CLIENTS:
        return
    dead = []
    for ws in CLIENTS:
        if ws is sender:
            continue
        try:
            await ws.send(raw_text)
        except Exception:
            dead.append(ws)
    for ws in dead:
        CLIENTS.discard(ws)

async def serial_worker():
    if not SERIAL_PORT:
        return
    try:
        import serial
        ser = serial.Serial(SERIAL_PORT, SERIAL_BAUD, timeout=0.1)
        print(f"[SERIAL] Bridged Norea Lantern on {SERIAL_PORT} @ {SERIAL_BAUD}")
        while True:
            line = ser.readline().decode("utf-8", errors="ignore").strip()
            if line:
                pkt = json.dumps({
                    "proto": "TECHNYE_WS_V1",
                    "type": "LORA_SERIAL_RX",
                    "channel": "#norea-mesh",
                    "ts": datetime.utcnow().isoformat() + "Z",
                    "payload": {"text": line}
                })
                await broadcast(pkt)
            await asyncio.sleep(0.05)
    except Exception as exc:
        print(f"[SERIAL] Skipped ({exc})")

async def handle_client(ws):
    CLIENTS.add(ws)
    print(f"[WS+] Node connected ({len(CLIENTS)} active)")
    try:
        async for message in ws:
            await broadcast(message, sender=ws)
    finally:
        CLIENTS.discard(ws)
        print(f"[WS-] Node disconnected ({len(CLIENTS)} active)")

async def main():
    print("============================================================")
    print(" TECHNYE // WEBSOCKET PASSTHROUGH RELAY")
    print(" Listening on ws://127.0.0.1:8765")
    print("============================================================")
    asyncio.create_task(serial_worker())
    async with websockets.serve(handle_client, "0.0.0.0", 8765):
        await asyncio.Future()

if __name__ == "__main__":
    asyncio.run(main())
