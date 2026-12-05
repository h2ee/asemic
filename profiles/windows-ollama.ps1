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

# 서버는 이 창에 붙여 띄운다(로그가 여기 찍히고, 창을 닫으면 같이 꺼진다)
$server = Start-Process $exe -ArgumentList 'serve' -NoNewWindow -PassThru

# 모델 미리 올리기 (2026-11-29) — 안 하면 첫 관람객 대답이 모델을 메모리에 올리느라 15~20초 걸린다.
# 전시 페이지가 쓰는 모델(profiles/windows.json llm.model)을 같은 옵션(생각 끔, keep_alive -1 = 안 내림)으로 한 번 부른다
$model = 'gemma4:e4b-it-qat'
try { $model = (Get-Content (Join-Path $PSScriptRoot 'windows.json') -Raw -Encoding UTF8 | ConvertFrom-Json).llm.model } catch {}
$up = $false
for ($i = 0; $i -lt 60 -and -not $server.HasExited; $i++) {
    try { Invoke-RestMethod http://localhost:11434/api/version -TimeoutSec 2 | Out-Null; $up = $true; break } catch { Start-Sleep 1 }
}
if ($up) {
    Write-Host "모델 미리 올리는 중: $model ..."
    $body = @{ model = $model; stream = $false; think = $false; keep_alive = -1; options = @{ num_predict = 1 }
        messages = @(@{ role = 'user'; content = 'hi' }) } | ConvertTo-Json -Depth 4
    $t = [Diagnostics.Stopwatch]::StartNew()
    try {
        Invoke-RestMethod http://localhost:11434/api/chat -Method Post -Body $body -ContentType 'application/json' -TimeoutSec 180 | Out-Null
        Write-Host ("모델 준비 끝 ({0:N1}초) — 이제 대답이 바로 나온다" -f $t.Elapsed.TotalSeconds)
    } catch {
        Write-Host "모델 미리 올리기 실패: $($_.Exception.Message) — 첫 대답만 느릴 뿐 전시는 된다. ollama list에 $model 이 있나 확인"
    }
} else {
    Write-Host 'Ollama 서버가 안 떴다 — 위 로그를 확인'
}

Wait-Process -Id $server.Id
