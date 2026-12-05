// asemic 패널 — Uno R4 WiFi
// 한 줄 = 한 이벤트. id는 src/js/controls.js와 같은 이름.
// lo/hi: 슬라이더 양 끝에서 실제로 읽히는 값(0~1) — 끝까지 밀어도 1이 안 되는 슬라이더를 0~1로 펴 준다.
// sm: 50ms 평균(0~1, 잡음 거르기 — 아래 KNOB_WINDOW_MS), last: 마지막으로 보낸 값
struct Knob { const char* id; int pin; float lo; float hi; float sm; float last; };
//struct Sw   { const char* id; int pin; bool toggle; bool last; unsigned long t; };
//struct Sw { const char* id; int pin; bool toggle; bool last; bool raw; unsigned long t; };
// led: 버튼 조명을 끄고 켜는 핀(ULN2003 IN, -1 = 조명 제어 없음). flash: 누른 순간 millis(0 = 안 반짝임)
struct Sw { const char* id; int pin; bool toggle; int led; bool last; bool raw; unsigned long t; unsigned long flash; };

// 누른 버튼만 반짝 (2026-11-09) — 평소엔 켜 두고, 누르면 꺼짐/켜짐을 FLASH_N번 되풀이한 뒤 다시 켜짐.
// 아두이노 혼자 한다(화면과 상관없음). 농담·질문 링은 스위치에 붙어 있어 제어 못 하고, INVERSE LED는 토글 배선 그대로
const unsigned long FLASH_MS = 80;   // 꺼짐·켜짐 한 번의 길이
const int FLASH_N = 3;               // 몇 번 깜빡일지
const bool LED_IDLE_ON = true;       // 평소 상태(false면 평소엔 꺼 두고 누를 때만 깜빡)
// LED_HOLD = true면 버튼 상태를 그대로 따른다 — 위 깜빡임 설정은 안 쓰인다(되돌릴 때 false)
const bool LED_HOLD = true;
// LED_HOLD일 때 평소 상태: true = 평소 켜짐 · 누르는 동안 꺼짐 (2026-11-09 h2ee 결정) / false = 평소 꺼짐 · 누르는 동안 켜짐
const bool LED_HOLD_IDLE_ON = true;

// 2026-11-30 자간 A1 → A4: A1에 꽂으면 값이 안 들어와서(배선은 이상 없음) 옮김. A1로 되돌리려면 여기만 바꾼다
// 2026-12-01 자간 슬라이더 교체 — 새 것은 끝까지 밀어도 0.84까지만 올라가서 hi = 0.84
Knob knobs[] = { {"size", A0, 0, 1, -1, -1}, {"spacing", A4, 0, 0.84, -1, -1}, {"leading", A2, 0, 1, -1, -1} };
Sw sws[] = {
  {"weather", 3, false, 10}, {"meal", 2, false, 9}, {"hello", 4, false, 11},   // 2026-11-09 실물 배선에 맞춰 날씨↔밥 핀 교체
  {"send", 5, false, 12},
  {"joke", 6, true, -1}, {"question", 7, true, -1}, {"bye", 8, true, -1},
};
const int NK = sizeof(knobs) / sizeof(knobs[0]);
const int NS = sizeof(sws) / sizeof(sws[0]);

// 노브 잡음 거르기 (2026-12-01) — 교체한 자간 슬라이더가 움직일 때 ±0.03~0.05씩 튀고, 끝에 두면 0 ↔ 0.011을
// 끝없이 보내 화면이 계속 다시 배치했다. 자간을 움직이면 행간도 같이 흔들렸다(앞 핀 전압이 남음).
// 손을 안 대도 0.177 ↔ 0.195를 쉬지 않고 오갔다(규칙적 — 전원 60Hz 잡음으로 보임). 예전엔 1ms도 안 되는 동안
// 32번 읽어 평균 냈는데 그걸론 60Hz가 안 지워진다 → 50ms(60Hz 세 주기) 동안 쭉 읽은 평균을 쓴다
const unsigned long KNOB_WINDOW_MS = 50;   // 이 시간마다 한 번 값을 정한다(초당 20번)
const float KNOB_STEP = 0.02;     // 이만큼 넘게 바뀌어야 보낸다
const float KNOB_END = 0.02;      // 양 끝 이만큼 안쪽은 0 / 1로 붙인다

long kAcc[NK], kCnt[NK];          // 이번 50ms 동안 읽은 합·개수
unsigned long kWin = 0;           // 이번 50ms가 시작된 때

