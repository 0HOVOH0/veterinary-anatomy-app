@echo off
setlocal

cd /d "%~dp0"

set "NPM_CMD="

where npm.cmd >nul 2>nul
if %errorlevel%==0 set "NPM_CMD=npm.cmd"

if not defined NPM_CMD if exist "%ProgramFiles%\nodejs\npm.cmd" set "NPM_CMD=%ProgramFiles%\nodejs\npm.cmd"
if not defined NPM_CMD if exist "%LocalAppData%\Programs\nodejs\npm.cmd" set "NPM_CMD=%LocalAppData%\Programs\nodejs\npm.cmd"
if not defined NPM_CMD if exist "C:\Program Files\nodejs\npm.cmd" set "NPM_CMD=C:\Program Files\nodejs\npm.cmd"

if not defined NPM_CMD goto :missing_npm

if not exist "node_modules" (
  echo Installing dependencies...
  call "%NPM_CMD%" install
  if errorlevel 1 goto :install_failed
)

echo Starting Veterinary Review App...
start "" http://localhost:3000
call "%NPM_CMD%" run dev
goto :end

:missing_npm
echo Could not find npm on this computer.
echo Please install Node.js from https://nodejs.org/ and try again.
pause
exit /b 1

:install_failed
echo npm install failed. Please check the messages above and try again.
pause
exit /b 1

:end
endlocal
