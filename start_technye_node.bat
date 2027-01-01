@echo off
cd /d "%~dp0"
echo [REVOLUTIONECCHS // SPELL LOOM + WHISPER NODE]
python -c "import faster_whisper" 2>nul || (
  echo [BOOTSTRAP] Installing offline faster-whisper engine for this Eggdrop node...
  python -m pip install --quiet faster-whisper
)
start "" http://localhost:8787/
python spell_loom_server.py
pause
