$ErrorActionPreference = "Stop"

$logsDir = Join-Path (Split-Path -Parent $PSScriptRoot) "runtime-logs"
$pidFiles = @(
    (Join-Path $logsDir "gateway.pid"),
    (Join-Path $logsDir "frontend.pid"),
    (Join-Path $logsDir "agent.pid")
)

$stoppedAny = $false

foreach ($pidFile in $pidFiles) {
    if (-not (Test-Path -LiteralPath $pidFile)) {
        continue
    }

    $processId = Get-Content -Path $pidFile | Select-Object -First 1
    if (-not $processId) {
        Remove-Item -LiteralPath $pidFile -Force -ErrorAction SilentlyContinue
        continue
    }

    $process = Get-Process -Id $processId -ErrorAction SilentlyContinue
    if ($process) {
        Stop-Process -Id $processId -Force
        Write-Host "Stopped PID ${processId}: $($process.ProcessName)"
        $stoppedAny = $true
    }

    Remove-Item -LiteralPath $pidFile -Force -ErrorAction SilentlyContinue
}

if (-not $stoppedAny) {
    Write-Host "No managed platform processes are currently running."
}
