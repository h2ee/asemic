# Windows 전시 노트북 매뉴얼

전시를 맥 대신 **Windows 노트북(ASUS TUF A14 — Ryzen 7 8845HS · RTX 4060 8GB · Radeon 780M · RAM 32GB)**으로 돌릴 때 보는 문서.
맥과 같은 부분(하드웨어 전원 순서, 공유기, iPad 다이얼, 점검 목록, 끄기)은 [전시 환경 세팅 매뉴얼](exhibition-setup.md)을 그대로 따르고,
여기에는 **Windows에서 달라지는 것만** 적는다.

> 이 문서의 설정은 Windows에서만 켜진다. 맥에서 `npm run dev`를 띄우면 예전과 똑같이 돈다(아래 0절).

---

## 0. 맥과 무엇이 다른가

| | 맥 | Windows 노트북 |
| --- | --- | --- |
| LLM 모델 | `gemma3:12b` | **`gemma4:e4b-it-qat`** (생각 모드 끔) |
| LLM이 도는 곳 | 맥 GPU(화면과 같이 씀) | **내장 GPU Radeon 780M** — 화면(Chrome)은 RTX 4060 |
| 설정이 들어가는 곳 | 없음 | `profiles/windows.json`(페이지) + `profiles/windows-ollama.ps1`(Ollama) + `profiles/windows-chrome.ps1`(Chrome) |
| 전시 Chrome | 평소 Chrome | **`windows-chrome.ps1`로 띄운 전용 Chrome** (GPU 메모리 한도 6GB — 깜박임 대책, 6절) |
| 터미널 | 터미널 앱 | PowerShell |
| 환경 변수 | `ALLOW_IP=… npm run …` | `$env:ALLOW_IP="…"; npm run …` |
| 전체 화면 | ⌃⌘F | **F11** |
| 포커스 지키기(`npm run keepfront`) | 됨 | **안 됨**(맥 전용 명령을 쓴다) — 4-1 참고 |
| 패널·턴테이블 포트 | `/dev/cu.usbmodem…` | `COM3` 같은 이름 |
| iPad 화면 보기 | QuickTime / AirPlay 수신 | AirPlay 수신 프로그램 또는 HDMI 캡처 — 4-3 참고 |

**어떻게 Windows에서만 켜지나** — `vite.config.js`의 `loadProfile()`이 dev 서버를 띄울 때 OS를 본다.
Windows면 `profiles/windows.json`을 읽어 페이지에 넘기고(`__ASEMIC_PROFILE__`), 맥이면 아무것도 안 읽는다.
`src/dev/llm.js`의 `think`는 값이 없으면 요청에 넣지 않으므로 맥의 Ollama 요청은 예전과 바이트까지 같다. 빌드(gh-pages)에는 프로필이 안 들어간다.

- 다른 프로필을 쓰려면 `$env:ASEMIC_PROFILE="이름"` (→ `profiles/이름.json`), Windows에서 프로필을 끄려면 `$env:ASEMIC_PROFILE="none"`
- 주소의 `?llm_model=`·`?llm_think=0|1`이 프로필보다 우선한다(시험용)

### 왜 gemma4 + 780M인가 (2026-11-27 측정)

맥 그대로 `gemma3:12b`를 4060에 올리면 VRAM 8GB에 다 안 들어가(39%가 CPU로) VRAM을 꽉 채우고, 화면과 GPU를 다툰다.
signal을 4K 크기로 그리면서 대답을 16번 받아 본 결과:

| LLM | 대답까지 | 12초 넘은 대답 |
| --- | --- | --- |
| gemma3:12b · 4060 | 중앙값 9.0초 | 6 / 16 |
| gemma4:e4b · 4060 | 중앙값 5.4초 | 3 / 16 |
| **gemma4:e4b · 780M** | **1.1~2.0초** | 0 |

LLM만 따로 재면 gemma4:e4b는 4060에서 0.5초, 780M에서 1.4초. 화면과 같은 GPU를 쓰면 서로 늦어진다 — 그래서 나눈다.
말투 비교(40문장 × 모델 5개)에서 gemma4:e4b는 비유 0, signal 합쇼체 10/10이었지만 **대답이 12b보다 길다**(중앙값 29자 vs 22자, 40자 상한에서 잘리는 일이 가끔 있음).
`qwen3.5:4b`(뜻이 안 통함·예문 복사)와 `exaone3.5:7.8b`(쉼표·비유·영어 섞임)는 탈락.

---

## 1. 처음 한 번만 하는 설정

### 1-1. 프로그램

- **Git**, **Node.js**(v24에서 확인), **Chrome**
- **Ollama**: `winget install Ollama.Ollama`
- 모델(인터넷 되는 곳에서 미리 — 전시장 공유기엔 인터넷이 없다):
  ```powershell
  ollama pull gemma4:e4b-it-qat     # 6.1GB, 전시용
  ollama pull gemma3:12b            # 8.2GB, 맥과 비교할 때만(선택)
  ```

