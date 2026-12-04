@echo off
chcp 65001 >nul
title cmq-wangzhe server - http://localhost:8212
cd /d %~dp0backend
echo ==============================================
echo   王者营地项目后端服务
echo   本机访问:  http://localhost:8212
echo   局域网访问: http://192.168.43.238:8212 (同一WiFi)
echo   关闭窗口 = 停止服务，请勿关掉此窗口
echo ==============================================
node cmq_server.js
pause
