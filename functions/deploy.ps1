# Deploy Latch functions to Azure (fixes PATH on Windows)
$env:Path = [System.Environment]::GetEnvironmentVariable("Path", "Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path", "User")

$az = "C:\Program Files\Microsoft SDKs\Azure\CLI2\wbin\az.cmd"
if (-not (Get-Command az -ErrorAction SilentlyContinue) -and (Test-Path $az)) {
  $env:Path += ";C:\Program Files\Microsoft SDKs\Azure\CLI2\wbin"
}

Write-Host "Checking Azure login..."
& az account show 2>$null
if ($LASTEXITCODE -ne 0) {
  Write-Host "Not logged in. Running az login..."
  & az login
}

Write-Host "Deploying to func-latch-devjm..."
npx func azure functionapp publish func-latch-devjm --javascript