### 1-2. 저장소

```powershell
cd ~
git clone https://github.com/h2ee/asemic.git
cd asemic
npm ci
```

> ⚠️ 저장소에 맥 Finder가 만든 `Icon\r` 파일이 들어 있으면 Windows에서 checkout이 `invalid path 'Icon?'`으로 깨진다(파일 이름에 줄바꿈 문자). `.gitignore`의 `Icon?`는 **이미 올라간 파일은 못 뺀다** — 맥에서 `git rm --cached $'Icon\r'` → 커밋 → push 해야 없어진다.
> 그전까지 Windows에서는: `git checkout HEAD -- . ':(exclude)Icon*'` (그러면 git에 "Icon 삭제"가 커밋 대기로 남으니 이 노트북에서 `npm run commit` 하지 말 것)

### 1-3. Windows 설정

- **절전 끄기**: 설정 → 시스템 → 전원 → 화면·절전 → 전원 연결 시 **안 함**. 덮개를 닫고 외부 모니터만 쓸 거면 제어판 → 전원 옵션 → "덮개를 닫으면" → **아무것도 안 함**
- **알림 끄기**: 설정 → 시스템 → 알림 → **방해 금지 켜기**
- **Windows Update**: 설정 → Windows 업데이트 → **업데이트 일시 중지**(전시 기간만큼). 자동 재시작으로 전시가 꺼지는 걸 막는다
- **Chrome = RTX 4060**: 설정 → 시스템 → 디스플레이 → 그래픽 → Chrome → **고성능**(2026-11-27 이미 되어 있음). 확인: Chrome 주소창 `chrome://gpu` → GL_RENDERER에 NVIDIA
- **방화벽**: 처음 `npm run dev:lan`을 띄울 때 "Node.js 액세스 허용?"이 뜨면 **개인 네트워크 허용**. 공유기 Wi-Fi를 Windows가 "공용"으로 잡았으면 설정 → 네트워크 → Wi-Fi → 그 망 → **개인 네트워크**로
- **소리 출력**: 작업 표시줄 스피커 아이콘 → 출력 장치를 턴테이블 밑 스피커로
- **한글 입력**: Microsoft 입력기(한국어). 한/영 키로 전환. 3절 점검에서 "조합 중 Enter" 꼭 확인
- **Armoury Crate**: GPU 모드는 지금처럼(노트북 화면을 4060이 그리는 상태 — 2026-11-27 확인). "에코 모드"(4060 끔)로 바꾸지 말 것

### 1-4. 공유기 · iPad

