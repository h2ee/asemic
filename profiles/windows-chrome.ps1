# Windows 전시 노트북 전용 — 전시 화면(output.html)을 띄우는 Chrome. 맥에서는 쓰지 않는다.
#   powershell -ExecutionPolicy Bypass -File profiles\windows-chrome.ps1          (외부 모니터에 전체 화면)
#   powershell -ExecutionPolicy Bypass -File profiles\windows-chrome.ps1 -Kiosk   (키오스크, Alt+F4로만 나감)
#
# - 외부 모니터(주 모니터가 아닌 것 중 가장 큰 것, 없으면 주 모니터)에 바로 전체 화면으로 띄운다 — 창을 옮기거나 F11을 누를 필요 없음.
#   ⚠️ 이 노트북(ASUS) 키보드의 F11은 기본이 "절전" 키다(Fn+F11이 진짜 F11). 2026-11-29 F11을 눌러 절전에 들어갔다 나온 뒤 Chrome이 멈췄다.
# - 이미 떠 있는 전시용 Chrome은 닫고 새로 띄운다 — 창이 멈췄을 때도 이걸 다시 실행하면 된다.
#
# 왜 이 Chrome인가 (2026-11-27): 큰 화면(4K 캔버스)에서 대답이 드러나는 동안 글자 영역이 아주 짧게, 불규칙하게 비었다(맥 전시 모니터에서도 보던 것).
# Chrome이 화면 합성에 쓰는 GPU 메모리 한도를 넘어 그 프레임에서 일부 레이어를 빼고 그리는 것 —
# 화면을 칸별로 떠서 센 결과 signal 60초 동안 "글자 영역이 한순간 빈" 프레임이 31·81번 → 이 옵션으로 1·4번.
# 캔버스 해상도를 낮추는 것(?dpr_budget=)과 --disable-direct-composition은 효과 없었다.
#
# 따로 된 Chrome 프로필(%LOCALAPPDATA%\asemic-chrome)로 띄운다 — 옵션은 Chrome을 새로 켤 때만 먹는데,
# 평소 쓰는 Chrome이 열려 있으면 거기에 창만 붙고 옵션이 무시되기 때문. 웹캠·시리얼 포트 허락은 이 프로필에 한 번만 하면 남는다.
#
# 그래픽 경로 = D3D11(Windows Chrome 기본) (2026-11-29): Vulkan·OpenGL은 셰이더 컴파일은 빠르지만(첫 글자 멈춤 0.9·2.2초)
# 4K 외부 모니터에 내보내는 게 막혀 초당 4~8프레임밖에 안 나왔다(D3D11은 56~60). D3D11의 mycelium 첫 컴파일(~75초) 멈춤은
# 페이지가 receiver를 띄울 때 백그라운드로 미리 컴파일해서 막는다(profiles/windows.json warmupShaders, mycelium.warmUp) — docs/windows-setup.md 7절
param([switch]$Kiosk, [string]$Url = 'http://localhost:5173/asemic/src/dev/output.html', [int]$GpuMemMb = 6144,
    [ValidateSet('d3d11', 'vulkan', 'gl')][string]$Angle = 'd3d11')

$chrome = 'C:\Program Files\Google\Chrome\Application\chrome.exe'
if (-not (Test-Path $chrome)) { Write-Error "Chrome이 없다: $chrome"; exit 1 }
$profileDir = "$env:LOCALAPPDATA\asemic-chrome"

# 떠 있는 전시용 Chrome 닫기(평소 Chrome은 건드리지 않는다)
$old = Get-CimInstance Win32_Process | Where-Object { $_.Name -eq 'chrome.exe' -and $_.CommandLine -like "*$profileDir*" }
if ($old) {
    Write-Host '떠 있던 전시용 Chrome을 닫는다'
    # 먼저 정상 종료를 청한다(창 닫기) — 바로 강제 종료하면 다음 실행 때 "페이지를 복원하시겠습니까?"가 뜬다. 멈춰 있으면 5초 뒤 강제로
    $old | Where-Object { $_.CommandLine -notlike '*--type=*' } | ForEach-Object {
        $bp = Get-Process -Id $_.ProcessId -ErrorAction SilentlyContinue
        if ($bp) { [void]$bp.CloseMainWindow() }
    }
    for ($i = 0; $i -lt 10 -and (Get-CimInstance Win32_Process | Where-Object { $_.Name -eq 'chrome.exe' -and $_.CommandLine -like "*$profileDir*" }); $i++) { Start-Sleep -Milliseconds 500 }
    Get-CimInstance Win32_Process | Where-Object { $_.Name -eq 'chrome.exe' -and $_.CommandLine -like "*$profileDir*" } |
        ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }
    Start-Sleep 1
}

# "페이지를 복원하시겠습니까?" 막기 — 지난번이 비정상 종료(멈춤·강제 종료·절전)였으면 프로필에 Crashed로 남아 다음 실행 때 팝업이 뜬다.
# 띄우기 전에 정상 종료로 고쳐 둔다(아래 --hide-crash-restore-bubble과 이중으로)
$prefs = Join-Path $profileDir 'Default\Preferences'
if (Test-Path $prefs) {
    $raw = [IO.File]::ReadAllText($prefs)
    $fixed = $raw -replace '"exit_type":"[A-Za-z]+"', '"exit_type":"Normal"' -replace '"exited_cleanly":false', '"exited_cleanly":true'
    if ($fixed -ne $raw) { [IO.File]::WriteAllText($prefs, $fixed, (New-Object Text.UTF8Encoding $false)) }
}

# 띄울 모니터 — Chrome의 --window-position은 이 좌표계(DPI 가상화된 화면 좌표)로 맞는다(2026-11-29 확인)
Add-Type -AssemblyName System.Windows.Forms
$target = [System.Windows.Forms.Screen]::AllScreens | Where-Object { -not $_.Primary } |
    Sort-Object { $_.Bounds.Width * $_.Bounds.Height } -Descending | Select-Object -First 1
if (-not $target) { $target = [System.Windows.Forms.Screen]::PrimaryScreen; Write-Host '외부 모니터가 없다 — 주 모니터에 띄운다' }
else { Write-Host "외부 모니터 $($target.DeviceName)에 띄운다" }
$pos = "$($target.Bounds.X + 100),$($target.Bounds.Y + 100)"

$chromeArgs = @(
    "--user-data-dir=$profileDir",
    "--force-gpu-mem-available-mb=$GpuMemMb",
    "--use-angle=$Angle",
    "--window-position=$pos",
    '--no-first-run', '--no-default-browser-check',
    '--hide-crash-restore-bubble',
    $(if ($Kiosk) { '--kiosk' } else { '--start-fullscreen' }),
    $Url
)
Start-Process $chrome -ArgumentList $chromeArgs
