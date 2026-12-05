// ── name.js ───────────────────────────────────────────────────────────────────
// name.html — 이름 하나를 아세믹 한글로 그려 주고 PNG로 저장한다 (2026-11-30).
//   https://h2ee.github.io/asemic/name.html   ?receiver=mycelium|signal|sora|dandelion  ?name=홍길동
// 시드는 이름에서 뽑는다 — 같은 이름 = 같은 모양(새로고침해도, 다른 기기에서도).
// 글자는 화면 가운데 한 줄, 그 아래 음절 네모(원문 한 글자씩) — 전시 화면(output-main.js sylTags)과 같은 자리 규칙.
// receiver는 전시처럼 투명 출력(transparentOutput)이라 페이지 배경 위에 얹힌다.
// 저장 PNG = 흰 바탕 + 글자 + 음절 네모, 둘레로 잘라서.
import { ReceiverManager } from './receivers/ReceiverManager.js';
import { decomposeSyllables, composeChar, layoutFor, dispatchToReceiver } from './core.js';
import { nextSeed } from './seed.js';
import soraIcon from '../dev/chrome/img/sora.png';
import signalIcon from '../dev/chrome/img/signal.png';
import dandelionIcon from '../dev/chrome/img/dandelion.png';
import myceliumIcon from '../dev/chrome/img/mycelium.png';

const $ = id => document.getElementById(id);
const q = new URLSearchParams(location.search);
const RECEIVERS = [
    ['mycelium', myceliumIcon],
    ['signal', signalIcon],
    ['sora', soraIcon],
    ['dandelion', dandelionIcon],
];
const RECEIVER_OPTS = { transparentOutput: true }; // 전시(output-main.js)와 같은 투명 출력
const MAX_NAME_SYL = 8; // 한 줄에 들어가는 만큼만
const SAVE_BG = '#fff';

const rm = new ReceiverManager($('stage'));
let _current = null; // { text } — 다 그려서 저장할 수 있는 이름
let _layout = null; // { positions, sylItems, sylSize, heights } — 음절 네모 자리 계산용
let _busy = false;

// 이름 → 32bit 시드 (FNV-1a)
function hashName(s) {
    let h = 0x811c9dc5;
    for (const ch of s) {
        h ^= ch.codePointAt(0);
        h = Math.imul(h, 0x01000193);
    }
    return h >>> 0;
}

function cleanName(raw) {
    const items = decomposeSyllables(raw.trim().replace(/\s+/g, ' ')).filter(
        (it, i, a) => !it.isSpace || (i > 0 && !a[i - 1].isSpace),
    );
    const out = [];
    let n = 0;
    for (const it of items) {
        if (!it.isSpace && ++n > MAX_NAME_SYL) break;
        out.push(it);
    }
    while (out.length && out[out.length - 1].isSpace) out.pop();
    return out;
}

// ── 배치 ─────────────────────────────────────────────────────────────────────
// 글자 크기는 화면 높이를 따라가는 receiver 기본 그대로(줄이지 않는다). 한 줄로 늘어놓고:
//   화면 폭에 들어가면 → 가운데 정렬, 한 번에 보낸다
//   넘치면 → 전시 테이프(glyphmode tape)처럼 왼쪽 여백부터 한 음절씩 보내며 receiver.scrollTo로 왼쪽으로 민다.
//     mycelium은 화면 밖에 구운 글자가 사라지므로 한꺼번에 보내면 안 된다 — 전시에서 타이핑하던 순서 그대로
// sora만 예외 — 음절마다 원 하나, 자리·크기는 전시처럼 시드 난수(soraFitted — 좁은 화면에서만 크기를 줄인다)
const MARGIN = 0.06; // 화면 가로 대비 양옆 여백

