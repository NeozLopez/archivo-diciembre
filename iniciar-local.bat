@echo off
cd /d "%~dp0"
echo Iniciando sitio local en un puerto disponible...
set OPEN_LOCAL_SITE=1
node serve-local.js 0
pause
