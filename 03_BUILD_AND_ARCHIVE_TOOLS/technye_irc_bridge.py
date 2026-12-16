# technye_irc_bridge.py — Zero-Dependency IRC-to-Ocean MUD Relay Bot
import json, socket, threading, time, urllib.request

IRC_HOST   = "irc.libera.chat"   # Change to your local/preferred IRCd
IRC_PORT   = 6667
IRC_NICK   = "NoreaOceanBot"
IRC_CHAN   = "#bratpokalips"
OCEAN_CMD  = "http://127.0.0"
OCEAN_ROOT = "http://127.0.0.1:8095"

VALID_VERBS = ("!look", "!join", "!construct", "!battle", "!heal", "!say", "!help")

def post_ocean(handle, cmd_text):
    payload = json.dumps({"handle": handle, "unit": "IRC-NODE", "strain": "SIGNAL", "cmd": cmd_text}).encode("utf-8")
    req = urllib.request.Request(OCEAN_CMD, data=payload, headers={"Content-Type": "application/json"}, method="POST")
    try:
        with urllib.request.urlopen(req, timeout=4) as resp:
            data = json.loads(resp.read().decode("utf-8"))
            return data.get("text", "OK").splitlines()
    except Exception as e:
        return [f"[OCEAN OFFLINE] {e}"]

def send_irc(sock, line):
    sock.sendall((line + "\r\n").encode("utf-8", errors="ignore"))

def poll_wire_loop(sock):
    last_id = 0
    while True:
        try:
            with urllib.request.urlopen(OCEAN_ROOT, timeout=4) as resp:
                data = json.loads(resp.read().decode("utf-8"))
                dispatches = data.get("dispatches", [])
                if dispatches:
                    newest = dispatches[0]
                    if last_id == 0:
                        last_id = newest["id"]
                    elif newest["id"] > last_id:
                        for d in reversed(dispatches):
                            if d["id"] > last_id and d["unit"] != "IRC-NODE":
                                send_irc(sock, f"PRIVMSG {IRC_CHAN} :[WIRE] <{d['handle']}@{d['unit']}> {d['msg']}")
                        last_id = newest["id"]
        except Exception:
            pass
        time.sleep(6)

def run_bot():
    sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
    sock.connect((IRC_HOST, IRC_PORT))
    send_irc(sock, f"NICK {IRC_NICK}")
    send_irc(sock, f"USER {IRC_NICK} 0 * :Project Technye Ocean Relay")

    threading.Thread(target=poll_wire_loop, args=(sock,), daemon=True).start()
    buf = ""
    while True:
        chunk = sock.recv(4096).decode("utf-8", errors="ignore")
        if not chunk:
            break
        buf += chunk
        while "\r\n" in buf:
            line, buf = buf.split("\r\n", 1)
            if line.startswith("PING "):
                send_irc(sock, "PONG " + line[5:])
            elif " 001 " in line:
                send_irc(sock, f"JOIN {IRC_CHAN}")
                print(f"Connected to {IRC_HOST} {IRC_CHAN}")
            elif " PRIVMSG " in line:
                prefix, trailing = line.split(" PRIVMSG ", 1)
                nick = prefix[1:].split("!", 1)[0]
                target, msg = trailing.split(" :", 1)
                low = msg.strip().lower()
                if any(low.startswith(v) for v in VALID_VERBS):
                    cmd_clean = msg.strip()[1:] # Strip leading '!'
                    reply_to = nick if target == IRC_NICK else target
                    for out_line in post_ocean(nick, cmd_clean)[:6]:
                        if out_line.strip():
                            send_irc(sock, f"PRIVMSG {reply_to} :{out_line[:400]}")
                            time.sleep(0.4)

if __name__ == "__main__":
    run_bot()