// 테이프 좌표(스크롤 전) 한 줄 배치. positions는 0..1 정규화
function layoutLine(items) {
    const W = window.innerWidth;
    const H = window.innerHeight;
    if (rm.current?.glyphExtent) return layoutFor(rm, items, W, H, 0, { x: 0, y: 0, w: W, h: H }, { line: true });
    return layoutFor(rm, items, W, H, 0, { x: 0, y: 0, w: 1e6, h: H }); // 아주 넓은 rect = 줄바꿈 안 함
}

// 이름 전체로 자리를 정한다 — 가로 이동(dx, px)·세로 이동(dy, 정규화)·넘치는지
function planLine(items) {
    const W = window.innerWidth;
    const out = layoutLine(items);
    const half = (rm.current?.glyphExtent ?? 0.6) * out.sylSize; // 음절 중심에서 글자 끝까지(어림)
    const xs = out.positions.map(p => p[0] * W);
    const ys = out.positions.map(p => p[1]);
    const left = Math.min(...xs) - half;
    const span = Math.max(...xs) + half - left;
    const m = W * MARGIN;
    const fits = span <= W - 2 * m;
    return {
        fits,
        half,
        m,
        dx: fits ? (W - span) / 2 - left : m - left,
        dy: 0.47 - (Math.min(...ys) + Math.max(...ys)) / 2, // 네모가 아래 붙으니 살짝 위로
    };
}

function placed(items, plan) {
    const out = layoutLine(items);
    const W = window.innerWidth;
    out.positions = out.positions.map(([u, v]) => [u + plan.dx / W, v + plan.dy]);
    return out;
}

const syllableIdx = items => items.flatMap((it, i) => (it.isSpace ? [] : [i]));

// 배치(테이프 좌표) → receiver. tape면 지금 민 양(scrollBase)만큼 왼쪽으로 빼서 보낸다(output-main.js reLayout과 같다)
function send(out, tape) {
    const r = rm.current;
    const shift = tape ? (r.scrollBase ?? 0) / window.innerWidth : 0;
    const shown = out.positions.map(([u, v]) => [u - shift, v]);
    _layout = { positions: out.positions, sylItems: out.sylItems, sylSize: out.sylSize, heights: out.heights, tape };
    dispatchToReceiver(rm, out.sylItems, shown, out.sylSize, out.widths, out.heights, out.glyphScale);
}

// ── 테이프 스크롤바 ────────────────────────────────────────────────────────────
// 다 쓴 뒤 이름이 화면을 넘쳤으면 버튼 위에 막대를 띄운다. 끌면 그 자리로 **바로**(애니메이션 없이) 옮겨
// 이름 전체를 다시 보낸다 — mycelium은 위치가 바뀐 걸 보고 문장 전체를 다시 굽는다(_rebake, 도중에 온 건
// 가장 최근 것만 _pendingUpdate로). 미끄러지게 두면 mycelium은 버퍼만 밀어서, 화면 밖이라 잘려 있던 음절이
// 빈 채로 들어온다. 그래서 receiver의 _scrollJump(비운 직후처럼 그 자리로)를 켜고 scrollTo를 부른다
let _tape = null; // { out, max } — out = 이름 전체 배치(테이프 좌표), max = 끝까지 민 양(px)
let _scrollWant = null;

function showScroller(tape) {
    _tape = tape;
    $('scroller').hidden = !tape;
    if (tape) drawThumb(tape.max);
}

function drawThumb(value) {
    const track = $('scroller');
    const W = window.innerWidth;
    const frac = W / (W + _tape.max); // 보이는 몫
    const trackW = track.clientWidth;
    const thumbW = Math.max(24, trackW * frac);
    const thumb = track.firstElementChild;
    thumb.style.width = `${thumbW}px`;
    thumb.style.left = `${(_tape.max ? value / _tape.max : 0) * (trackW - thumbW)}px`;
}

function scrollTape(value) {
    if (!_tape || _busy) return;
    value = Math.min(_tape.max, Math.max(0, value));
    drawThumb(value);
    if (_scrollWant === null) requestAnimationFrame(applyScroll);
    _scrollWant = value;
}

