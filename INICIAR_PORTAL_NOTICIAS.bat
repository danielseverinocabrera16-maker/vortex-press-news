@echo off
title VORTEX PRESS - Servidor Local
cd /d "%~dp0"
if not exist "node_modules" (
    echo Instalando dependencias...
    call npm install express dotenv
)
echo Iniciando VORTEX PRESS en http://localhost:3000 ...
node server.js
pause