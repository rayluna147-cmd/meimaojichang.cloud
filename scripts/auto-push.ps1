param(
  [string]$Message = "chore: update site content $(Get-Date -Format 'yyyy-MM-dd HH:mm')"
)

$ErrorActionPreference = "Stop"

if (-not (Test-Path ".git")) {
  Write-Error "当前目录尚未初始化 Git 仓库，请先运行 git init 并添加 origin 远程仓库。"
  exit 1
}

$remote = git remote get-url origin 2>$null
if (-not $remote) {
  Write-Error "尚未配置 GitHub 远程仓库 origin。请先执行: git remote add origin https://github.com/<你的用户名>/<仓库名>.git"
  exit 1
}

git add -A
$changes = git status --porcelain
if (-not $changes) {
  Write-Host "[auto-push] 工作区无新增改动，跳过提交。"
  exit 0
}

git commit -m $Message
git push -u origin main
Write-Host "[auto-push] 已成功自动推送至 $remote (main 分支)。"