function applyScroll() {
    const r = rm.current;
    const v = _scrollWant;
    _scrollWant = null;
    if (!_tape || v === null) return;
    r._scrollJump = true; // 그 자리로 바로 — 위 주석
    r.scrollTo(v);
    send(_tape.out, true);
}

function bindScroller() {
    const track = $('scroller');
    let grab = null; // 막대 안 잡은 자리(px)
    const valueAt = e => {
        const rc = track.getBoundingClientRect();
        const thumbW = track.firstElementChild.offsetWidth;
        const x = e.clientX - rc.left - (grab ?? thumbW / 2);
        return (x / Math.max(1, rc.width - thumbW)) * _tape.max;
    };
    track.addEventListener('pointerdown', e => {
        if (!_tape) return;
        const t = track.firstElementChild.getBoundingClientRect();
        grab = e.clientX >= t.left && e.clientX <= t.right ? e.clientX - t.left : null;
        track.setPointerCapture(e.pointerId);
        scrollTape(valueAt(e));
    });
    track.addEventListener('pointermove', e => {
        if (track.hasPointerCapture(e.pointerId)) scrollTape(valueAt(e));
    });
    track.addEventListener('pointerup', () => (grab = null));
}

async function write(raw) {
    let items = cleanName(raw);
    if (!items.some(it => !it.isSpace) || _busy) return;
    _busy = true;
    _current = null;
    _layout = null;
    showScroller(null);
    $('save').disabled = true;
    const text = items.map(it => (it.isSpace ? ' ' : composeChar(it))).join('');
    $('hint').textContent = '자라는 중…';
    let tape = null;
    try {
        const r = rm.current;
        const W = window.innerWidth;
        const H = window.innerHeight;
        r.clearAccum?.();
        r.setScrollAxis?.('x');
        r.scrollTo?.(0);
        nextSeed(hashName(text));

        if (rm.name === 'sora') {
            // 음절마다 원 하나 — 음절마다 다른 wordId를 준다
            items = items.filter(it => !it.isSpace).map((it, i) => ({ ...it, wordId: i }));
            r.setRect?.(soraRect()); // 원 자리는 이 rect 안 시드 난수(soraFitted)
            send(layoutLine(items), false);
            await waitGrown(r, items.length);
        } else {
            const plan = planLine(items);
            r.setRect?.({ x: plan.m, y: 0, w: W - 2 * plan.m, h: H }); // mycelium scrollTo 뒤처짐 한계 = 오른쪽 여백
            if (plan.fits) {
                send(placed(items, plan), false);
                await waitGrown(r, syllableIdx(items).length);
            } else {
                // 테이프 — 한 음절씩. 마지막 음절 오른쪽 끝이 오른쪽 여백에 닿도록 민다
                let max = 0;
                for (const i of syllableIdx(items)) {
                    const out = placed(items.slice(0, i + 1), plan);
                    const lastX = out.positions.at(-1)[0] * W;
                    max = Math.max(0, lastX + plan.half - (W - plan.m));
                    r.scrollTo(max);
                    send(out, true);
                    await waitGrown(r, 1);
                }
                tape = { out: placed(items, plan), max };
            }
        }
        await r.flushQueue?.();
        _current = { text };
        $('save').disabled = false;
        $('hint').textContent = '';
        const u = new URL(location.href);
        u.searchParams.set('name', text);
        u.searchParams.set('receiver', rm.name);
        history.replaceState(null, '', u);
    } finally {
        _busy = false;
        showScroller(tape);
    }
}

