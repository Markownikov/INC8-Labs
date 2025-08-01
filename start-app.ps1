# Start the backend server
$backend = Start-Process -PassThru -FilePath "powershell.exe" -ArgumentList "-Command", "cd '$PSScriptRoot\backend' && npm install && npm start"

Write-Host "Backend server starting... (http://localhost:5000)"
Start-Sleep -Seconds 5

# Start the frontend development server
$frontend = Start-Process -PassThru -FilePath "powershell.exe" -ArgumentList "-Command", "cd '$PSScriptRoot\frontend' && npm install && npm start"

Write-Host "Frontend development server starting... (http://localhost:3000)"
Write-Host "Press Ctrl+C to stop both servers"

try {
    Wait-Process -InputObject $frontend
} finally {
    # Cleanup
    if (!$frontend.HasExited) { Stop-Process -Id $frontend.Id -Force }
    if (!$backend.HasExited) { Stop-Process -Id $backend.Id -Force }
}
