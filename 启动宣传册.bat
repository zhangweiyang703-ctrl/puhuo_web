@echo off
chcp 65001 >nul
title PUHUO 数字宣传册
echo 正在启动普火数字宣传册（生产模式）...
cd /d "%~dp0"
set NODE_ENV=production
start "" http://localhost:3000/?view=m1
node server.mjs
pause
