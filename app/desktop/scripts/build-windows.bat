@echo off
echo ========================================
echo   SynthaX Analyzer - Build Windows
echo ========================================
echo.

echo [1/4] Matando processos Electron...
taskkill /F /IM electron.exe 2>nul
timeout /t 2 /nobreak >nul

echo [2/4] Limpando pasta dist antiga...
rd /s /q dist 2>nul
timeout /t 1 /nobreak >nul

echo [3/4] Executando Vite build...
call npm run build
if errorlevel 1 (
    echo ERRO ao executar Vite build!
    pause
    exit /b 1
)

echo [4/4] Executando Electron Builder...
call npx electron-builder --win --x64
if errorlevel 1 (
    echo ERRO ao executar Electron Builder!
    pause
    exit /b 1
)

echo.
echo ========================================
echo   BUILD CONCLU�DO COM SUCESSO!
echo ========================================
echo.
echo Arquivos gerados em: release\
echo.
dir release\*.exe /b
echo.
pause
