$ngrokExe = Join-Path $PSScriptRoot '..\node_modules\ngrok\bin\ngrok.exe'
if (-not (Test-Path $ngrokExe)) {
  throw 'ngrok is not installed. Run npm install first.'
}

Write-Host 'Starting an HTTPS tunnel to PetCareApp on port 3000.'
Write-Host 'Keep this terminal open and copy the Forwarding HTTPS URL into APP_BASE_URL and Stripe.'
& $ngrokExe http 3000
