@echo off
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
echo Node.js nije instaliran. Instaliraj noviju LTS verziju sa https://nodejs.org/
pause
exit /b 1
)
if not exist node_modules (
call npm.cmd ci
if errorlevel 1 (
echo Instalacija nije uspjela. Provjeri terminal.
pause
exit /b 1
)
)
call npm.cmd run dev
pause
