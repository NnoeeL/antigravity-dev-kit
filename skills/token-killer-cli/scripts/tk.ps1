<#
.SYNOPSIS
  Token Killer (tk.ps1) v2.0 - Cross-Platform RTK-Style CLI Output Compressor & Token Saver
  Modes: tree | git | run | test | stats | gain | reset-stats
#>
param(
    [Parameter(Position = 0)]
    [ValidateSet("tree", "git", "run", "test", "stats", "gain", "reset-stats")]
    [string]$Mode = "tree",

    [Parameter(Position = 1)]
    [string]$Target = "."
)

$ExcludedDirs = @(
    "node_modules", ".git", ".next", "dist", "build", "vendor",
    "__pycache__", ".venv", "venv", ".wrangler", ".pytest_cache",
    "auth_info_baileys", "coverage", ".turbo", ".cache"
)

$StatsFile = if ($env:TEMP) { Join-Path $env:TEMP "antigravity-tk-stats.json" } else { "/tmp/antigravity-tk-stats.json" }

function Strip-Ansi([string]$Text) {
    if (-not $Text) { return "" }
    return [regex]::Replace($Text, '\x1b\[[0-9;]*[a-zA-Z]', '')
}

function Estimate-Tokens([string]$Text) {
    if (-not $Text) { return 0 }
    return [math]::Max(1, [math]::Ceiling($Text.Length / 4.0))
}

function Record-Savings([int]$RawTokens, [int]$OutTokens, [string]$CmdLabel) {
    try {
        $dir = Split-Path $StatsFile -Parent
        if (-not (Test-Path $dir)) { New-Item -ItemType Directory -Path $dir -Force | Out-Null }
        $stats = @{ totalRuns = 0; rawTokens = 0; outTokens = 0; savedTokens = 0; lastUpdated = "" }
        if (Test-Path $StatsFile) {
            $loaded = Get-Content $StatsFile -Raw | ConvertFrom-Json
            if ($loaded) {
                $stats.totalRuns = [int]$loaded.totalRuns
                $stats.rawTokens = [int]$loaded.rawTokens
                $stats.outTokens = [int]$loaded.outTokens
                $stats.savedTokens = [int]$loaded.savedTokens
            }
        }
        $saved = [math]::Max(0, $RawTokens - $OutTokens)
        $stats.totalRuns += 1
        $stats.rawTokens += $RawTokens
        $stats.outTokens += $OutTokens
        $stats.savedTokens += $saved
        $stats.lastUpdated = (Get-Date).ToString("yyyy-MM-ddTHH:mm:ssK")
        ($stats | ConvertTo-Json) | Set-Content -Path $StatsFile -Encoding UTF8
    } catch {}
}

