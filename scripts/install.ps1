# Claude CSS Refactor Tools - Windows PowerShell Installer

Write-Host "🎨 Installing Claude CSS Refactor Tools..." -ForegroundColor Cyan

# Create .claude directory structure
New-Item -ItemType Directory -Force -Path ".claude/commands"
New-Item -ItemType Directory -Force -Path ".claude/agents" 
New-Item -ItemType Directory -Force -Path ".claude/hooks"

Write-Host "✅ Installation complete!" -ForegroundColor Green
Write-Host "Run 'claude' and then '/hooks' to register the hook."