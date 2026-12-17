@echo off
cd /d "%~dp0"
call code .
call npm run dev
pause