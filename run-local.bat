@echo off
cd /d "%~dp0"
powershell -NoProfile -Command "Expand-Archive -Force 'alkufah-home.zip' 'home-v3'"
cd home-v3\upload-to-public_html
start "" http://localhost:4321/
where python >nul 2>nul && (python -m http.server 4321 & goto :eof)
where npx >nul 2>nul && (npx --yes serve -l 4321 . & goto :eof)
echo Install Python or Node.js first, then run this again.
pause
