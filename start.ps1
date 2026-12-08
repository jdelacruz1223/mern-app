# Starts the backend (port 5000) and the React frontend (port 3000), each in its own window.
# Run from anywhere:  .\start.ps1
# Stop a server by closing its window or pressing Ctrl+C in it.

$root = $PSScriptRoot

# Backend must run from mern-app/ so dotenv finds .env
Start-Process powershell -WorkingDirectory $root -ArgumentList @(
    '-NoExit', '-Command',
    "`$Host.UI.RawUI.WindowTitle = 'MERN backend :5000'; node backend/app.js"
)

Start-Process powershell -WorkingDirectory (Join-Path $root 'frontend') -ArgumentList @(
    '-NoExit', '-Command',
    "`$Host.UI.RawUI.WindowTitle = 'MERN frontend :3000'; npm start"
)
