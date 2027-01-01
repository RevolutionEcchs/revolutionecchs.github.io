@echo off
title RevolutionEcchs v03.9 Local Server
cd /d "%~dp0"
start "" powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0server.ps1"
timeout /t 2 /nobreak >nul
set "CHROME1=%ProgramFiles%\Google\Chrome\Application\chrome.exe"
set "CHROME2=%ProgramFiles(x86)%\Google\Chrome\Application\chrome.exe"
set "CHROME3=%LocalAppData%\Google\Chrome\Application\chrome.exe"

if exist "%CHROME1%" (
    start "" "%CHROME1%" "http://localhost:8080/index.html"
) else if exist "%CHROME2%" (
    start "" "%CHROME2%" "http://localhost:8080/index.html"
) else if exist "%CHROME3%" (
    start "" "%CHROME3%" "http://localhost:8080/index.html"
) else (
    start "" "http://localhost:8080/index.html"
)

