@echo off
setlocal
pushd "%~dp0frontend" || exit /b 1
if exist ".tools.local\node.exe" set "PATH=%CD%\.tools.local;%PATH%"
bun run dev %*
set "PROJECT_EXIT_CODE=%ERRORLEVEL%"
popd
exit /b %PROJECT_EXIT_CODE%
