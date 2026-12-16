@echo off
cd /d "%~dp0"
start "Technye_Ocean_Engine" python technye_ocean_verse_engine.py
timeout /t 1 >nul
start "" "..\04_WEB_PLATFORMS\bratpokalips_v05_1_verse.html"
start "" "..\04_WEB_PLATFORMS\revolutionecchs_lore_codex.html"