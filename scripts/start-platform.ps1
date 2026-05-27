param(
    [switch]$IncludeAgent,
    [switch]$RebuildFrontend
)

$ErrorActionPreference = "Stop"

$root = Split-Path -Parent $PSScriptRoot
$backendDir = Join-Path $root "backend"
$frontendDir = Join-Path $root "frontend"
$agentDir = Join-Path $root "agent"
$logsDir = Join-Path $root "runtime-logs"
$gatewayPidFile = Join-Path $logsDir "gateway.pid"
$frontendPidFile = Join-Path $logsDir "frontend.pid"
$agentPidFile = Join-Path $logsDir "agent.pid"

$backendPython = Join-Path $backendDir ".venv\Scripts\python.exe"
$agentPython = Join-Path $agentDir ".venv\Scripts\python.exe"
$nodeExe = "C:\Program Files\nodejs\node.exe"
$npmCmd = "C:\Program Files\nodejs\npm.cmd"

function Assert-FileExists {
    param(
        [string]$Path,
        [string]$Hint
    )

    if (-not (Test-Path -LiteralPath $Path)) {
        throw "$Hint Missing: $Path"
    }
}

function Test-HttpEndpoint {
    param([string]$Url)

    try {
        $null = Invoke-WebRequest -UseBasicParsing -Uri $Url -TimeoutSec 3 -ErrorAction Stop
        return $true
    } catch {
        return $false
    }
}

function Start-BackgroundProcess {
    param(
        [string]$Name,
        [string]$FilePath,
        [string[]]$ArgumentList,
        [string]$WorkingDirectory,
        [string]$StdoutLog,
        [string]$StderrLog
    )

    return Start-Process `
        -FilePath $FilePath `
        -ArgumentList $ArgumentList `
        -WorkingDirectory $WorkingDirectory `
        -RedirectStandardOutput $StdoutLog `
        -RedirectStandardError $StderrLog `
        -WindowStyle Hidden `
        -PassThru
}

Assert-FileExists -Path $backendPython -Hint "Backend virtual environment not found."
Assert-FileExists -Path $agentPython -Hint "Agent virtual environment not found."
Assert-FileExists -Path $nodeExe -Hint "Node.js executable not found."
Assert-FileExists -Path $npmCmd -Hint "npm executable not found."

New-Item -ItemType Directory -Force -Path $logsDir | Out-Null

if ($RebuildFrontend -or -not (Test-Path -LiteralPath (Join-Path $frontendDir ".next\BUILD_ID"))) {
    Write-Host "Building frontend..."
    Push-Location $frontendDir
    try {
        & $npmCmd run build
    } finally {
        Pop-Location
    }
}

if (-not (Test-HttpEndpoint -Url "http://127.0.0.1:8000/health")) {
    $process = Start-BackgroundProcess `
        -Name "Backend gateway" `
        -FilePath $backendPython `
        -ArgumentList @("-m", "uvicorn", "services.gateway.main:app", "--host", "127.0.0.1", "--port", "8000") `
        -WorkingDirectory $backendDir `
        -StdoutLog (Join-Path $logsDir "gateway.out.log") `
        -StderrLog (Join-Path $logsDir "gateway.err.log")
    $process.Id | Set-Content -Path $gatewayPidFile
    Write-Host "Backend gateway started with PID $($process.Id)."
} else {
    Write-Host "Backend gateway is already responding on http://127.0.0.1:8000/health."
}

if (-not (Test-HttpEndpoint -Url "http://127.0.0.1:3000/")) {
    $process = Start-BackgroundProcess `
        -Name "Frontend dashboard" `
        -FilePath $nodeExe `
        -ArgumentList @(".\node_modules\next\dist\bin\next", "start", "-H", "127.0.0.1", "-p", "3000") `
        -WorkingDirectory $frontendDir `
        -StdoutLog (Join-Path $logsDir "frontend.out.log") `
        -StderrLog (Join-Path $logsDir "frontend.err.log")
    $process.Id | Set-Content -Path $frontendPidFile
    Write-Host "Frontend dashboard started with PID $($process.Id)."
} else {
    Write-Host "Frontend dashboard is already responding on http://127.0.0.1:3000."
}

if ($IncludeAgent) {
    $agentProcess = Get-Process -Name python -ErrorAction SilentlyContinue |
        Where-Object { $_.Path -eq $agentPython } |
        Select-Object -First 1

    if (-not $agentProcess) {
        $process = Start-BackgroundProcess `
            -Name "Telemetry agent" `
            -FilePath $agentPython `
            -ArgumentList @("main.py") `
            -WorkingDirectory $agentDir `
            -StdoutLog (Join-Path $logsDir "agent.out.log") `
            -StderrLog (Join-Path $logsDir "agent.err.log")
        $process.Id | Set-Content -Path $agentPidFile
        Write-Host "Telemetry agent started with PID $($process.Id)."
    } else {
        Write-Host "Telemetry agent is already running."
        $agentProcess.Id | Set-Content -Path $agentPidFile
    }
}

Write-Host ""
Write-Host "Platform URLs:"
Write-Host "  Dashboard: http://127.0.0.1:3000"
Write-Host "  Backend:   http://127.0.0.1:8000"
Write-Host "  Health:    http://127.0.0.1:8000/health"
