@echo off
title PROJECT TECHNYE // SPELL LOOM (:8787) + LOCAL WEB NODE (:8000)
cd /d "%~dp0"

where py >nul 2>nul
if %errorlevel%==0 (
    set PYEXE=py
) else (
    set PYEXE=python
)

echo Using Python runner: %PYEXE%
echo Starting Spell Loom (:8787)...
start "Spell Loom 8787" /min %PYEXE% spell_loom_server.py

echo Starting Local HTTP Server on 127.0.0.1:8000...
start "Technye Web 8000" /min %PYEXE% -m http.server 8000 --bind 127.0.0.1

timeout /t 2 /nobreak >nul
start "" "http://127.0.0.1:8000/grimoire_desk.html"
echo Live at http://127.0.0.1:8000/grimoire_desk.html

