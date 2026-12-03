$ngrokExe = Join-Path $PSScriptRoot '..\node_modules\ngrok\bin\ngrok.exe'
if (-not (Test-Path $ngrokExe)) {
  throw 'ngrok is not installed. Run npm install first.'
}

$authToken = Read-Host 'Paste your own ngrok authtoken (input stays only in this terminal session)'
if ([string]::IsNullOrWhiteSpace($authToken)) {
  throw 'No authtoken was entered.'
}

& $ngrokExe config add-authtoken $authToken
$authToken = $null
