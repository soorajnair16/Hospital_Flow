<#
Usage:
1. Install Git so `git --version` works.
2. Open PowerShell in `D:\Hospital_project`.
3. Run this script:
   .\scripts\push-to-github.ps1
#>

param(
    [string]$RemoteUrl = "https://github.com/soorajnair16/Hospital_Flow.git",
    [string]$BranchName = "feature/initial-project-import",
    [string]$CommitMessage = "Initial import of Hospital Flow project"
)

if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
    Write-Error "Git is not installed or not available in PATH. Install Git from https://git-scm.com/downloads and retry."
    exit 1
}

Write-Host "Current directory: $(Get-Location)"

if (-not (Test-Path .git)) {
    Write-Host "No Git repository found in this folder. Initializing a new repository..."
    git init
}

$remote = git remote get-url origin 2>$null
if ($LASTEXITCODE -ne 0) {
    Write-Host "Adding origin remote: $RemoteUrl"
    git remote add origin $RemoteUrl
} elseif ($remote -ne $RemoteUrl) {
    Write-Host "Updating origin remote from $remote to $RemoteUrl"
    git remote set-url origin $RemoteUrl
} else {
    Write-Host "Origin remote already configured as $RemoteUrl"
}

Write-Host "Creating branch: $BranchName"

git checkout -b $BranchName
if ($LASTEXITCODE -ne 0) {
    Write-Error "Failed to create or switch to branch $BranchName."
    exit 1
}

Write-Host "Staging all files..."
git add .

Write-Host "Committing changes..."
git commit -m "$CommitMessage"
if ($LASTEXITCODE -ne 0) {
    Write-Error "No changes were committed or commit failed."
    exit 1
}

Write-Host "Pushing branch to origin..."
git push -u origin $BranchName
if ($LASTEXITCODE -ne 0) {
    Write-Error "Push failed. Ensure your git credentials are configured and remote exists."
    exit 1
}

Write-Host "Success! Code pushed to origin/$BranchName"
