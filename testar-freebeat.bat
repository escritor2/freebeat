@echo off
cd /d %~dp0
echo Gerando o FreeBeat transformado...
node scripts\build-static.cjs
if errorlevel 1 (echo Deu erro no build. Manda a mensagem pro debbuger. & pause & exit /b 1)
echo Abrindo http://localhost:4173
start http://localhost:4173
node scripts\serve-local.cjs
pause
