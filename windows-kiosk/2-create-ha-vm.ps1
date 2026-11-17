# Step 2 - Create and start the Home Assistant OS virtual machine in Hyper-V.
# Run in an ADMIN PowerShell after enabling Hyper-V and rebooting:
#   powershell -ExecutionPolicy Bypass -File "C:\Users\Family\devProjects\my-skylight-calendar\windows-kiosk\2-create-ha-vm.ps1"

$ErrorActionPreference = 'Stop'
$VmName     = 'HomeAssistant'
$BaseDir    = 'C:\Users\Family\HomeAssistant'
$Zip        = Join-Path $BaseDir 'download\haos_ova-18.4.vhdx.zip'
$VmDir      = Join-Path $BaseDir 'vm'
$SwitchName = 'HA-External'

if (Get-VM -Name $VmName -ErrorAction SilentlyContinue) { throw "A VM named '$VmName' already exists." }
if (-not (Test-Path $Zip)) { throw "Image not found: $Zip" }

# 1. Unzip the disk image
New-Item -ItemType Directory -Force $VmDir | Out-Null
Expand-Archive -Path $Zip -DestinationPath $VmDir -Force
$Vhdx = Get-ChildItem $VmDir -Filter *.vhdx | Select-Object -First 1
Write-Host "Disk: $($Vhdx.FullName)"

# 2. External switch bridged to the Wi-Fi adapter, so HA gets its own LAN IP
#    (your network drops for a few seconds while this is created)
if (-not (Get-VMSwitch -Name $SwitchName -ErrorAction SilentlyContinue)) {
    $nic = Get-NetAdapter -Physical | Where-Object Status -eq 'Up' | Select-Object -First 1
    Write-Host "Creating external switch on '$($nic.Name)'..."
    New-VMSwitch -Name $SwitchName -NetAdapterName $nic.Name -AllowManagementOS $true | Out-Null
}

# 3. Generation 2 VM, Secure Boot off (required by HAOS), 2 CPUs, 4 GB RAM
New-VM -Name $VmName -Generation 2 -MemoryStartupBytes 4GB -VHDPath $Vhdx.FullName -SwitchName $SwitchName -Path $VmDir | Out-Null
Set-VM -Name $VmName -ProcessorCount 2 -StaticMemory -AutomaticStartAction Start -AutomaticStartDelay 0 -AutomaticStopAction ShutDown -CheckpointType Disabled
Set-VMFirmware -VMName $VmName -EnableSecureBoot Off
Resize-VHD -Path $Vhdx.FullName -SizeBytes 64GB -ErrorAction SilentlyContinue
Start-VM -Name $VmName

Write-Host ""
Write-Host "Home Assistant VM started. First boot takes ~5-20 minutes." -ForegroundColor Green
Write-Host "Then open http://homeassistant.local:8123 in Edge (or check your router for the VM's IP)."
Write-Host "VM will auto-start whenever Windows boots."
