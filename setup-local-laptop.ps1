# ==============================================================================
# ZETICUZ · Complete Local Laptop Bootstrap (Windows PowerShell)
# Installs Node.js LTS, Git, pnpm, Vite, TypeScript, Tailwind CSS,
# Chrome DevTools MCP, Antigravity skills/rules, clones sidefolio-lp,
# starts http://localhost:3005, and opens it in Google Chrome.
# ==============================================================================
$ErrorActionPreference = "Stop"

function Refresh-Path {
    $machine = [System.Environment]::GetEnvironmentVariable("Path", "Machine")
    $user    = [System.Environment]::GetEnvironmentVariable("Path", "User")
    $env:Path = "$machine;$user"
}

Write-Host "`n[1/6] Checking Git & Node.js LTS..." -ForegroundColor Cyan
if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
    Write-Host "Installing Git via winget..."
    winget install --id Git.Git -e --source winget --accept-package-agreements --accept-source-agreements
    Refresh-Path
}
if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
    Write-Host "Installing Node.js LTS via winget..."
    winget install --id OpenJS.NodeJS.LTS -e --source winget --accept-package-agreements --accept-source-agreements
    Refresh-Path
}

Write-Host ("  Git : " + (git --version)) -ForegroundColor Green
Write-Host ("  Node: " + (node -v)) -ForegroundColor Green

Write-Host "`n[2/6] Installing global toolchain (pnpm, Vite, TypeScript, Tailwind CSS, Chrome DevTools MCP)..." -ForegroundColor Cyan
npm install -g pnpm typescript vite tailwindcss @tailwindcss/cli chrome-devtools-mcp

$TargetDir = "C:\Users\ZETICUZ\Documents\CLONE PORFOLIO"
$SkillsRoot = Join-Path $env:USERPROFILE "Projects"
New-Item -ItemType Directory -Force -Path $TargetDir, $SkillsRoot | Out-Null

Write-Host "`n[3/6] Syncing ZETIC7Z/antigravity-skills, rules, and MCP config..." -ForegroundColor Cyan
$SkillsRepo = Join-Path $SkillsRoot "antigravity-skills"
if (Test-Path $SkillsRepo) {
    git -C $SkillsRepo pull --ff-only
} else {
    git clone https://github.com/ZETIC7Z/antigravity-skills.git $SkillsRepo
}
& (Join-Path $SkillsRepo "install.ps1")

# Add chrome-devtools MCP server so local Antigravity can view, scroll, click & screenshot in Chrome
foreach ($McpPath in @(
    (Join-Path $env:USERPROFILE ".gemini\config\mcp_config.json"),
    (Join-Path $env:USERPROFILE ".gemini\antigravity\mcp_config.json")
)) {
    if (Test-Path $McpPath) {
        $json = Get-Content $McpPath -Raw | ConvertFrom-Json
        if (-not $json.mcpServers."chrome-devtools") {
            $json.mcpServers | Add-Member -MemberType NoteProperty -Name "chrome-devtools" -Value ([PSCustomObject]@{
                command = "npx"
                args    = @("-y", "chrome-devtools-mcp@latest")
            })
            $json | ConvertTo-Json -Depth 10 | Set-Content -Path $McpPath -Encoding UTF8
        }
    }
}
Write-Host "  Restored skills, GEMINI.md rules, and Framer + Context7 + Chrome DevTools MCP!" -ForegroundColor Green

Write-Host "`n[4/6] Cloning/updating ZETIC7Z/sidefolio-lp into $TargetDir..." -ForegroundColor Cyan
$SiteRepo = Join-Path $TargetDir "sidefolio-lp"
if (Test-Path $SiteRepo) {
    git -C $SiteRepo pull --ff-only
} else {
    git clone https://github.com/ZETIC7Z/sidefolio-lp.git "$SiteRepo"
}

Write-Host "`n[5/6] Starting local server on http://localhost:3005..." -ForegroundColor Cyan
Set-Location "$SiteRepo"
$serverProc = Start-Process -FilePath "node" -ArgumentList "server.mjs" -WorkingDirectory "$SiteRepo" -PassThru

# Wait for HTTP 200
$ready = $false
for ($i = 0; $i -lt 20; $i++) {
    try {
        $resp = Invoke-WebRequest -Uri "http://localhost:3005" -UseBasicParsing -TimeoutSec 2
        if ($resp.StatusCode -eq 200) { $ready = $true; break }
    } catch {}
    Start-Sleep -Milliseconds 300
}

Write-Host "`n[6/6] Opening http://localhost:3005 in Google Chrome..." -ForegroundColor Cyan
$chromePaths = @(
    "$env:ProgramFiles\Google\Chrome\Application\chrome.exe",
    "${env:ProgramFiles(x86)}\Google\Chrome\Application\chrome.exe",
    "$env:LocalAppData\Google\Chrome\Application\chrome.exe"
)
$chromeExe = $chromePaths | Where-Object { Test-Path $_ } | Select-Object -First 1
if ($chromeExe) {
    Start-Process $chromeExe "http://localhost:3005"
} else {
    Start-Process "http://localhost:3005"
}

Write-Host "`n✅ Ready! Local server PID: $($serverProc.Id)" -ForegroundColor Green
Write-Host "   Site folder : $SiteRepo" -ForegroundColor White
Write-Host "   Local URL   : http://localhost:3005" -ForegroundColor White
Write-Host "   Next step   : Open $SiteRepo in the LOCAL Antigravity desktop app to work & test directly on your laptop!" -ForegroundColor Yellow
