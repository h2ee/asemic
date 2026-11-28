#!/bin/sh
# 맥 전시 화면(output.html)을 GPU 메모리 한도를 올린 Chrome으로 띄운다 — Windows의 profiles/windows-chrome.ps1과 같은 대책.
#   sh profiles/mac-chrome.sh           (전체 화면)
#   sh profiles/mac-chrome.sh --kiosk   (키오스크)
#
# 왜 (2026-11-27, Windows 노트북에서 측정): 큰 화면(4K 캔버스)에서 대답이 드러나는 동안 글자 영역이 아주 짧게 불규칙하게 비는 것 —
# Chrome이 화면 합성에 쓰는 GPU 메모리 한도를 넘어 그 프레임에서 일부 레이어를 빼고 그린다. 한도를 올리면 60초에 31·81번 → 1·4번.
# 맥 전시 모니터에서 보던 깜박임도 같은 것으로 보이지만 맥에서는 아직 확인 전이다.
#
# 평소 Chrome과 따로 된 프로필로 새 Chrome을 띄운다(옵션은 Chrome을 새로 켤 때만 먹는다).
# 웹캠·시리얼 포트 허락은 이 프로필에 처음 한 번만. keepfront는 그대로 쓴다(같은 Google Chrome 앱).
# 평소 Chrome이 떠 있으면 keepfront가 그쪽 창을 앞으로 부를 수 있으니 전시 중엔 평소 Chrome을 ⌘Q로 끈다.

URL="http://localhost:5173/asemic/src/dev/output.html"
GPU_MEM_MB=6144
MODE="--start-fullscreen"
[ "$1" = "--kiosk" ] && MODE="--kiosk"

open -na "Google Chrome" --args \
    --user-data-dir="$HOME/Library/Application Support/asemic-chrome" \
    --force-gpu-mem-available-mb="$GPU_MEM_MB" \
    --no-first-run --no-default-browser-check --hide-crash-restore-bubble \
    "$MODE" "$URL"