// mycelium: 큐가 빌 때까지(=다 자랄 때까지) 기다린다. 너무 오래 걸리면 flushQueue가 마저 끝낸다.
// 나머지는 자라는 상태를 못 물어서 시간으로 — 한 음절이면 테이프 한 칸(0.45초), 여럿이면 다 그릴 때까지(0.9초)
function waitGrown(r, n) {
    const limit = performance.now() + Math.max(1500, n * 1800);
    const rest = n === 1 ? 450 : 900;
    return new Promise(res => {
        const tick = () => {
            const idle = typeof r.isIdle === 'function' ? r.isIdle() : true;
            if (idle || performance.now() > limit) return setTimeout(res, typeof r.isIdle === 'function' ? 0 : rest);
            requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
    });
}

// ── 음절 네모 ──────────────────────────────────────────────────────────────────
// output-main.js sylTags()와 같은 규칙: 음절 가운데 x, 음절 중심에서 반지름 × TAG_Y 아래에 네모 윗변.
// dandelion은 그 음절 실선 맨 아래(sylDrop) + 24px, signal은 큰 음절만큼 더 내림, sora는 단어 원 아래에 단어째로
const TAG_Y = 0.6;
const TAG_DROP_GAP = 24;
const SIGNAL_TAG_GROW = 0.8;
const SORA_TAG_Y = 1.05;

function tagList() {
    if (!_layout) return [];
    const r = rm.current;
    const { positions, sylItems, sylSize, heights } = _layout;
    const W = window.innerWidth;
    const H = window.innerHeight;
    const anchors = r?.wordAnchors?.();
    if (anchors)
        return anchors.map(a => ({
            ch: sylItems
                .filter(it => it.wordId === a.wordId)
                .map(composeChar)
                .join(''),
            x: a.x,
            y: a.y + a.r * SORA_TAG_Y,
        }));
    const half = (r?.glyphExtent ?? 0.5) * sylSize;
    const signal = rm.name === 'signal';
    // 테이프 — 화면에 실제로 그려진 스크롤 양만큼 왼쪽으로(output-main.js sylTags와 같다)
    const shift = _layout.tape ? (r?.shownScrollBase ?? r?.scrollBase ?? 0) : 0;
    return sylItems.map((it, i) => {
        const drop = r?.sylDrop?.(i);
        const below =
            drop != null
                ? drop + TAG_DROP_GAP
                : signal
                  ? half * TAG_Y + Math.max(0, (heights?.[i] ?? 0) - sylSize) * SIGNAL_TAG_GROW
                  : half * TAG_Y;
        return { ch: composeChar(it), x: positions[i][0] * W - shift, y: positions[i][1] * H + below };
    });
}

function renderTags() {
    const list = tagList();
    const box = $('tags');
    while (box.children.length > list.length) box.lastChild.remove();
    list.forEach((t, i) => {
        let el = box.children[i];
        if (!el) {
            el = document.createElement('div');
            el.className = 'tag';
            box.appendChild(el);
        }
        if (el.textContent !== t.ch) el.textContent = t.ch;
        el.style.transform = `translate(${t.x.toFixed(1)}px, ${t.y.toFixed(1)}px) translateX(-50%)`;
    });
}

function tagLoop() {
    renderTags();
    requestAnimationFrame(tagLoop);
}

// ── 저장 ─────────────────────────────────────────────────────────────────────
async function save() {
    if (!_current) return;
    const r = rm.current;
    await r.flushQueue?.();
    const url = r.captureFrame?.();
    if (!url) return;
    const img = new Image();
    img.src = url;
    await img.decode();
    await document.fonts.ready;

    // 캡처는 디바이스 px. dandelion 캔버스는 화면보다 오른쪽으로 넓을 수 있어(widthScale) 세로로 비율을 잰다
    const k = img.height / window.innerHeight;
    const src = document.createElement('canvas');
    src.width = img.width;
    src.height = img.height;
    const sctx = src.getContext('2d', { willReadFrequently: true });
    sctx.drawImage(img, 0, 0);

    // 자를 범위 = 잉크(알파) 범위 ∪ 음절 네모들
    const tags = [...$('tags').children].map(el => ({ el, rc: el.getBoundingClientRect() }));
    let b = alphaBounds(sctx, src.width, src.height) ?? { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };
    for (const { rc } of tags) {
        b = {
            x0: Math.min(b.x0, rc.left * k),
            y0: Math.min(b.y0, rc.top * k),
            x1: Math.max(b.x1, rc.right * k),
            y1: Math.max(b.y1, rc.bottom * k),
        };
    }
    if (!Number.isFinite(b.x0)) return;
    // 테이프로 밀려 화면 밖에 나간 부분은 없다 — 화면 안으로 자른다
    const pad = Math.round(Math.max(b.x1 - b.x0, b.y1 - b.y0) * 0.12);
    const sw = window.innerWidth * k;
    const x0 = Math.max(0, Math.floor(b.x0 - pad));
    const y0 = Math.max(0, Math.floor(b.y0 - pad));
    const w = Math.min(sw, Math.ceil(b.x1 + pad)) - x0;
    const h = Math.min(src.height, Math.ceil(b.y1 + pad)) - y0;

    const out = document.createElement('canvas');
    out.width = w;
    out.height = h;
    const ctx = out.getContext('2d');
    ctx.fillStyle = SAVE_BG;
    ctx.fillRect(0, 0, w, h);
    ctx.drawImage(src, -x0, -y0);

    // 음절 네모 — 화면의 .tag를 그대로 옮겨 그린다(흰 채움 + 얇은 검은 선 + 글자)
    for (const { el, rc } of tags) {
        const cs = getComputedStyle(el);
        const bw = parseFloat(cs.borderTopWidth) * k;
        const x = rc.left * k - x0;
        const y = rc.top * k - y0;
        ctx.fillStyle = cs.backgroundColor;
        ctx.fillRect(x, y, rc.width * k, rc.height * k);
        ctx.lineWidth = bw;
        ctx.strokeStyle = cs.borderTopColor;
        ctx.strokeRect(x + bw / 2, y + bw / 2, rc.width * k - bw, rc.height * k - bw);
        ctx.fillStyle = cs.color;
        ctx.font = `${parseFloat(cs.fontSize) * k}px ${cs.fontFamily}`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(el.textContent, x + (rc.width * k) / 2, y + (rc.height * k) / 2);
    }

    const blob = await new Promise(res => out.toBlob(res, 'image/png'));
    const filename = `asemic-${_current.text.replace(/\s+/g, '_')}-${rm.name}.png`;
    await deliver(blob, filename);
}

// 알파 > 8 인 범위, 없으면 null
function alphaBounds(ctx, w, h) {
    const d = ctx.getImageData(0, 0, w, h).data;
    let x0 = w,
        y0 = h,
        x1 = -1,
        y1 = -1;
    for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
            if (d[(y * w + x) * 4 + 3] > 8) {
                if (x < x0) x0 = x;
                if (x > x1) x1 = x;
                if (y < y0) y0 = y;
                if (y > y1) y1 = y;
            }
        }
    }
    return x1 < 0 ? null : { x0, y0, x1: x1 + 1, y1: y1 + 1 };
}

