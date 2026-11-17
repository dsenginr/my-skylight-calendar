# Step 1 - Turn on Hyper-V (Windows 11 Pro). Run in an ADMIN PowerShell, then reboot.
#   Right-click Start -> "Terminal (Admin)", then:
#   powershell -ExecutionPolicy Bypass -File "C:\Users\Family\devProjects\my-skylight-calendar\windows-kiosk\1-enable-hyperv.ps1"

Enable-WindowsOptionalFeature -Online -FeatureName Microsoft-Hyper-V-All -All -NoRestart
Write-Host ""
Write-Host "Hyper-V enabled. Restart the PC now, then run 2-create-ha-vm.ps1 (also as admin)." -ForegroundColor Green
