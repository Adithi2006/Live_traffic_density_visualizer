# TrafficViz - Start All Servers
# Double-click this file or run in PowerShell to start both servers

$projectRoot = Split-Path -Parent $MyInvocation.MyCommand.Path

Write-Host "=== TrafficViz Startup ===" -ForegroundColor Cyan

# Start Backend
Write-Host "Starting Backend (port 5000)..." -ForegroundColor Green
Start-Process powershell -ArgumentList "-NoExit", "-Command", "Set-Location '$projectRoot\backend'; Write-Host 'Backend Server' -ForegroundColor Cyan; node index.js" -WindowStyle Normal

Start-Sleep -Seconds 2

# Start Frontend
Write-Host "Starting Frontend (port 3000)..." -ForegroundColor Green
Start-Process powershell -ArgumentList "-NoExit", "-Command", "Set-Location '$projectRoot\frontend'; Write-Host 'Frontend Server' -ForegroundColor Cyan; .\node_modules\.bin\next.cmd dev" -WindowStyle Normal

Write-Host ""
Write-Host "Both servers are starting..." -ForegroundColor Yellow
Write-Host "Wait 15-20 seconds then open: http://localhost:3000" -ForegroundColor White
Write-Host ""
Write-Host "Keep BOTH terminal windows open to keep the app running." -ForegroundColor Red
Start-Sleep -Seconds 5