// 관람객 폰(QR로 접속)에서 저장하는 길:
//   인앱 브라우저(카카오톡·인스타·네이버 등)는 다운로드도 공유도 잘 안 된다 → 이미지를 띄우고 "길게 눌러 저장"
//   폰 브라우저(사파리·크롬)는 공유 시트(사진에 저장 포함) → 실패하면 길게 눌러 저장
//   데스크톱은 그냥 다운로드
const IN_APP = /KAKAOTALK|Instagram|FBAN|FBAV|Line\/|NAVER|DaumApps|everytimeApp|; wv\)/i.test(navigator.userAgent);
const TOUCH = matchMedia('(pointer: coarse)').matches;

async function deliver(blob, filename) {
    if (!IN_APP && TOUCH) {
        const file = new File([blob], filename, { type: 'image/png' });
        if (navigator.canShare?.({ files: [file] })) {
            try {
                await navigator.share({ files: [file] });
                return;
            } catch (e) {
                if (e.name === 'AbortError') return; // 관람객이 닫음
            }
        }
    }
    if (IN_APP || TOUCH) return showPreview(blob);
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}

function showPreview(blob) {
    const box = $('preview');
    const img = box.querySelector('img');
    if (img.src.startsWith('blob:')) URL.revokeObjectURL(img.src);
    img.src = URL.createObjectURL(blob);
    box.hidden = false;
}

