Write-Host "Building project to docs/..." -ForegroundColor Cyan
$env:VITE_ENABLE_CHAT = "false"
npm run build
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

Write-Host "Preparing GitHub Pages assets..." -ForegroundColor Cyan
New-Item -Path docs/.nojekyll -ItemType File -Force | Out-Null
Copy-Item -Path docs/index.html -Destination docs/404.html -Force

Write-Host "Checking deployment branch..." -ForegroundColor Cyan
$branch = git branch --show-current
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
if ($branch -ne "main") {
    Write-Error "Run this deployment from the main branch (currently on '$branch')."
    exit 1
}

Write-Host "Checking GitHub Pages workflow source..." -ForegroundColor Cyan
$workflowFiles = @(git ls-tree -r --name-only HEAD .github/workflows)
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
if ($workflowFiles.Count -gt 0) {
    Write-Error "This repository uses a GitHub Actions workflow for Pages. Push the source changes and let that workflow publish docs/."
    exit 1
}

Write-Host "Committing the built site for GitHub Pages..." -ForegroundColor Cyan
git add -A -- docs assets index.html 404.html .nojekyll README.md deploy.ps1 vite.config.js src
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

git diff --cached --quiet -- docs assets index.html 404.html .nojekyll README.md deploy.ps1 vite.config.js src
$diffExitCode = $LASTEXITCODE
if ($diffExitCode -eq 1) {
    git commit --only -m "Deploy Portfolio to GitHub Pages" -m "Co-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>" -- docs assets index.html 404.html .nojekyll README.md deploy.ps1 vite.config.js src
    if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
} elseif ($diffExitCode -ne 0) {
    exit $diffExitCode
} else {
    Write-Host "No deployment file changes to commit." -ForegroundColor Yellow
}

git push origin HEAD:main
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

Write-Host "Deployment pushed! GitHub Pages URL: https://blitto225.github.io/portfolio-bged225/" -ForegroundColor Green