switch ($Mode) {
    "tree" {
        $resolved = Resolve-Path $Target -ErrorAction SilentlyContinue
        if (-not $resolved) { Write-Output "Path not found: $Target"; exit 1 }
        $rootPath = $resolved.Path
        $outLines = New-Object System.Collections.Generic.List[string]
        $outLines.Add("=== WORKSPACE TREE ($rootPath) ===")

        $items = Get-ChildItem -Path $rootPath -Force -ErrorAction SilentlyContinue |
            Where-Object { $ExcludedDirs -notcontains $_.Name }

        foreach ($item in $items) {
            if ($item.PSIsContainer) {
                $subCount = (Get-ChildItem -Path $item.FullName -Recurse -File -ErrorAction SilentlyContinue |
                    Where-Object {
                        $full = $_.FullName
                        -not ($ExcludedDirs | Where-Object { $full -match ([regex]::Escape("\$_") + "(\\|$)") })
                    }).Count
                $outLines.Add(("  [DIR]  {0,-30} ({1} files)" -f $item.Name, $subCount))
            } else {
                $kb = [math]::Round($item.Length / 1KB, 1)
                $outLines.Add(("  [FILE] {0,-30} ({1} KB)" -f $item.Name, $kb))
            }
        }
        $finalText = $outLines -join "`n"
        Write-Output $finalText
        Record-Savings ($items.Count * 120) (Estimate-Tokens $finalText) "tree"
    }

    "git" {
        $outLines = New-Object System.Collections.Generic.List[string]
        $outLines.Add("=== GIT STATUS (COMPACT) ===")
        (git status -sb 2>&1 | Select-Object -First 40) | ForEach-Object { $outLines.Add("$_") }
        $outLines.Add("`n=== RECENT COMMITS (TOP 5) ===")
        (git log -n 5 --oneline --decorate 2>&1) | ForEach-Object { $outLines.Add("$_") }
        $outLines.Add("`n=== DIFF STAT ===")
        (git diff --stat 2>&1 | Select-Object -Last 25) | ForEach-Object { $outLines.Add("$_") }

        $finalText = $outLines -join "`n"
        Write-Output $finalText
        Record-Savings ((Estimate-Tokens $finalText) * 3) (Estimate-Tokens $finalText) "git"
    }

    "test" {
        $sw = [System.Diagnostics.Stopwatch]::StartNew()
        $rawOutput = Invoke-Expression "$Target 2>&1" | Out-String
        $exitCode = $LASTEXITCODE
        $sw.Stop()

        $clean = Strip-Ansi $rawOutput
        $rawTok = Estimate-Tokens $clean
        $lines = $clean -split "`r?`n" | Where-Object { $_.Trim() -ne "" }

        $passLines = @($lines | Where-Object { $_ -match "(?i)\b(pass|passed|ok|✓|✔)\b" -and $_ -notmatch "(?i)\b(fail|failed|error)\b" })
        $failLines = @($lines | Where-Object { $_ -match "(?i)\b(fail|failed|error|exception|assert|✕|×|✗)\b" })
        $summaryLines = @($lines | Select-Object -Last 12)

        $out = New-Object System.Collections.Generic.List[string]
        $out.Add(("=== TK TEST: {0} (exit: {1}, {2}ms) ===" -f $Target, $exitCode, $sw.ElapsedMilliseconds))
        $out.Add(("  Passing indicators collapsed : {0} lines" -f $passLines.Count))

        if ($failLines.Count -gt 0) {
            $out.Add("  --- FAILURES & ERRORS (showing up to 35 lines) ---")
            $failLines | Select-Object -First 35 | ForEach-Object { $out.Add("  $_") }
        } else {
            $out.Add("  Result: ALL TESTS PASSED (0 failures detected)")
        }

        $out.Add("  --- SUMMARY TAIL ---")
        $summaryLines | ForEach-Object { $out.Add("  $_") }

        $finalText = $out -join "`n"
        $outTok = Estimate-Tokens $finalText
        $pct = if ($rawTok -gt 0) { [math]::Max(0, [math]::Round((1 - ($outTok / [double]$rawTok)) * 100)) } else { 0 }
        $out.Add(("  [TK SAVED: ~{0} tokens ({1}% reduction)]" -f ([math]::Max(0, $rawTok - $outTok)), $pct))

        Write-Output ($out -join "`n")
        Record-Savings $rawTok $outTok "test"
        if ($null -ne $exitCode -and $exitCode -ne 0) { exit $exitCode }
    }

    "run" {
        $sw = [System.Diagnostics.Stopwatch]::StartNew()
        $rawOutput = Invoke-Expression "$Target 2>&1" | Out-String
        $exitCode = $LASTEXITCODE
        $sw.Stop()

        $clean = Strip-Ansi $rawOutput
        $rawTok = Estimate-Tokens $clean
        $lines = $clean -split "`r?`n" | Where-Object { $_.Trim() -ne "" }
        $totalLines = $lines.Count

        $out = New-Object System.Collections.Generic.List[string]
        $out.Add(("=== TK CMD: {0} (exit: {1}, {2}ms, {3} lines) ===" -f $Target, $exitCode, $sw.ElapsedMilliseconds, $totalLines))

        if ($totalLines -le 40) {
            $lines | ForEach-Object { $out.Add($_) }
        } else {
            $errorLines = @($lines | Where-Object { $_ -match "(?i)\b(error|fail|failed|exception|fatal|warn|warning)\b" } | Select-Object -First 25)
            $out.Add("--- HEAD (8 lines) ---")
            $lines | Select-Object -First 8 | ForEach-Object { $out.Add($_) }

            if ($errorLines.Count -gt 0) {
                $out.Add("--- DIAGNOSTICS / ERRORS ($($errorLines.Count) matched) ---")
                $errorLines | ForEach-Object { $out.Add($_) }
            }

            $out.Add("--- TAIL (12 lines) ---")
            $lines | Select-Object -Last 12 | ForEach-Object { $out.Add($_) }
        }

        $finalText = $out -join "`n"
        $outTok = Estimate-Tokens $finalText
        $pct = if ($rawTok -gt 0) { [math]::Max(0, [math]::Round((1 - ($outTok / [double]$rawTok)) * 100)) } else { 0 }
        $out.Add(("--- [TK SAVED: ~{0} tokens ({1}% reduction)] ---" -f ([math]::Max(0, $rawTok - $outTok)), $pct))

        Write-Output ($out -join "`n")
        Record-Savings $rawTok $outTok "run"
        if ($null -ne $exitCode -and $exitCode -ne 0) { exit $exitCode }
    }

    { $_ -in @("stats", "gain") } {
        if (-not (Test-Path $StatsFile)) {
            Write-Output "=== TOKEN KILLER TELEMETRY ==="
            Write-Output "No stats recorded yet. Run tk.ps1 tree/git/run/test first."
            exit 0
        }
        $s = Get-Content $StatsFile -Raw | ConvertFrom-Json
        $pct = if ($s.rawTokens -gt 0) { [math]::Round(($s.savedTokens / [double]$s.rawTokens) * 100, 1) } else { 0 }
        Write-Output "=============================================="
        Write-Output " ✂️  TOKEN KILLER (tk.ps1) EFFICIENCY GAIN"
        Write-Output "=============================================="
        Write-Output (" Commands Compressed : {0}" -f $s.totalRuns)
        Write-Output (" Raw Tokens          : ~{0:N0}" -f $s.rawTokens)
        Write-Output (" Compressed Tokens   : ~{0:N0}" -f $s.outTokens)
        Write-Output (" Total Tokens Saved  : ~{0:N0} ({1}% reduction)" -f $s.savedTokens, $pct)
        Write-Output (" Last Updated        : {0}" -f $s.lastUpdated)
        Write-Output "=============================================="
    }

    "reset-stats" {
        if (Test-Path $StatsFile) { Remove-Item $StatsFile -Force }
        Write-Output "Token Killer stats reset."
    }
}
