# Step 3 - Open the calendar full-screen on the touchscreen every time you log in.
# Run as your normal user (no admin needed):
#   powershell -ExecutionPolicy Bypass -File "C:\Users\Family\devProjects\my-skylight-calendar\windows-kiosk\3-install-kiosk.ps1" -Url "http://192.168.1.220/dashboard-skylight/family-calendar"
#
# Exit kiosk: Alt+F4 (or swipe from the left / Ctrl+Alt+Del with a keyboard).

param(
    [string]$Url = 'http://192.168.1.220/dashboard-skylight/family-calendar',
    [switch]$NoLaunch
)

$Edge    = 'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe'
$ProfileDir = 'C:\Users\Family\HomeAssistant\edge-kiosk-profile'   # separate profile so the HA login is remembered
$Startup = [Environment]::GetFolderPath('Startup')
$Lnk     = Join-Path $Startup 'Skylight Calendar.lnk'

New-Item -ItemType Directory -Force $ProfileDir | Out-Null

$edgeArgs = @(
    "--app=$Url"
    '--start-fullscreen'
    "--user-data-dir=`"$ProfileDir`""
    '--no-first-run'
    '--disable-features=TranslateUI,msUndersideButton'
    '--disable-pinch'
    '--overscroll-history-navigation=0'
) -join ' '

$ws = New-Object -ComObject WScript.Shell
$sc = $ws.CreateShortcut($Lnk)
$sc.TargetPath = $Edge
$sc.Arguments  = $edgeArgs
$sc.WorkingDirectory = Split-Path $Edge
$sc.Save()

# Also put a copy on the desktop for relaunching
Copy-Item $Lnk (Join-Path ([Environment]::GetFolderPath('Desktop')) 'Skylight Calendar.lnk') -Force

Write-Host "Kiosk shortcut installed: $Lnk" -ForegroundColor Green
if (-not $NoLaunch) {
    Write-Host "Launching now. Log in to Home Assistant once and tick 'Keep me logged in'."
    Start-Process $Lnk
}
