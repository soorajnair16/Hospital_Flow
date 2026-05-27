$ErrorActionPreference = "Stop"

$logsDir = Join-Path (Split-Path -Parent $PSScriptRoot) "runtime-logs"
$frontendResponding = $false
$backendResponding = $false

try {
    $dashboard = Invoke-WebRequest -UseBasicParsing http://127.0.0.1:3000/ -TimeoutSec 5
    $frontendResponding = $true
} catch {
    $dashboard = $null
}

try {
    $health = Invoke-WebRequest -UseBasicParsing http://127.0.0.1:8000/health -TimeoutSec 5
    $backendResponding = $true
} catch {
    $health = $null
}

$entries = @(
    @{ Name = "Backend gateway"; PidFile = (Join-Path $logsDir "gateway.pid") },
    @{ Name = "Frontend dashboard"; PidFile = (Join-Path $logsDir "frontend.pid") },
    @{ Name = "Telemetry agent"; PidFile = (Join-Path $logsDir "agent.pid") }
)

$rows = foreach ($entry in $entries) {
    if (-not (Test-Path -LiteralPath $entry.PidFile)) {
        $status = "not tracked"
        if ($entry.Name -eq "Backend gateway" -and $backendResponding) {
            $status = "responding externally"
        } elseif ($entry.Name -eq "Frontend dashboard" -and $frontendResponding) {
            $status = "responding externally"
        }

        [pscustomobject]@{
            Service = $entry.Name
            PID = "-"
            Status = $status
        }
        continue
    }

    $processId = Get-Content -Path $entry.PidFile | Select-Object -First 1
    $process = Get-Process -Id $processId -ErrorAction SilentlyContinue

    [pscustomobject]@{
        Service = $entry.Name
        PID = if ($process) { $processId } else { "-" }
        Status = if ($process) { "running" } else { "stale pid file" }
    }
}

if (-not $rows) {
    Write-Host "No managed platform processes found."
} else {
    $rows | Format-Table -AutoSize
}

Write-Host ""
Write-Host "HTTP checks:"

if ($dashboard) {
    Write-Host "  Dashboard: $($dashboard.StatusCode)"
} else {
    Write-Host "  Dashboard: unavailable"
}

if ($health) {
    Write-Host "  Backend health: $($health.Content)"
} else {
    Write-Host "  Backend health: unavailable"
}

if ($frontendResponding) {
    Write-Host "  Frontend state: responding"
}

if ($backendResponding) {
    Write-Host "  Backend state: responding"
}
