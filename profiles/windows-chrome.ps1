# Windows 전시 노트북 전용 — 전시 화면(output.html)을 띄우는 Chrome. 맥에서는 쓰지 않는다.
#   powershell -ExecutionPolicy Bypass -File profiles\windows-chrome.ps1          (전체 화면, F11로 풀림)
#   powershell -ExecutionPolicy Bypass -File profiles\windows-chrome.ps1 -Kiosk   (키오스크, Alt+F4로만 나감)
#
# 왜 (2026-11-27): 큰 화면(4K 캔버스)에서 대답이 드러나는 동안 글자 영역이 아주 짧게, 불규칙하게 비었다(맥 전시 모니터에서도 보던 것).
# Chrome이 화면 합성에 쓰는 GPU 메모리 한도를 넘어 그 프레임에서 일부 레이어를 빼고 그리는 것 —
# 화면을 칸별로 떠서 센 결과 signal 60초 동안 "글자 영역이 한순간 빈" 프레임이 31·81번 → 이 옵션으로 1·4번.
# 캔버스 해상도를 낮추는 것(?dpr_budget=)과 --disable-direct-composition은 효과 없었다.
#
# 따로 된 Chrome 프로필(%LOCALAPPDATA%\asemic-chrome)로 띄운다 — 옵션은 Chrome을 새로 켤 때만 먹는데,
# 평소 쓰는 Chrome이 열려 있으면 거기에 창만 붙고 옵션이 무시되기 때문. 웹캠·시리얼 포트 허락은 이 프로필에 한 번만 하면 남는다.
param([switch]$Kiosk, [string]$Url = 'http://localhost:5173/asemic/src/dev/output.html', [int]$GpuMemMb = 6144)

$chrome = 'C:\Program Files\Google\Chrome\Application\chrome.exe'
if (-not (Test-Path $chrome)) { Write-Error "Chrome이 없다: $chrome"; exit 1 }
$chromeArgs = @(
    "--user-data-dir=$env:LOCALAPPDATA\asemic-chrome",
    "--force-gpu-mem-available-mb=$GpuMemMb",
    '--no-first-run', '--no-default-browser-check',
    $(if ($Kiosk) { '--kiosk' } else { '--start-fullscreen' }),
    $Url
)
Start-Process $chrome -ArgumentList $chromeArgs
