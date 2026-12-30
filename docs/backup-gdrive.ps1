<#
.SYNOPSIS
    Backup Rclone padronizado de ativos ignorados pelo Git no repositorio organogramas-ufrgs.
#>

[CmdletBinding()]
param(
    [string]$SourcePath = "",
    [string]$RemoteDestination = "gdrive:backup-dev/backup-organogramas-ufrgs",
    [string]$FilterFile = "",
    [switch]$DryRun,
    [switch]$DeleteExcluded
)

if ([string]::IsNullOrWhiteSpace($SourcePath)) {
    $SourcePath = Split-Path $PSScriptRoot -Parent
}
if ([string]::IsNullOrWhiteSpace($FilterFile)) {
    $FilterFile = Join-Path $PSScriptRoot "rclone-filters.txt"
}

$env:Path = (@(
    [System.Environment]::GetEnvironmentVariable("Path", "Machine"),
    [System.Environment]::GetEnvironmentVariable("Path", "User")
) | Where-Object { $_ }) -join ";"

if (-not (Get-Command rclone -ErrorAction SilentlyContinue)) {
    Write-Error "Rclone nao encontrado no PATH."
    exit 1
}
if (-not (Test-Path $FilterFile)) {
    Write-Error "Arquivo de filtros nao encontrado: $FilterFile"
    exit 1
}

$rcloneArgs = @(
    "sync",
    $SourcePath,
    $RemoteDestination,
    "--filter-from", $FilterFile,
    "--ignore-case",
    "--fast-list",
    "--transfers", "4",
    "--checkers", "8"
)
if ($DeleteExcluded) { $rcloneArgs += "--delete-excluded" }
if ($DryRun) { $rcloneArgs += "--dry-run" }

& rclone @rcloneArgs
exit $LASTEXITCODE
