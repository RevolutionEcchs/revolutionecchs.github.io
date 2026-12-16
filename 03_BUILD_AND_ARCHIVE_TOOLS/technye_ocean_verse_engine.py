from http.server import BaseHTTPRequestHandler, HTTPServer
import hashlib, json, sqlite3, time, urllib.parse

DB = "bratpokalips_ocean.db"

def init_db():
    c = sqlite3.connect(DB)
    c.execute("""CREATE TABLE IF NOT EXISTS world_state (
        id INTEGER PRIMARY KEY, turn INTEGER, faction_signal INTEGER, faction_static INTEGER, active_tide TEXT
    )""")
    c.execute("INSERT OR IGNORE INTO world_state VALUES (1, 1, 50, 50, 'NEUTRAL_DRIFT')")
    c.execute("""CREATE TABLE IF NOT EXISTS players (
        handle TEXT PRIMARY KEY, unit TEXT, strain TEXT, hp INTEGER, max_hp INTEGER, cash INTEGER, wins INTEGER, last_seen INTEGER
    )""")
    c.execute("""CREATE TABLE IF NOT EXISTS encounters (
        id INTEGER PRIMARY KEY AUTOINCREMENT, creator TEXT, title TEXT, enemy_name TEXT,
        enemy_hp INTEGER, reward_cash INTEGER, genome_seed TEXT
    )""")
    c.execute("""CREATE TABLE IF NOT EXISTS dispatches (
        id INTEGER PRIMARY KEY AUTOINCREMENT, ts INTEGER, handle TEXT, unit TEXT, msg TEXT
    )""")
    if c.execute("SELECT COUNT(*) FROM encounters").fetchone()[0] == 0:
        c.execute("INSERT INTO encounters (creator,title,enemy_name,enemy_hp,reward_cash,genome_seed) VALUES (?,?,?,?,?,?)",
                  ("SYSOP_96", "Haunted Anti-Mall Food Court", "MALL-COP AUTOMATON", 95, 40, "ANTIMALL-1996"))
        c.execute("INSERT INTO encounters (creator,title,enemy_name,enemy_hp,reward_cash,genome_seed) VALUES (?,?,?,?,?,?)",
                  ("NOREA_NODE", "Abandoned Payphone Relay", "ARCHON DIAL-TONE", 120, 65, "PAYPHONE-2099"))
    c.commit(); c.close()

def ensure_player(c, handle, unit="NOREA-01", strain="SIGNAL"):
    h = (handle or "ANON").strip().upper()[:18]
    row = c.execute("SELECT handle, unit, strain, hp, max_hp, cash, wins FROM players WHERE handle=?", (h,)).fetchone()
    if not row:
        c.execute("INSERT INTO players VALUES (?,?,?,?,?,?,?,?)", (h, unit[:16], strain[:10], 100, 100, 50, 0, int(time.time())))
        c.commit()
        return {"handle": h, "unit": unit[:16], "strain": strain[:10], "hp": 100, "max_hp": 100, "cash": 50, "wins": 0}
    c.execute("UPDATE players SET last_seen=? WHERE handle=?", (int(time.time()), h))
    return dict(zip(["handle", "unit", "strain", "hp", "max_hp", "cash", "wins"], row))

def format_look(c, player=None):
    w = c.execute("SELECT turn, faction_signal, faction_static, active_tide FROM world_state WHERE id=1").fetchone()
    encs = c.execute("SELECT id, creator, title, enemy_name, enemy_hp, reward_cash FROM encounters ORDER BY id DESC LIMIT 8").fetchall()
    roster = c.execute("SELECT handle, unit, strain, cash, wins FROM players ORDER BY last_seen DESC LIMIT 8").fetchall()
    bbs = c.execute("SELECT handle, unit, msg FROM dispatches ORDER BY id DESC LIMIT 6").fetchall()

    lines = [
        f"=== BRATPOKALIPS OCEAN MUD // TURN {w[0]} [{w[3]}] ===",
        f"FACTION TIDE: SIGNAL {w[1]}%  <--->  STATIC {w[2]}%"
    ]
    if player:
        lines.append(f"YOU: {player['handle']} | UNIT: {player['unit']} ({player['strain']}) | HP: {player['hp']}/{player['max_hp']} | CASH: ${player['cash']} | WINS: {player['wins']}")
    lines.append("\n[CONSTRUCTED ENCOUNTERS] (Type: BATTLE <id>)")
    for e in encs:
        lines.append(f"  #{e[0]} {e[2]} (by {e[1]}) -> Boss: {e[3]} | HP {e[4]} | Bounty ${e[5]}")
    lines.append("\n[ACTIVE NODES IN SECTOR]")
    lines.append("  " + (", ".join(f"{r[0]}[{r[1]}:${r[3]}]" for r in roster) or "None yet — type JOIN <handle>"))
    lines.append("\n[LIVE WIRE DISPATCHES]")
    for b in reversed(bbs):
        lines.append(f"  <{b[0]}@{b[1]}> {b[2]}")
    lines.append("\nCOMMANDS: LOOK | JOIN <handle> [unit] | CONSTRUCT <title>|<enemy>|<hp>|<cash> | BATTLE <id> | SAY <msg> | HEAL")
    return "\n".join(lines)