// ── 수신자 토글 ───────────────────────────────────────────────────────────────
function buildReceiverToggles(onPick) {
    const group = $('receivers');
    for (const [name, icon] of RECEIVERS) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.dataset.name = name;
        btn.title = name;
        btn.setAttribute('aria-label', name);
        const ic = document.createElement('span');
        ic.className = 'icon';
        ic.style.setProperty('--svg', `url("${icon}")`);
        btn.appendChild(ic);
        btn.onclick = () => onPick(name);
        group.appendChild(btn);
    }
}

function markReceiver(name) {
    for (const b of $('receivers').children) b.setAttribute('aria-pressed', String(b.dataset.name === name));
}

// sora — 원 자리·반지름은 전시 그대로 시드 난수(sora.js _wordPos/_wordRadius, 이름 시드라 같은 이름 = 같은 배치).
// 다만 반지름 공식(sylSize/550 × rect 높이)은 가로 화면 기준이라 폰 세로 화면에선 원 지름이 화면 폭을 넘는다 —
// 이 인스턴스의 _wordRadius만 감싸서, 가장 큰 원(난수 1)의 반지름이 rect 폭의 SORA_MAX_R 배를 넘지 않게 통째로 줄인다.
// 넓은 화면에선 안 줄어 전시와 같다
const SORA_MAX_R = 0.3;
function soraFitted(r) {
    const native = r._wordRadius.bind(r);
    r._wordRadius = wid => {
        const rc = r._rect;
        if (!rc) return native(wid);
        const H = window.innerHeight;
        const base = ((r._ctlBase?.sylSize ?? r.sylSize) / 550) * (rc.h / H); // 난수 1일 때 반지름(y-uv)
        return native(wid) * Math.min(1, (SORA_MAX_R * rc.w) / H / base);
    };
}

// sora 원이 놓일 영역 — 위 안내 문구와 아래 조작부 사이
function soraRect() {
    const W = window.innerWidth;
    const H = window.innerHeight;
    const top = H * 0.1;
    const bottom = $('bar').getBoundingClientRect().top - 48; // 원 아래 음절 네모 자리
    return { x: W * MARGIN, y: top, w: W * (1 - 2 * MARGIN), h: Math.max(H * 0.3, bottom - top) };
}

async function setReceiver(name) {
    _current = null;
    _layout = null;
    showScroller(null);
    $('save').disabled = true;
    markReceiver(name);
    await rm.setReceiver(name, RECEIVER_OPTS);
    if (name === 'sora') soraFitted(rm.current);
    window.rm = rm;
}

// ── 시작 ─────────────────────────────────────────────────────────────────────
async function Init() {
    const names = RECEIVERS.map(([n]) => n);
    const start = names.includes(q.get('receiver')) ? q.get('receiver') : 'mycelium';
    buildReceiverToggles(async name => {
        if (name === rm.name || _busy) return;
        await setReceiver(name);
        const text = $('name').value || _current?.text;
        if (text) write(text);
    });
    await setReceiver(start);
    tagLoop();
    bindScroller();

    const go = () => write($('name').value);
    $('go').onclick = go;
    $('name').addEventListener('keydown', e => {
        if (e.key === 'Enter' && !e.isComposing) go();
    });
    $('save').onclick = save;
    $('preview').onclick = e => {
        if (e.target.tagName !== 'IMG') $('preview').hidden = true;
    };
    let t;
    window.addEventListener('resize', () => {
        clearTimeout(t);
        t = setTimeout(() => _layout && write($('name').value || ''), 300);
    });

    if (q.get('name')) {
        $('name').value = q.get('name');
        write(q.get('name'));
    } else {
        $('name').focus();
    }
}

Init();
