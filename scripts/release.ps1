# 悦妳莱 · 版本发布脚本
#
# 作用：
#   1. 将本次发布版本写入 VERSION 与全部 HTML 页脚的 [data-site-version]
#   2. 提交版本信息变更
#   3. 创建并推送 annotated Git tag（例如 v1.0.0）
#   4. GitHub Actions 只在收到 v* tag 时部署到 /opt/homepage
#
# 用法：
#   powershell -ExecutionPolicy Bypass -File .\scripts\release.ps1
#   powershell -ExecutionPolicy Bypass -File .\scripts\release.ps1 -Version 1.0.0

[CmdletBinding()]
param(
    [string]$Version
)

$ErrorActionPreference = "Stop"
$RepoRoot = Split-Path -Parent $PSScriptRoot
Set-Location $RepoRoot

function Write-Step([string]$Message) {
    Write-Host "`n>>> $Message" -ForegroundColor Yellow
}

function Invoke-Git {
    param(
        [Parameter(Mandatory = $true)]
        [string[]]$GitArguments
    )

    & git @GitArguments
    if ($LASTEXITCODE -ne 0) {
        throw "git $($GitArguments -join ' ') 执行失败（退出码 $LASTEXITCODE）"
    }
}

Write-Host "========================================================" -ForegroundColor Cyan
Write-Host "  悦妳莱 · 科技美肤空间  版本发布" -ForegroundColor Cyan
Write-Host "========================================================" -ForegroundColor Cyan
Write-Host "仓库根目录: $RepoRoot"

if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
    Write-Host "[错误] 未检测到 git，请先安装 Git for Windows。" -ForegroundColor Red
    exit 1
}

Write-Step "同步远端引用并检查工作区"
Invoke-Git @("fetch", "origin", "main", "--tags")

$branch = (& git branch --show-current | Out-String).Trim()
if ($branch -ne "main") {
    Write-Host "[错误] 发布必须在 main 分支执行，当前分支：$branch" -ForegroundColor Red
    exit 1
}

$status = @(& git status --porcelain)
if ($status.Count -gt 0) {
    Write-Host "[错误] 工作区存在未提交更改。请先提交或暂存后再执行发布：" -ForegroundColor Red
    $status | ForEach-Object { Write-Host "  $_" -ForegroundColor Red }
    exit 1
}

$localMain = (& git rev-parse main | Out-String).Trim()
$remoteMain = (& git rev-parse origin/main | Out-String).Trim()
if ($localMain -ne $remoteMain) {
    Write-Host "[错误] 本地 main 与 origin/main 不一致，请先同步后再发布。" -ForegroundColor Red
    exit 1
}

$latestTag = (& git tag --list "v*" --sort=-v:refname | Select-Object -First 1 | Out-String).Trim()
$suggestedVersion = "1.0.0"
if ($latestTag -match "^v?(\d+)\.(\d+)\.(\d+)$") {
    $suggestedVersion = "$($Matches[1]).$($Matches[2]).$([int]$Matches[3] + 1)"
}

if (-not $Version) {
    if ([Console]::IsInputRedirected) {
        $Version = $suggestedVersion
    }
    else {
        $entered = Read-Host "请输入发布版本号（直接回车使用 $suggestedVersion）"
        $Version = if ([string]::IsNullOrWhiteSpace($entered)) { $suggestedVersion } else { $entered.Trim() }
    }
}

$Version = $Version.Trim()
if ($Version.StartsWith("v")) { $Version = $Version.Substring(1) }
if ($Version -notmatch "^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?$") {
    Write-Host "[错误] 版本号必须符合 SemVer，例如 1.0.0、1.0.1-beta.1。当前值：$Version" -ForegroundColor Red
    exit 1
}

$TagName = "v$Version"
$existingLocalTag = (& git tag --list $TagName | Out-String).Trim()
$existingRemoteTag = (& git ls-remote --tags origin "refs/tags/$TagName" | Out-String).Trim()
if ($existingLocalTag -or $existingRemoteTag) {
    Write-Host "[错误] Tag $TagName 已存在，请使用新的版本号。" -ForegroundColor Red
    exit 1
}

Write-Step "写入版本信息 $TagName"
$utf8NoBom = New-Object System.Text.UTF8Encoding($false)
[System.IO.File]::WriteAllText((Join-Path $RepoRoot "VERSION"), "$Version`n", $utf8NoBom)

$versionPattern = '(<span\b[^>]*\bdata-site-version\b[^>]*>)[^<]*(</span>)'
$htmlFiles = @(Get-ChildItem -Path $RepoRoot -Recurse -Filter "*.html" -File |
    Where-Object { $_.FullName -notmatch "[\\/]\.git([\\/]|$)" })

$markerFiles = @($htmlFiles | Where-Object {
    [System.IO.File]::ReadAllText($_.FullName) -match $versionPattern
})

if ($markerFiles.Count -eq 0) {
    Write-Host "[错误] 未在任何 HTML 中找到 data-site-version 版本标记。" -ForegroundColor Red
    exit 1
}

$updatedCount = 0
foreach ($file in $markerFiles) {
    $html = [System.IO.File]::ReadAllText($file.FullName)
    $replacement = '${1}' + $TagName + '${2}'
    $updated = [regex]::Replace($html, $versionPattern, $replacement)

    if ($updated -ne $html) {
        [System.IO.File]::WriteAllText($file.FullName, $updated, $utf8NoBom)
        $updatedCount++
        Write-Host "  已更新 $($file.FullName.Substring($RepoRoot.Length + 1))"
    }
}

if ($updatedCount -ne $markerFiles.Count) {
    Write-Host "[错误] 版本标记更新不完整：应更新 $($markerFiles.Count) 个文件，实际更新 $updatedCount 个。" -ForegroundColor Red
    exit 1
}

Write-Step "提交版本信息并创建 Tag $TagName"
Invoke-Git @("add", "VERSION")
Invoke-Git @("add", "-u")

$stagedFiles = @(& git diff --cached --name-only)
if ($stagedFiles.Count -eq 0) {
    Write-Host "[错误] 没有可提交的版本变更。" -ForegroundColor Red
    exit 1
}

Invoke-Git @("commit", "-m", "chore(release): $TagName", "-m", "Record the release version for tag-based deployment.")
Invoke-Git @("tag", "-a", $TagName, "-m", "Release $TagName")

Write-Step "推送 main 与 Tag $TagName"
Invoke-Git @("push", "origin", "main")
Invoke-Git @("push", "origin", $TagName)

Write-Host "`n========================================================" -ForegroundColor Green
Write-Host "  ✅ 发布标签 $TagName 已推送" -ForegroundColor Green
Write-Host "  GitHub Actions 将仅根据该 Tag 部署到生产服务器。" -ForegroundColor Green
Write-Host "  发布记录：https://github.com/hejingkan2005/ynl-homepage/actions" -ForegroundColor Green
Write-Host "  线上网站：https://www.yuenilai.com" -ForegroundColor Green
Write-Host "========================================================" -ForegroundColor Green
