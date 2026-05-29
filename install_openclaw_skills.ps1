$ErrorActionPreference = "Stop"

$sourceDir = "C:\Users\ASUS\Desktop\openclaw_skill_markdowns\openclaw_skill_markdowns\markdown_files"
$targetRoot = "C:\Users\ASUS\.codex\skills"

if (-not (Test-Path -LiteralPath $sourceDir)) {
    throw "Source directory not found: $sourceDir"
}

New-Item -ItemType Directory -Force -Path $targetRoot | Out-Null

$installed = Get-ChildItem -LiteralPath $sourceDir -Filter "*__SKILL.md" | ForEach-Object {
    $nameLine = Get-Content -LiteralPath $_.FullName -TotalCount 20 |
        Where-Object { $_ -match "^name:\s*" } |
        Select-Object -First 1

    if (-not $nameLine) {
        throw "Missing name field in $($_.FullName)"
    }

    $skillName = ($nameLine -replace "^name:\s*", "").Trim()
    $skillDir = Join-Path $targetRoot $skillName
    $skillPath = Join-Path $skillDir "SKILL.md"

    New-Item -ItemType Directory -Force -Path $skillDir | Out-Null
    Copy-Item -LiteralPath $_.FullName -Destination $skillPath -Force

    [PSCustomObject]@{
        Skill = $skillName
        InstalledTo = $skillPath
    }
}

$missing = $installed | Where-Object { -not (Test-Path -LiteralPath $_.InstalledTo) }

if ($missing) {
    $missing | Format-Table -AutoSize
    throw "Some skills were not installed."
}

$installed | Sort-Object Skill | Format-Table -AutoSize
Write-Host ""
Write-Host "Installed $($installed.Count) skills to $targetRoot"
