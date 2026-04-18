@echo off
echo ============================================
echo  Grampanchayat Frontend Starting...
echo ============================================
cd /d "%~dp0frontend"
echo.
echo  Opening at http://localhost:5173
echo ============================================
npm run dev
