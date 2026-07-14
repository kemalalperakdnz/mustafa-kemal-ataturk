@echo off
cd /d "%~dp0"
echo Eski sunucu kapatiliyor (8080)...
for /f "tokens=5" %%a in ('netstat -aon ^| findstr :8080 ^| findstr LISTENING') do taskkill /F /PID %%a >nul 2>&1
echo Ataturk sitesi baslatiliyor...
python server.py
pause
