# Windows 전시 노트북 전용 — Ollama를 내장 GPU(Radeon 780M)에서 돌린다. 맥에서는 쓰지 않는다.
#   powershell -ExecutionPolicy Bypass -File profiles\windows-ollama.ps1
#
# 왜 (2026-11-27 측정): 화면(Chrome, signal 4K)과 LLM이 같은 RTX 4060을 쓰면 서로 늦어진다 —
# gemma4:e4b 대답이 혼자일 땐 0.5초인데 signal을 그리는 중엔 중앙값 5.4초, 16번 중 3번은 12초를 넘었다.
# LLM을 780M으로 옮기면 화면이 그리는 중에도 1.1~2.0초로 고르다(Chrome은 4060을 그대로 쓴다).
#
# Ollama 트레이 앱은 로그인할 때 4060(CUDA)으로 다시 뜨므로 전시 날마다 이걸 한 번 실행한다.
# 끄고 기본으로 되돌리기: 이 창을 닫고 시작 메뉴에서 Ollama를 다시 켠다(또는 재로그인).

$exe = "$env:LOCALAPPDATA\Programs\Ollama\ollama.exe"
if (-not (Test-Path $exe)) { Write-Error "Ollama가 없다: $exe"; exit 1 }

Get-Process | Where-Object Name -like 'ollama*' | Stop-Process -Force
Start-Sleep 2

$env:OLLAMA_IGPU_ENABLE = '1'        # 내장 GPU를 쓴다(기본은 버림)
$env:CUDA_VISIBLE_DEVICES = '-1'     # 4060(CUDA)은 안 보이게
$env:GGML_VK_VISIBLE_DEVICES = '1'   # Vulkan 장치 중 780M만 (0 = 4060, 1 = 780M — 2026-11-27 이 노트북 기준)

Write-Host 'Ollama → Radeon 780M. 이 창을 열어 둔다(닫으면 LLM이 꺼진다).'
Write-Host '확인: 로그에 "inference compute ... AMD Radeon 780M" 이 한 줄만 있어야 한다.'
& $exe serve
