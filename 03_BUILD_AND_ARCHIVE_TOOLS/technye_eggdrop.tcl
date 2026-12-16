# technye_eggdrop.tcl — Eggdrop Pub/Msg Bindings for Bratpokalips Ocean Engine (:8095)
package require http
package require json

set technye_ocean_url "http://127.0.0"

foreach verb {look join construct battle heal say help} {
    bind pub - "!$verb" [list technye_pub_cmd $verb]
}

proc technye_pub_cmd {verb nick uhost hand chan text} {
    global technye_ocean_url
    set full_cmd [string trim "$verb $text"]
    set safe_nick [string map {\" "" \\ ""} $nick]
    set safe_cmd  [string map {\" "" \\ ""} $full_cmd]
    set payload "{\"handle\":\"$safe_nick\",\"unit\":\"EGGDROP\",\"strain\":\"SIGNAL\",\"cmd\":\"$safe_cmd\"}"

    if {[catch {
        set tok [::http::geturl $technye_ocean_url -type "application/json" -query $payload -timeout 4000]
        set body [::http::data $tok]
        ::http::cleanup $tok
        set parsed [::json::json2dict $body]
        set lines [split [dict get $parsed text] "\n"]
        set sent 0
        foreach l $lines {
            if {[string trim $l] ne "" && $sent < 5} {
                putserv "PRIVMSG $chan :$l"
                incr sent
            }
        }
    } err]} {
        putserv "PRIVMSG $chan :\[OCEAN OFFLINE\] $err"
    }
}
putlog "TECHNYE: Loaded Bratpokalips Ocean Eggdrop Bridge (:8095)"