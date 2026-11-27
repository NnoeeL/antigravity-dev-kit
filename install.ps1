<#
.SYNOPSIS
  1-Click Installer for Farrel Dev Kit (farrel-dev-kit v2.0)
  Installs the plugin, rules, and 8 skills into Antigravity / Gemini Desktop (~/.gemini/config/plugins/farrel-dev-kit).
#>
param(
    [switch]$WorkspaceOnly
)

$ErrorActionPreference = "Stop"
$SourceDir = Split-Path -Parent $MyInvocation.MyCommand.Path

if ($WorkspaceOnly) {
    $DestDir = Join-Path (Get-Location) ".agents"
    Write-Host "📦 Installing Farrel Dev Kit into workspace (.agents/)..." -ForegroundColor Cyan
    New-Item -ItemType Directory -Path $DestDir -Force | Out-Null
    Copy-Item -Path (Join-Path $SourceDir "rules") -Destination $DestDir -Recurse -Force
    Copy-Item -Path (Join-Path $SourceDir "skills") -Destination $DestDir -Recurse -Force
    Write-Host "✅ Installed to workspace: $DestDir" -ForegroundColor Green
    exit 0
}

$GlobalPluginDir = Join-Path $HOME ".gemini\config\plugins\farrel-dev-kit"
Write-Host "🚀 Installing Farrel Dev Kit v2.0 to Antigravity Global Plugins..." -ForegroundColor Cyan
New-Item -ItemType Directory -Path $GlobalPluginDir -Force | Out-Null

$ItemsToCopy = @("plugin.json", "README.md", "LICENSE", "assets", "rules", "skills")
foreach ($item in $ItemsToCopy) {
    $src = Join-Path $SourceDir $item
    if (Test-Path $src) {
        Copy-Item -Path $src -Destination $GlobalPluginDir -Recurse -Force
    }
}

Write-Host "✅ Successfully installed Farrel Dev Kit v2.0!" -ForegroundColor Green
Write-Host "📍 Location : $GlobalPluginDir" -ForegroundColor Gray
Write-Host "🔗 Manage in Antigravity: customization://farrel-dev-kit" -ForegroundColor Yellow