[맥 문서 1-1](exhibition-setup.md#1-1-공유기)과 같다. 다른 점:

- 이 노트북 IP 확인: PowerShell `ipconfig` → Wi-Fi 어댑터의 IPv4 주소
- 맥은 `192.168.1.100`으로 예약돼 있다. 이 노트북은 다른 주소를 받으므로 **iPad 홈 화면 다이얼 아이콘을 이 노트북 주소로 하나 더 만든다**(`http://<노트북 IP>:5173/asemic/src/dev/dial.html`). 맥으로 돌릴 땐 예전 아이콘, 노트북으로 돌릴 땐 새 아이콘
- 공유기 주소 예약에 이 노트북도 추가해 두면 매번 같은 주소를 받는다

### 1-5. Arduino(패널·턴테이블)

- 정품 Uno R3 / R4 WiFi는 꽂으면 바로 COM 포트로 잡힌다(장치 관리자 → 포트(COM & LPT))
- 호환 보드(CH340 칩)면 CH340 드라이버를 따로 설치
- Arduino IDE 시리얼 모니터가 열려 있으면 Chrome이 포트를 못 잡는 건 맥과 같다

---

## 2. 매일 켜기

하드웨어 전원 순서는 [맥 문서 2-1](exhibition-setup.md#2-1-하드웨어-전원) 그대로.

### 2-1. PowerShell 창 세 개

**① LLM — Ollama를 780M에서**
```powershell
cd ~\asemic
powershell -ExecutionPolicy Bypass -File profiles\windows-ollama.ps1
```
- 트레이의 Ollama를 끄고 780M 전용으로 다시 띄운다. 로그에 `inference compute ... AMD Radeon 780M Graphics` 한 줄만 있으면 정상(NVIDIA가 보이면 실패)
- **재부팅·재로그인하면 트레이 Ollama가 4060으로 다시 뜬다** — 매일 이걸 다시 실행
- 창은 전시 내내 열어 둔다

**② 화면 서버**
```powershell
cd ~\asemic
$env:ALLOW_IP="<iPad IP>"; npm run dev:lan
```
`asemic 프로필: windows (profiles/windows.json)`이 찍혀야 한다 — 없으면 gemma3:12b(맥 설정)로 돈다

**③ 다이얼 허브**
```powershell
cd ~\asemic
$env:ALLOW_IP="<iPad IP>"; npm run bridge:lan
```

> `ALLOW_IP=… npm run …`(맥 문법)은 PowerShell에서 오류가 난다. `$env:ALLOW_IP="…";`를 앞에 붙인다. 그 창에서만 유효하다

### 2-2. 전시 화면

1. PowerShell(네 번째 창 — 띄우고 닫아도 된다):
   ```powershell
   cd ~\asemic
   powershell -ExecutionPolicy Bypass -File profiles\windows-chrome.ps1
   ```
   전시용 Chrome이 `http://localhost:5173/asemic/src/dev/output.html`을 전체 화면으로 연다.
   **평소 Chrome으로 직접 열지 말 것** — 이 스크립트가 붙이는 GPU 메모리 옵션이 없으면 큰 화면에서 글자가 깜박인다(6절)
2. 웹캠 권한 **허용**, 처음 한 번 `Alt+S`로 패널·턴테이블 COM 포트 선택(전시용 Chrome 프로필에 남으므로 다음부턴 저절로)
3. 마우스 커서는 화면 구석으로. 전체 화면 풀기/다시: **F11**
4. 아무 키나 한 번 눌러 소리를 푼다

---

## 3. 켜고 나서 점검 (맥 점검 목록 + 아래)

- [ ] F12 → 콘솔에 `[profile] windows`가 있다
- [ ] 수신자 대답이 1~2초 안에 온다 (5초 넘게 걸리면 ① 창이 꺼졌거나 Ollama가 4060에서 돌고 있다 → `ollama ps`에 모델이 `100% GPU`로 보여도 어느 GPU인지는 ① 창 로그로 확인)
- [ ] 한글 조합 중(예: "안녕하ㅅ"까지 친 상태)에 Enter → 마지막 음절까지 들어간 뒤 한 번만 제출된다
- [ ] 노트북을 몇 분 손대지 않아도 화면이 안 꺼진다

---

## 4. Windows에서 따로 챙길 것

### 4-1. 포커스 뺏김 (`keepfront` 없음)

`src/dev/keep-front.mjs`는 macOS 명령(`lsappinfo`·`open`)을 써서 Windows에선 안 돈다. 대신:
- 1-3의 알림 끄기·업데이트 일시 중지로 끼어드는 창을 줄인다
- 필요하면 키오스크로(주소창·탭이 아예 없고 F11로도 안 풀린다): `profiles\windows-chrome.ps1 -Kiosk` — 빠져나오기 Alt+F4

### 4-2. LLM 설정 바꾸기

- 모델·생각 모드: `profiles/windows.json`의 `llm` (`createLLM` 옵션 이름 그대로 — `model`, `think`, `revealRate`, `maxChars` …)
- 맥 모델로 비교: 주소에 `?llm_model=gemma3:12b`
- 생각하는 모델(gemma4·qwen3.5)은 `"think": false`가 **반드시** 있어야 한다 — 없으면 생각이 `num_predict`(120토큰)를 다 써서 빈 대답이 온다
- Ollama를 4060으로 되돌리기: ① 창을 닫고 시작 메뉴에서 Ollama 실행

### 4-3. iPad 화면을 노트북에서 보기

QuickTime(유선)은 Windows에 없다.
- 무선: AirPlay 수신 프로그램(AirServer, Reflector, LonelyScreen, 5KPlayer) → iPad 제어 센터 → 화면 미러링. 같은 공유기면 인터넷 없이 된다(유료 프로그램은 정품 등록을 미리)
- 유선: iPad → HDMI 어댑터 → USB HDMI 캡처 카드 → 노트북(카메라 앱·OBS). 이때 Chrome 웹캠 권한이 캡처 카드로 가지 않게 원래 웹캠으로 고정
- 조작: iPad에 블루투스 마우스(유니버설 컨트롤 대신)
- 다이얼 시험만이면 노트북 Chrome에서 `localhost:5173/asemic/src/dev/dial.html`

---

## 5. 문제 해결 (Windows만)

| 증상 | 확인 |
| --- | --- |
| `git clone`이 `invalid path 'Icon?'` | 1-2 경고 |
| `ALLOW_IP=... : 'ALLOW_IP' 용어가 cmdlet... 로 인식되지 않습니다` | PowerShell 문법 — `$env:ALLOW_IP="…"; npm run …` |
| 서버 로그에 `asemic 프로필: windows`가 없다 | `$env:ASEMIC_PROFILE`이 남아 있나(`echo $env:ASEMIC_PROFILE`), `profiles/windows.json`이 있나 |
| 대답이 빈칸/안 옴, 콘솔 `[llm] 빈 응답` | 생각 모드 — `profiles/windows.json`에 `"think": false` / 모델 받았나(`ollama list`) |
| 대답이 5초 넘게 걸림 | Ollama가 4060에서 돈다(재부팅 뒤 트레이 앱) → 2-1 ① 다시 |
| ① 로그에 NVIDIA가 보임 / 780M이 없음 | 장치 번호가 바뀌었다 — `profiles/windows-ollama.ps1`의 `GGML_VK_VISIBLE_DEVICES`를 0으로 바꿔 본다. AMD 그래픽 드라이버 업데이트 뒤엔 다시 확인 |
| iPad에서 연결 안 됨 | 맥 문서 5절 + 방화벽(1-3)이 Node를 막고 있나, Wi-Fi가 "공용 네트워크"로 잡혔나 |
| 패널·턴테이블 포트가 목록에 없음 | 장치 관리자 → 포트. 없으면 CH340 드라이버(1-5) |
| 대답이 나오는 동안 글자가 짧게 깜박임 | 평소 Chrome으로 열었다 → 닫고 `profiles\windows-chrome.ps1`로(6절). 확인: 작업 관리자 → 세부 정보 → chrome.exe 명령줄에 `--force-gpu-mem-available-mb` |

---

## 6. 화면 깜박임 — 원인과 대책 (2026-11-27)

**증상**: 대답이 드러나는 동안 글자 영역이 아주 짧은 간격으로 불규칙하게 깜박인다. signal이 가장 잦고 다른 receiver도 가끔. **큰 화면(전시 4K 모니터)에서만** 보이고 노트북 크기 화면에선 거의 안 보인다 — 맥 전시 때와 같은 것.

**원인**: Chrome이 화면 합성(레이어·타일)에 쓰는 **GPU 메모리 한도**. 큰 화면이면 레이어 하나하나가 커져 한도를 넘고, 그 프레임에서 일부 레이어를 빼고 그린다 → 글자 영역이 한순간 빈다. 대답이 드러나는 동안은 음절마다 배치·말풍선·음절 네모가 바뀌어 다시 그릴 게 몰리므로 그때 넘친다.

**대책**: Chrome을 `--force-gpu-mem-available-mb=6144`로 띄운다 — `profiles/windows-chrome.ps1`(2-2).

**측정**: 4K 흉내(CSS 1920×1080 × DPR 2) + 대답 연속, 화면 전체를 칸(16×9)으로 떠서(~35ms 간격) "칸이 한순간 비었다 1~2장 안에 돌아옴"을 셌다. 비는 자리는 화면 아래쪽 글자 영역, 0.05~0.3초 간격으로 몰려서 났다.

| 조건 (60초씩) | 글자 영역이 빈 프레임 |
| --- | --- |
| signal · 노트북 화면 크기 | 6 |
| signal · 큰 화면 | **31 / 81** (두 번) |
| signal · 큰 화면 · GPU 메모리 한도 6GB | **1 / 4** |
| signal · 큰 화면 · 캔버스 상한 2560×1440(`?dpr_budget=3686400`) | 34 — 효과 없음 |
| signal · 큰 화면 · `--disable-direct-composition` | 30 — 효과 없음 |
| mycelium · 큰 화면 / 한도 6GB | 2 / 0 |

눈으로도 확인했다 — 같은 화면을 기본(A)·대책(B)으로 45초씩 번갈아 띄웠을 때 A에서 보이던 깜박임이 B에서 없어졌다.
LLM을 어느 GPU에서 돌리든 상관없었다(GPU 다툼은 대답을 늦출 뿐 깜박임의 원인이 아니다).
맥도 같은 Chrome이므로 같은 옵션이 먹을 가능성이 크다 — 맥에서는 아직 확인 전. 맥용은 `sh profiles/mac-chrome.sh`([맥 매뉴얼 2-3](exhibition-setup.md#2-3-맥--전시-화면)).

## 7. 아직 남은 것

- **대답이 끝나는 순간 0.25~0.5초 멈춤** — 진단 기록(`logs/diag-*.jsonl`의 `stall`)에서 수신자 대답이 끝나 제출되는 순간마다 생겼고, LLM이 4060이든 780M이든 같았다 → LLM이 아니라 제출 때 화면 쪽 처리 문제. 맥 기록(2026-11-13 "대답 중 0.3~0.5초 멈춤")과 같은 것일 수 있다
- gemma4 signal 대답이 "저는 지금 초록불로…"처럼 같은 틀로 자주 시작한다 — 페르소나 손볼지
- 외부 4K 모니터에서의 리허설(위 측정은 노트북 화면에서 4K 캔버스 크기를 흉내 낸 것)
