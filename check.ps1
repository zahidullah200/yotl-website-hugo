# check.ps1 - Pre-launch check for the YOTL website. No Node.js needed, only Hugo.
#
#   .\check.ps1          List every placeholder, then try the production build (into the live-build folder).
#   .\check.ps1 -List    Only list the placeholders.
#
# If Windows says running scripts is disabled, use:
#   powershell -ExecutionPolicy Bypass -File .\check.ps1
#
# A placeholder is any item marked "dummy: true" or "needs_approval: true" in
# the data/ or content/ folders. The production build (plain "hugo") refuses to
# finish while any remain, and also refuses live text that uses the word
# "international". See EDITING.md.
param([switch]$List)

Set-Location $PSScriptRoot

Write-Host ""
Write-Host "Placeholders still waiting for approval:" -ForegroundColor Cyan
$files = Get-ChildItem -Path data, content -Recurse -Include *.yaml, *.yml, *.md
$hits = $files | Select-String -Pattern '^\s*(-\s*)?(dummy|needs_approval):\s*true\s*$'
$items = @()
$prev = $null
foreach ($h in $hits) {
    $flag = $h.Matches[0].Groups[2].Value
    # Two flags on neighbouring lines belong to the same item: show it once.
    if ($prev -and $prev.Path -eq $h.Path -and $h.LineNumber -eq $prev.Line + 1) {
        $items[-1].Flags += ", $flag"; $prev.Line = $h.LineNumber; continue
    }
    $lines = Get-Content -LiteralPath $h.Path
    $label = ""
    # Look at the next few lines for a name, label, heading or text to show.
    for ($i = $h.LineNumber; $i -lt [Math]::Min($lines.Count, $h.LineNumber + 6); $i++) {
        if ($lines[$i] -match '^\s*(name|label|heading|text|id):\s*(.+)$') { $label = $Matches[2].Trim("'", '"', ' '); break }
        if ($lines[$i] -match '^\s*-\s+(.+)$' -and -not $label) { $label = $Matches[1].Trim("'", '"', ' '); break }
    }
    if ($label.Length -gt 70) { $label = $label.Substring(0, 67) + "..." }
    $rel = Resolve-Path -LiteralPath $h.Path -Relative
    $items += [pscustomobject]@{ File = $rel; Line = $h.LineNumber; Label = $label; Flags = $flag }
    $prev = [pscustomobject]@{ Path = $h.Path; Line = $h.LineNumber }
}
foreach ($it in $items) { Write-Host ("  {0}, line {1}: {2}  [{3}]" -f $it.File, $it.Line, $it.Label, $it.Flags) }
Write-Host ("Total: {0}" -f $items.Count)

if ($List) { exit 0 }

Write-Host ""
Write-Host "Running the production build (hugo --environment production --minify)..." -ForegroundColor Cyan
if (Test-Path live-build) { Remove-Item -Recurse -Force live-build }
& hugo --environment production --minify --destination live-build
if ($LASTEXITCODE -eq 0) {
    Write-Host ""
    Write-Host "PASSED. The finished website is in the 'live-build' folder, ready to upload." -ForegroundColor Green
    exit 0
} else {
    Write-Host ""
    if (Test-Path live-build) { Remove-Item -Recurse -Force live-build }
    Write-Host "NOT READY. Fix or approve the items listed above (see EDITING.md), then run this again." -ForegroundColor Yellow
    exit 1
}
