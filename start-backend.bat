@echo off
echo ============================================
echo   Grampanchayat Backend Server Starting...
echo ============================================
cd /d "%~dp0backend"

echo.
echo [1/3] Generating Prisma Client...
npx prisma generate

echo.
echo [2/3] Pushing database schema...
npx prisma db push

echo.
echo [3/3] Seeding database with sample data...
npm run seed

echo.
echo ============================================
echo   Backend starting on http://localhost:5000
echo ============================================
npm run dev
