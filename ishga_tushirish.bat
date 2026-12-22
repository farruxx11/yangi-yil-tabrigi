@echo off
chcp 65001 >nul
echo Kutubxonalar o'rnatilmoqda (birinchi marta biroz vaqt oladi)...
call npm install
echo Sayt ishga tushmoqda...
call npm run dev
pause
