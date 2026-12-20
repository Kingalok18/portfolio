@echo off
rem Stops the portfolio that the desktop shortcut started (port 5200).
powershell -NoProfile -Command "$p = Get-NetTCPConnection -LocalPort 5200 -State Listen -ErrorAction SilentlyContinue | Select-Object -ExpandProperty OwningProcess -Unique; if ($p) { $p | ForEach-Object { Stop-Process -Id $_ -Force }; 'Portfolio stopped.' } else { 'Portfolio was not running.' }"
taskkill /fi "IMAGENAME eq cmd.exe" /fi "WINDOWTITLE eq Portfolio server*" >nul 2>&1
timeout /t 3 >nul
