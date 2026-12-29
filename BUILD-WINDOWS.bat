@echo off
cd /d "%~dp0"
if not exist node_modules (
call npm.cmd ci
if errorlevel 1 exit /b 1
)
call npm.cmd run build
if errorlevel 1 (
echo Build nije uspio. Provjeri gresku.
pause
exit /b 1
)
echo Gotovo. Produkcijski fajlovi su u out folderu.
pause