def execute_parser_cmd(raw_cmd, handle="ANON", unit="NOREA-01", strain="SIGNAL"):
    c = sqlite3.connect(DB)
    parts = (raw_cmd or "LOOK").strip().split(" ", 1)
    verb = parts[0].upper()
    arg = parts[1].strip() if len(parts) > 1 else ""
    player = ensure_player(c, handle, unit, strain)
    out_text = ""

    if verb in ("HELP", "?"):
        out_text = (
            "TECHNYE OCEAN TEXT PARSER COMMANDS:\n"
            "  LOOK                                      - Inspect world turn, tide, encounters & wire\n"
            "  JOIN <handle> [unit] [strain]             - Register/switch active operator & companion\n"
            "  CONSTRUCT <title>|<enemy>|<hp>|<bounty>   - Author a new persistent encounter\n"
            "  BATTLE <encounter_id>                     - Fight an encounter & shift world faction tide\n"
            "  HEAL                                      - Spend $15 at Sheetstain Pawn for full HP\n"
            "  SAY <message>                             - Post 220-char dispatch to Live Wire"
        )

    elif verb == "LOOK":
        out_text = format_look(c, player)

    elif verb == "JOIN":
        tokens = arg.split()
        new_h = (tokens[0] if tokens else handle).upper()[:18]
        new_u = (tokens[1] if len(tokens) > 1 else unit).upper()[:16]
        new_s = (tokens[2] if len(tokens) > 2 else strain).upper()[:10]
        c.execute("INSERT OR REPLACE INTO players VALUES (?,?,?,?,?,?,?,?)",
                  (new_h, new_u, new_s, 100, 100, 50, 0, int(time.time())))
        c.execute("INSERT INTO dispatches (ts,handle,unit,msg) VALUES (?,?,?,?)",
                  (int(time.time()), new_h, new_u, f"Jacked into the Ocean node ({new_s} strain)."))
        c.commit()
        player = ensure_player(c, new_h, new_u, new_s)
        out_text = f"JACKED IN AS {new_h} WITH UNIT {new_u} [{new_s}].\n\n" + format_look(c, player)

    elif verb == "CONSTRUCT":
        segs = [s.strip() for s in arg.split("|")]
        if len(segs) < 2 or not segs[0] or not segs[1]:
            out_text = "SYNTAX ERROR: Use -> CONSTRUCT <Title> | <Enemy Name> | <HP> | <Bounty>"
        else:
            title = segs[0][:40]
            enemy = segs[1][:24].upper()
            ehp = max(30, min(500, int(segs[2]) if len(segs) > 2 and segs[2].isdigit() else 90))
            bcash = max(10, min(250, int(segs[3]) if len(segs) > 3 and segs[3].isdigit() else 40))
            seed = hashlib.sha256(f"{title}:{enemy}:{player['handle']}".encode()).hexdigest()[:12].upper()
            cur = c.execute("INSERT INTO encounters (creator,title,enemy_name,enemy_hp,reward_cash,genome_seed) VALUES (?,?,?,?,?,?)",
                            (player["handle"], title, enemy, ehp, bcash, seed))
            c.execute("UPDATE players SET cash = cash + 5 WHERE handle=?", (player["handle"],))
            c.execute("INSERT INTO dispatches (ts,handle,unit,msg) VALUES (?,?,?,?)",
                      (int(time.time()), player["handle"], player["unit"], f"Constructed encounter #{cur.lastrowid}: '{title}' ({enemy})!"))
            c.commit()
            out_text = f"CONSTRUCTED ENCOUNTER #{cur.lastrowid}: '{title}' vs {enemy} (HP {ehp}, Bounty ${bcash}). Author bonus +$5!"

    elif verb == "HEAL":
        if player["cash"] < 15:
            out_text = f"INSUFFICIENT FUNDS: Need $15 for Ribofunk Tonic (You have ${player['cash']})."
        else:
            c.execute("UPDATE players SET cash = cash - 15, hp = max_hp WHERE handle=?", (player["handle"],))
            c.commit()
            out_text = f"RESTORED {player['handle']} TO 100/100 HP AT SHEETSTAIN PAWN (-$15)."

    elif verb == "BATTLE":
        eid = int(arg.lstrip("#")) if arg.lstrip("#").isdigit() else 0
        enc = c.execute("SELECT id, creator, title, enemy_name, enemy_hp, reward_cash FROM encounters WHERE id=?", (eid,)).fetchone()
        if not enc:
            out_text = "TARGET NOT FOUND: Specify a valid encounter ID (type LOOK to list encounters)."
        else:
            # Deterministic turn-based skirmish seeded by player + turn
            w = c.execute("SELECT turn, faction_signal, faction_static FROM world_state WHERE id=1").fetchone()
            digest = hashlib.sha256(f"{player['handle']}:{player['unit']}:{enc[0]}:{w[0]}".encode()).digest()
            p_power = 28 + (player["wins"] * 4) + (digest[0] % 22)
            e_power = (enc[4] // 4) + (digest[1] % 18)
            rounds = max(1, (enc[4] + p_power - 1) // p_power)
            dmg_taken = min(player["hp"] - 1, rounds * max(4, e_power // 2))

            if player["hp"] > 10 and (p_power + 15 >= e_power):
                delta = 3 if player["strain"] in ("SIGNAL", "ECHO", "FLUX", "RELIC") else -3
                nsig = max(0, min(100, w[1] + delta))
                nstat = 100 - nsig
                tide = "SIGNAL_SURGE" if nsig > 55 else ("STATIC_STORM" if nstat > 55 else "NEUTRAL_DRIFT")
                c.execute("UPDATE world_state SET turn=?, faction_signal=?, faction_static=?, active_tide=? WHERE id=1",
                          (w[0] + 1, nsig, nstat, tide))
                c.execute("UPDATE players SET hp=?, cash=cash+?, wins=wins+1 WHERE handle=?",
                          (max(1, player["hp"] - dmg_taken), enc[5], player["handle"]))
                c.execute("INSERT INTO dispatches (ts,handle,unit,msg) VALUES (?,?,?,?)",
                          (int(time.time()), player["handle"], player["unit"], f"Defeated #{enc[0]} {enc[3]} in {rounds} turns (+${enc[5]}) -> {tide}!"))
                c.commit()
                out_text = (
                    f"VICTORY IN {rounds} TURNS! {player['handle']} & {player['unit']} defeated {enc[3]} ({enc[2]})!\n"
                    f"Took {dmg_taken} DMG | Looted +${enc[5]} | World Turn -> {w[0] + 1} ({tide})"
                )
            else:
                c.execute("UPDATE players SET hp=1 WHERE handle=?", (player["handle"],))
                c.commit()
                out_text = f"RETREATED! {enc[3]} overwhelmed {player['handle']} (HP reduced to 1). Type HEAL to recover!"

    elif verb == "SAY":
        if not arg:
            out_text = "Usage: SAY <message>"
        else:
            c.execute("INSERT INTO dispatches (ts,handle,unit,msg) VALUES (?,?,?,?)",
                      (int(time.time()), player["handle"], player["unit"], arg[:220]))
            c.commit()
            out_text = f"[{player['handle']}@{player['unit']}] {arg[:220]}"
    else:
        out_text = f"UNKNOWN VERB '{verb}'. Type HELP for commands."

    w_now = c.execute("SELECT turn, faction_signal, faction_static, active_tide FROM world_state WHERE id=1").fetchone()
    p_now = ensure_player(c, player["handle"], player["unit"], player["strain"])
    c.close()
    return {
        "proto": "BRATPOKALIPS_MUD_V1",
        "verb": verb,
        "text": out_text,
        "player": p_now,
        "world": {"turn": w_now[0], "signal": w_now[1], "static": w_now[2], "tide": w_now[3]}
    }

class OceanGameServer(BaseHTTPRequestHandler):
    def _json(self, code, data):
        self.send_response(code)
        self.send_header("Content-Type", "application/json")
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.end_headers()
        self.wfile.write(json.dumps(data).encode("utf-8"))

    def do_OPTIONS(self): self._json(204, {})

    def do_GET(self):
        parsed = urllib.parse.urlparse(self.path)
        qs = urllib.parse.parse_qs(parsed.query)

        # GET /cmd?q=LOOK&handle=KID_96 for zero-JS old-web links or curl/IRC bots
        if parsed.path == "/cmd":
            res = execute_parser_cmd(qs.get("q", ["LOOK"])[0], qs.get("handle", ["ANON"])[0], qs.get("unit", ["NOREA-01"])[0])
            self._json(200, res)
            return

        # Interactive HTML 1.0 Old-Web Terminal Form at /bbs (Zero JS required)
        if parsed.path == "/bbs":
            cmd_q = qs.get("q", ["LOOK"])[0]
            h_q = qs.get("handle", ["KID_96"])[0]
            res = execute_parser_cmd(cmd_q, h_q)
            html = (
                "<html><body bgcolor='#0b0c10' text='#66fcf1' style='font-family:monospace;padding:16px;'>"
                "<h3>BRATPOKALIPS // ZERO-JS OLD-WEB TERMINAL (:8095/bbs)</h3>"
                "<form method='GET' action='/bbs'>"
                f"Handle: <input name='handle' value='{h_q}' size='12'> "
                "Command: <input name='q' value='LOOK' size='42'> "
                "<input type='submit' value='EXECUTE'>"
                "</form><hr><pre>" + res["text"] + "</pre></body></html>"
            )
            self.send_response(200)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.end_headers()
            self.wfile.write(html.encode("utf-8"))
            return

        c = sqlite3.connect(DB)
        w = c.execute("SELECT turn, faction_signal, faction_static, active_tide FROM world_state WHERE id=1").fetchone()
        encs = [dict(zip(["id","creator","title","enemy_name","enemy_hp","reward_cash","genome_seed"], r))
                for r in c.execute("SELECT id,creator,title,enemy_name,enemy_hp,reward_cash,genome_seed FROM encounters ORDER BY id DESC LIMIT 12")]
        bbs = [dict(zip(["id","ts","handle","unit","msg"], r))
               for r in c.execute("SELECT id,ts,handle,unit,msg FROM dispatches ORDER BY id DESC LIMIT 15")]
        c.close()
        self._json(200, {
            "proto": "BRATPOKALIPS_OCEAN_V1",
            "world": {"turn": w[0], "signal": w[1], "static": w[2], "tide": w[3]},
            "encounters": encs,
            "dispatches": bbs
        })

    def do_POST(self):
        parsed = urllib.parse.urlparse(self.path)
        body = json.loads(self.rfile.read(int(self.headers.get("Content-Length", 0))).decode("utf-8"))

        # Turn-Based Text-Parser Endpoint (POST /cmd)
        if parsed.path == "/cmd":
            res = execute_parser_cmd(
                body.get("cmd", "LOOK"),
                body.get("handle", "ANON"),
                body.get("unit", "NOREA-01"),
                body.get("strain", "SIGNAL")
            )
            self._json(200, res)
            return

        # Legacy JSON actions from bratpokalips_verse.html
        action = body.get("action", "")
        if action == "CREATE_ENCOUNTER":
            cmd_str = f"CONSTRUCT {body.get('title','Custom')} | {body.get('enemy_name','BOT')} | {body.get('enemy_hp',90)} | {body.get('reward_cash',35)}"
            self._json(200, execute_parser_cmd(cmd_str, body.get("creator", "ANON")))
        elif action == "POST_WIRE":
            self._json(200, execute_parser_cmd(f"SAY {body.get('msg','')}", body.get("handle", "ANON"), body.get("unit", "NOREA-01")))
        elif action == "RESOLVE_BATTLE":
            c = sqlite3.connect(DB)
            latest = c.execute("SELECT id FROM encounters ORDER BY id DESC LIMIT 1").fetchone()
            c.close()
            eid = latest[0] if latest else 1
            self._json(200, execute_parser_cmd(f"BATTLE {eid}", body.get("handle", "ANON"), body.get("unit", "NOREA-01"), body.get("strain", "SIGNAL")))
        else:
            self._json(200, execute_parser_cmd("LOOK"))

if __name__ == "__main__":
    init_db()
    print("BRATPOKALIPS OCEAN ENGINE + TEXT PARSER LIVE ON http://127.0.0.1:8095")
    print(" -> JSON Parser API : POST http://127.0.0")
    print(" -> Zero-JS Terminal : GET  http://127.0.0")
    HTTPServer(("127.0.0.1", 8095), OceanGameServer).serve_forever()