void sampleKnobs() {              // loop마다 조금씩 읽어 쌓는다(버튼 읽기를 막지 않게)
  for (int i = 0; i < NK; i++) {
    analogRead(knobs[i].pin);     // 핀을 바꾼 직후 첫 값은 버린다(앞 핀 전압이 섞인다)
    for (int j = 0; j < 4; j++) kAcc[i] += analogRead(knobs[i].pin);
    kCnt[i] += 4;
  }
}

bool knobWindowDone(unsigned long now) {   // 50ms가 찼으면 평균을 sm에 넣고 true
  if (now - kWin < KNOB_WINDOW_MS) return false;
  for (int i = 0; i < NK; i++) {
    Knob& k = knobs[i];
    float r = (kAcc[i] / (float)kCnt[i] / 1023.0 - k.lo) / (k.hi - k.lo);   // lo~hi를 0~1로
    k.sm = r < 0 ? 0 : r > 1 ? 1 : r;
    kAcc[i] = kCnt[i] = 0;
  }
  kWin = now;
  return true;
}

float readKnob(Knob& k) {
  float v = k.sm;
  // 끝에 붙어 있을 땐 떨어지는 문턱을 두 배로 — 경계에 걸쳐 0 ↔ 0.02를 오가지 않게
  float e0 = k.last == 0 ? KNOB_END * 2 : KNOB_END;
  float e1 = k.last == 1 ? KNOB_END * 2 : KNOB_END;
  if (v < e0) v = 0;
  if (v > 1 - e1) v = 1;
  return v;
}

void sendKnob(Knob& k, float v) {
  k.last = v;
  Serial.print("knob "); Serial.print(k.id); Serial.print(" "); Serial.println(v, 3);
}
void sendTog(Sw& s) {
  Serial.print("tog "); Serial.print(s.id); Serial.print(" "); Serial.println(s.last ? 1 : 0);
}
void dumpAll() {
  for (int i = 0; i < NK; i++) sendKnob(knobs[i], readKnob(knobs[i]));
  for (int i = 0; i < NS; i++) if (sws[i].toggle) sendTog(sws[i]);
}

void setup() {
  Serial.begin(115200);
  for (int i = 0; i < NS; i++) {
    pinMode(sws[i].pin, INPUT_PULLUP);
    sws[i].last = sws[i].raw = digitalRead(sws[i].pin) == LOW;
    if (sws[i].led >= 0) { pinMode(sws[i].led, OUTPUT); digitalWrite(sws[i].led, (LED_HOLD ? LED_HOLD_IDLE_ON : LED_IDLE_ON) ? HIGH : LOW); }
  }
  delay(500);
  kWin = millis();
  while (!knobWindowDone(millis())) sampleKnobs();   // 첫 값 — 50ms 평균
  dumpAll();
}

void loop() {
  if (Serial.available() && Serial.read() == '?') dumpAll();   // 페이지가 붙으면 현재 상태 다시 보냄

  unsigned long now = millis();
  sampleKnobs();
  if (knobWindowDone(now)) {
    for (int i = 0; i < NK; i++) {
      float v = readKnob(knobs[i]);
      // 양 끝(0·1)에 닿은 건 차이가 작아도 보낸다 — 끝까지 민 게 화면에 꼭 닿게
      bool edge = (v == 0 || v == 1) && v != knobs[i].last;
      if (edge || fabs(v - knobs[i].last) > KNOB_STEP) sendKnob(knobs[i], v);
    }
  }

  for (int i = 0; i < NS; i++) {
    Sw& s = sws[i];
    bool r = digitalRead(s.pin) == LOW;
    if (r != s.raw) { s.raw = r; s.t = now; continue; }   // 흔들리는 중 — 타이머 다시 시작
    if (r == s.last || now - s.t < 50) continue;          // 50ms 동안 그대로여야 인정
    s.last = r;
    if (s.toggle) sendTog(s);
    else if (r) { Serial.print("btn "); Serial.println(s.id); s.flash = now | 1; }
  }

  for (int i = 0; i < NS; i++) {                          // 조명 — HIGH = ULN2003이 LED −를 GND로 당김 = 켜짐
    Sw& s = sws[i];
    if (s.led < 0) continue;
    if (LED_HOLD) { digitalWrite(s.led, s.raw != LED_HOLD_IDLE_ON ? HIGH : LOW); continue; }   // 흔들림 거르기 전 값 — 누르자마자 바뀐다
    bool on = LED_IDLE_ON;
    if (s.flash) {
      unsigned long e = now - s.flash;
      if (e < FLASH_MS * 2 * FLASH_N) on = (e / FLASH_MS) % 2 == (LED_IDLE_ON ? 1 : 0);   // 평소와 반대로 시작
      else s.flash = 0;
    }
    digitalWrite(s.led, on ? HIGH : LOW);
  }
}