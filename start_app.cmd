@echo off
SET PATH=C:\Program Files\nodejs;%PATH%

echo ==========================================
echo      EduPrime LMS - Setup & Start
echo ==========================================

IF NOT EXIST "node_modules" (
    echo [INFO] First time run detected. Installing dependencies...
    echo [INFO] This might take a few minutes. Please wait.
    call npm install
)

echo.
echo [INFO] Starting Development Server...
echo [INFO] Once started, CTRL+Click the Local URL (e.g. http://localhost:5173)
echo.

call npm run dev
pause
