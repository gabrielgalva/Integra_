@echo off
echo ========================================
echo  INTEGRA - Iniciando Backend e Frontend
echo ========================================
echo.

echo [1/3] Iniciando Backend (.NET API)...
echo.
start cmd /k "cd integra-backend\IntegraAPI && echo === BACKEND API === && dotnet run"

timeout /t 3 >nul

echo [2/3] Aguardando backend inicializar...
timeout /t 5 >nul

echo [3/3] Iniciando Frontend (Next.js)...
echo.
start cmd /k "cd integra && echo === FRONTEND === && npm run dev"

echo.
echo ========================================
echo  Aplicacao iniciada!
echo ========================================
echo.
echo Backend:  https://localhost:5001/swagger
echo Frontend: http://localhost:3000
echo.
echo Pressione qualquer tecla para fechar esta janela...
pause >nul
