# 悦妳莱 · Cloudflare Pages 一键部署
# 用法：powershell -ExecutionPolicy Bypass -File .\scripts\release.ps1

$ErrorActionPreference = "Stop"

# 切换到仓库根目录（脚本位于 scripts/）
$RepoRoot = Split-Path -Parent $PSScriptRoot
Set-Location $RepoRoot

Write-Host "========================================================" -ForegroundColor Cyan
Write-Host "  悦妳莱 · 科技美肤空间  Cloudflare Pages 部署" -ForegroundColor Cyan
Write-Host "========================================================" -ForegroundColor Cyan
Write-Host "仓库根目录: $RepoRoot"
Write-Host ""

# 前置检查
if (-not (Get-Command npx -ErrorAction SilentlyContinue)) {
    Write-Host "[错误] 未检测到 npx，请先安装 Node.js (https://nodejs.org)" -ForegroundColor Red
    exit 1
}

# 执行部署
Write-Host ">>> 正在部署到 Cloudflare Pages (project: ynl-homepage, branch: main) ..." -ForegroundColor Yellow
Write-Host ""

npx wrangler pages deploy . --project-name ynl-homepage --branch main --commit-dirty=true

if ($LASTEXITCODE -eq 0) {
    Write-Host ""
    Write-Host "========================================================" -ForegroundColor Green
    Write-Host "  ✅ 部署成功" -ForegroundColor Green
    Write-Host "  线上地址: https://ynl-homepage.pages.dev" -ForegroundColor Green
    Write-Host "========================================================" -ForegroundColor Green
} else {
    Write-Host ""
    Write-Host "[错误] 部署失败，退出码: $LASTEXITCODE" -ForegroundColor Red
    Write-Host "如果是首次部署，请先运行: npx wrangler@latest login" -ForegroundColor Yellow
    exit $LASTEXITCODE
}
