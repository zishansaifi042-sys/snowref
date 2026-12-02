@echo off
cd /d "%~dp0"
set "PATH=C:\Program Files\nodejs;%PATH%"
if not exist "node_modules" (
  echo Installing packages...
  call npm.cmd install
)
echo Starting Snow Ref React + Vite dev server...
call npm.cmd run dev -- --open
pause
