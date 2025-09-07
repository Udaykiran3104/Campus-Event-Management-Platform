@echo off
echo 🚀 Starting Campus Event Management Platform...
echo.

echo 🌱 Generating sample data...
cd backend
node simple-seed.js
cd ..

echo.
echo 📡 Starting Backend API...
start "Backend API" cmd /k "cd backend && node simple-server.js"

timeout /t 3 /nobreak > nul

echo 🌐 Opening Admin Portal...
start "" "admin-portal\simple-admin.html"

timeout /t 2 /nobreak > nul

echo 📱 Opening Student App...
start "" "student-app\simple-student.html"

echo.
echo ✅ All components started!
echo.
echo 📊 Access Points:
echo    - Backend API: http://localhost:3001
echo    - Admin Portal: simple-admin.html (opened in browser)
echo    - Student App: simple-student.html (opened in browser)
echo.
echo 🔑 Test Credentials:
echo    Admin: admin@iitd.ac.in / admin123
echo    Student: student1@iitd.ac.in / student123
echo.
echo 📊 Sample Data:
echo    - 3 Colleges (IIT Delhi, NIT Karnataka, BITS Pilani)
echo    - 150 Students (50 per college)
echo    - 30 Events (10 per college)
echo    - 789 Registrations
echo.
echo Press any key to exit...
pause > nul
