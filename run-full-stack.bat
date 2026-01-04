@echo off
REM Run MongoDB + Django + React Full Stack (Windows)
REM This file documents all commands needed to get the app running

cls
echo ==========================================
echo BYTE-CODING Full Stack Setup (Windows)
echo ==========================================
echo.

REM Step 1: Start MongoDB
echo Step 1: Starting MongoDB...
echo   - Local: mongod
echo   - Docker: docker run -d -p 27017:27017 mongo
echo.
echo Choose one and run in a new terminal/PowerShell, then continue...
pause

REM Step 2: Seed MongoDB
echo Step 2: Seed MongoDB data...
cd /d backend\django_project
echo   Running: python setup_mongodb.py
python setup_mongodb.py
echo.
pause

REM Step 3: Start Django
echo Step 3: Starting Django backend...
echo   Running: python manage.py runserver
echo   Backend will be available at http://127.0.0.1:8000
echo.
start cmd /k "cd /d %cd% && python manage.py runserver"
timeout /t 3

REM Step 4: Start React
echo Step 4: Starting React frontend...
cd /d ..\..\Frontend\insightful-copilot-dashboard-main
echo   Running: npm run dev
echo   Frontend will be available at http://localhost:5173
start cmd /k "cd /d %cd% && npm run dev"

echo.
echo ==========================================
echo Application Started!
echo ==========================================
echo.
echo Frontend: http://localhost:5173
echo Backend:  http://127.0.0.1:8000
echo.
echo Login Credentials:
echo   Email: john@example.com
echo   Password: testpass123
echo.
echo To stop: Close the terminal windows
echo.
pause
