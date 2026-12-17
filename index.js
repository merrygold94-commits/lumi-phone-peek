export function setup(ctx) {
  const STYLE_ID = "pp-lumi-style";
  const STORAGE_KEY = "lumiverse_phone_peek_v1";
  const DEFAULT_MODEL = "google/gemini-3.7-flash";

  // 1. 스타일 주입
  if (!document.getElementById(STYLE_ID)) {
    const style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = `
.pp-launcher, .pp-root {
  --pp-sans: -apple-system, "Pretendard Variable", Pretendard, "Noto Sans KR", system-ui, sans-serif;
  --ui-bg: #17181c; --ui-fg: #f1f2f4; --ui-soft: #cfd2d8; --ui-sub: #a5a9b2;
  --ui-chip: rgb(255 255 255 / 0.1); --ui-card: #22242a; --ui-field: #26282e;
  --ui-on: #f1f2f4; --ui-on-fg: #17181c; --ui-error: #ffb1ab;
  --ui-drop: rgb(0 0 0 / 0.45);
}
:is(.pp-launcher, .pp-root)[data-look="light"] {
  --ui-bg: #ffffff; --ui-fg: #1a1b1f; --ui-soft: #43474f; --ui-sub: #696d76;
  --ui-chip: #eceef1; --ui-card: #f4f5f7; --ui-field: #f4f5f7;
  --ui-on: #1a1b1f; --ui-on-fg: #ffffff; --ui-error: #b3261e;
  --ui-drop: rgb(28 34 48 / 0.2);
}
.pp-launcher {
  position: fixed; right: 0; top: 70%; z-index: 9990;
  writing-mode: vertical-rl; padding: 14px 7px; border: none;
  border-radius: 12px 0 0 12px; background: var(--ui-card); color: var(--ui-fg);
  font: 600 12px var(--pp-sans); letter-spacing: 1px; cursor: pointer;
  box-shadow: -2px 4px 14px rgba(0,0,0,0.3);
}
.pp-root[hidden] { display: none !important; }
.pp-root {
  position: fixed; inset: 0; z-index: 2147482600;
  display: flex; flex-direction: column;
  background: var(--ui-bg); color: var(--ui-fg);
  font: 400 15px/1.45 var(--pp-sans); -webkit-font-smoothing: antialiased;
}
.pp-root *, .pp-root *::before, .pp-root *::after { box-sizing: border-box; }
.pp-root button {
  appearance: none; margin: 0; padding: 0; border: 0; background: none;
  color: inherit; font: inherit; text-align: inherit; cursor: pointer;
}
.pp-top {
  flex: none; display: flex; align-items: center; gap: 8px;
  min-height: 50px; padding: 6px 12px 6px 16px;
  border-bottom: 1px solid rgb(255 255 255 / 0.06);
}
.pp-top-title { flex: 1; font-size: 14px; font-weight: 700; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.pp-top-actions { display: flex; gap: 6px; }
.pp-root .pp-top-btn { padding: 6px 12px; border-radius: 99px; background: var(--ui-chip); font-size: 12.5px; font-weight: 600; }
.pp-root .pp-top-hot { background: #ffd9d6; color: #8c1f1a; }
.pp-stage { flex: 1; min-height: 0; display: flex; justify-content: center; align-items: center; overflow: auto; padding: 10px 0 20px; }
.pp-start { display: flex; flex-direction: column; gap: 14px; width: min(500px, 100%); max-height: 100%; overflow: auto; padding: 10px 18px 28px; }
.pp-start h2 { margin: 0; font-size: 21px; font-weight: 700; }
.pp-start h3 { margin: 6px 0 -6px; color: var(--ui-sub); font-size: 12.5px; font-weight: 600; }
.pp-field { display: grid; gap: 6px; color: var(--ui-soft); font-size: 13px; }
.pp-input { width: 100%; padding: 11px 13px; border: 0; border-radius: 12px; background: var(--ui-field); color: var(--ui-fg); font: 400 14.5px var(--pp-sans); outline: none; }
.pp-note { margin: 0; color: var(--ui-sub); font-size: 12.5px; line-height: 1.5; }
.pp-error { margin: 0; color: var(--ui-error); font-size: 13px; }
.pp-root .pp-go { padding: 14px; border-radius: 16px; background: var(--ui-on); color: var(--ui-on-fg); font-size: 15px; font-weight: 700; text-align: center; }
.pp-root .pp-go:disabled { opacity: 0.45; cursor: default; }
.pp-models { display: grid; grid-template-columns: repeat(auto-fill, minmax(76px, 1fr)); gap: 6px; }
.pp-root .pp-model {
  padding: 9px 4px; border-radius: 12px; background: var(--ui-card); color: var(--ui-soft);
  font-size: 11.5px; text-align: center; word-break: keep-all;
}
.pp-root .pp-model[aria-checked="true"] { background: var(--ui-on); color: var(--ui-on-fg); font-weight: 700; }
.pp-history { display: grid; gap: 8px; }
.pp-old { display: flex; align-items: center; gap: 8px; padding: 10px 12px; border-radius: 14px; background: var(--ui-card); }
.pp-root .pp-old-open { flex: 1; display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.pp-old-open b { font-size: 13.5px; }
.pp-old-open small { color: var(--ui-sub); font-size: 11.5px; }

/* 스마트폰 프레임 */
.pp-phone {
  --bg: #ffffff; --card: #f4f5f7; --fg: #1a1b1f; --sub: #73777f; --line: #e6e8ec;
  --accent: #2f6fe4; --me: #ffe45e; --me-fg: #2a2414; --you: #f1f2f4; --you-fg: #1a1b1f;
  --plate: rgb(255 255 255 / 0.72); --plate-fg: #1d1f24;
  position: relative; width: min(370px, 94vw); height: min(760px, 100%);
  padding: 10px; border-radius: 42px;
  background: linear-gradient(135deg, #4b4f58, #1a1b20 40%, #0e0f12);
  box-shadow: 0 24px 60px var(--ui-drop);
  display: flex; flex-direction: column;
}
.pp-phone[data-dark] {
  --bg: #111215; --card: #1e2025; --fg: #f4f5f7; --sub: #9b9fa8; --line: #292b31;
  --accent: #8ab4ff; --you: #26282e; --you-fg: #f4f5f7;
}
.pp-phone[data-device="letters"] {
  --bg: #fbf6ea; --card: #f5edda; --fg: #3a2f22; --sub: #7a6a53; --line: #e8dcc2;
  --accent: #96433a; --me: #f5edda; --me-fg: #3a2f22; --you: #ffffff; --you-fg: #3a2f22;
  border-radius: 18px;
}
.pp-screen {
  flex: 1; min-height: 0; display: flex; flex-direction: column;
  overflow: hidden; border-radius: 33px; background: var(--wall-bg, var(--bg)); color: var(--fg);
}
.pp-phone[data-device="letters"] .pp-screen { border-radius: 10px; }
.pp-status {
  flex: none; display: flex; justify-content: space-between; align-items: center;
  height: 36px; padding: 4px 20px 0; font-size: 13px; font-weight: 600;
}
.pp-view { flex: 1; min-height: 0; display: flex; flex-direction: column; }
.pp-homebar { flex: none; display: grid; place-items: center; height: 24px; width: 100%; }
.pp-homebar i { width: 120px; height: 4.5px; border-radius: 99px; background: currentColor; opacity: 0.45; }

/* 잠금 화면 */
.pp-lock {
  flex: 1; display: flex; flex-direction: column; align-items: center;
  padding: 28px 18px 20px; color: var(--wall-ink, #1d1f24);
}
.pp-lock-date { font-size: 15px; font-weight: 600; }
.pp-lock-clock { font-size: 72px; font-weight: 600; line-height: 1.05; letter-spacing: -0.03em; margin: 4px 0 18px; }
.pp-lock-notes { display: grid; gap: 8px; width: 100%; margin-top: auto; }
.pp-notif {
  display: flex; align-items: center; gap: 10px; padding: 11px 13px;
  border-radius: 18px; background: var(--plate); color: var(--plate-fg); font-size: 13px;
}
.pp-notif b { display: block; font-weight: 700; }
.pp-lock-tip {
  margin-top: 16px; padding: 10px 18px; border-radius: 99px;
  background: var(--plate); color: var(--plate-fg); font-size: 13px; font-weight: 600;
}
.pp-pin { justify-content: center; gap: 14px; }
.pp-dots { display: flex; gap: 16px; }
.pp-dots i { width: 12px; height: 12px; border: 1.5px solid currentColor; border-radius: 50%; }
.pp-dots i.on { background: currentColor; }
.pp-pins { display: grid; grid-template-columns: repeat(3, 66px); gap: 12px 18px; }
.pp-root .pp-pins button { height: 66px; border-radius: 50%; background: rgb(128 128 128 / 0.16); font-size: 26px; text-align: center; }
.pp-root .pp-pins .pp-del { background: none; font-size: 14px; }
.pp-root .pp-finger { padding: 10px 16px; border-radius: 99px; background: var(--plate); color: var(--plate-fg); font-size: 12.5px; font-weight: 600; }

/* 홈 화면 */
.pp-home { flex: 1; display: flex; flex-direction: column; padding: 14px 16px 8px; overflow: auto; gap: 18px; }
.pp-widget-box { padding: 14px 16px; border-radius: 22px; background: var(--plate); color: var(--plate-fg); }
.pp-widget-box small { display: block; font-size: 11.5px; opacity: 0.7; }
.pp-widget-box b { display: block; font-size: 16px; margin-top: 2px; }
.pp-apps { display: grid; grid-template-columns: repeat(4, 1fr); gap: 18px 6px; }
.pp-root .pp-app { display: flex; flex-direction: column; align-items: center; gap: 6px; text-align: center; }
.pp-icon {
  position: relative; display: grid; place-items: center; width: 54px; height: 54px;
  border-radius: 16px; font-size: 24px; color: #fff; box-shadow: 0 4px 12px rgb(0 0 0 / 0.12);
}
.pp-icon em {
  position: absolute; top: -5px; right: -6px; min-width: 19px; height: 19px; padding: 0 5px;
  border-radius: 10px; background: #f2453b; color: #fff; font: 700 11px/19px var(--pp-sans);
}
.pp-app-name { font-size: 11.5px; font-weight: 600; color: var(--wall-ink, #1d1f24); max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

/* 앱 내부 */
.pp-page { flex: 1; min-height: 0; display: flex; flex-direction: column; background: var(--bg); color: var(--fg); }
.pp-bar { flex: none; display: grid; grid-template-columns: 44px 1fr 44px; align-items: center; min-height: 46px; padding: 0 10px; border-bottom: 1px solid var(--line); }
.pp-root .pp-back { display: grid; place-items: center; width: 34px; height: 34px; font-size: 20px; }
.pp-bar-title { text-align: center; font-size: 15.5px; font-weight: 700; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.pp-scroll { flex: 1; min-height: 0; overflow: auto; padding: 10px 14px 20px; }
.pp-list { display: flex; flex-direction: column; gap: 6px; }
.pp-row { display: flex; align-items: center; gap: 11px; width: 100%; padding: 10px 11px; border-radius: 14px; background: var(--card); text-align: left; }
.pp-ava { flex: none; display: grid; place-items: center; width: 40px; height: 40px; border-radius: 50%; background: var(--c, #7c9cc9); color: #fff; font-weight: 700; font-size: 15px; }
.pp-row-main { flex: 1; min-width: 0; }
.pp-row-title { display: block; font-size: 14.5px; font-weight: 600; }
.pp-row-sub { display: block; color: var(--sub); font-size: 12.5px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.pp-row-end { flex: none; text-align: right; font-size: 11.5px; color: var(--sub); }
.pp-row-end em { display: inline-block; margin-top: 3px; min-width: 18px; height: 18px; padding: 0 5px; border-radius: 9px; background: #f2453b; color: #fff; font: 700 10.5px/18px var(--pp-sans); }
.pp-draft { color: #e05248; font-weight: 700; margin-right: 4px; }

/* 메신저 대화 */
.pp-lines { display: flex; flex-direction: column; gap: 6px; }
.pp-line { display: flex; align-items: flex-end; gap: 5px; max-width: 88%; }
.pp-line.me { align-self: flex-end; flex-direction: row-reverse; }
.pp-bubble { padding: 8px 12px; border-radius: 16px; background: var(--you); color: var(--you-fg); font-size: 14px; line-height: 1.45; white-space: pre-wrap; word-break: break-word; }
.pp-line.me .pp-bubble { background: var(--me); color: var(--me-fg); }
.pp-bubble.pp-gone { background: none; border: 1px dashed var(--sub); color: var(--sub); font-size: 12.5px; }
.pp-time { flex: none; color: var(--sub); font-size: 10px; }
.pp-tr { display: block; margin-top: 2px; font-size: 0.88em; opacity: 0.72; }
.pp-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 4px; }
.pp-shot { aspect-ratio: 1; display: flex; align-items: flex-end; padding: 7px; border-radius: 8px; background: var(--c, #cfdcf5); color: #1d1f24; font-size: 11px; font-weight: 600; line-height: 1.25; }
.pp-paper { padding: 6px 2px; }
.pp-paper h4 { margin: 0 0 6px; font-size: 18px; }
.pp-paper small { display: block; margin-bottom: 12px; color: var(--sub); font-size: 12px; }
.pp-paper p { margin: 0; font-size: 14px; line-height: 1.7; white-space: pre-wrap; }
.pp-seg { display: flex; gap: 4px; margin-bottom: 10px; padding: 3px; border-radius: 12px; background: var(--card); }
.pp-root .pp-seg button { flex: 1; padding: 6px 4px; border-radius: 9px; font-size: 12px; color: var(--sub); text-align: center; }
.pp-root .pp-seg button[aria-selected="true"] { background: var(--bg); color: var(--fg); font-weight: 700; }
.pp-post { padding: 12px 0; border-bottom: 1px solid var(--line); font-size: 13.5px; }
.pp-post small { display: block; margin-top: 6px; color: var(--sub); font-size: 11.5px; }
.pp-compose { flex: none; display: flex; gap: 6px; padding: 8px 10px; border-top: 1px solid var(--line); background: var(--card); }
.pp-compose textarea { flex: 1; border: 0; border-radius: 16px; padding: 8px 12px; background: var(--bg); color: var(--fg); font: 400 13.5px var(--pp-sans); resize: none; outline: none; }
.pp-compose button { padding: 0 14px; border-radius: 16px; background: var(--me); color: var(--me-fg); font-size: 13px; font-weight: 700; }
.pp-wait { display: flex; flex-direction: column; align-items: center; gap: 14px; text-align: center; padding: 24px; }
.pp-spinner { width: 34px; height: 34px; border: 3px solid var(--ui-chip); border-top-color: var(--ui-fg); border-radius: 50%; animation: pp-spin 0.8s linear infinite; }
@keyframes pp-spin { to { transform: rotate(360deg); } }
    `;
    document.head.appendChild(style);
  }

  // 2. 저장소 및 설정
  const DEFAULTS = {
    apiKey: "",
    model: DEFAULT_MODEL,
    look: "dark",
    language: "auto",
  };

  function loadStore() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    } catch {
      return {};
    }
  }
  function saveStore(obj) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(obj));
    } catch (e) {
      console.warn("[Phone Peek] 저장 용량 초과", e);
    }
  }
  function getSettings() {
    return { ...DEFAULTS, ...(loadStore().settings || {}) };
  }
  function setSettings(next) {
    const s = loadStore();
    s.settings = { ...DEFAULTS, ...(s.settings || {}), ...next };
    saveStore(s);
  }
  function getPeeks() {
    const list = loadStore().peeks;
    return Array.isArray(list) ? list : [];
  }
  function savePeek(peek) {
    const s = loadStore();
    const list = Array.isArray(s.peeks) ? s.peeks : [];
    s.peeks = [peek, ...list.filter((p) => p.id !== peek.id)].slice(0, 12);
    saveStore(s);
  }
  function deletePeek(id) {
    const s = loadStore();
    s.peeks = (Array.isArray(s.peeks) ? s.peeks : []).filter((p) => p.id !== id);
    saveStore(s);
  }

  // 3. 루미버스 현재 채팅방에서 최근 메시지 / 캐릭터명 자동 추출
  function scrapeCurrentChat() {
    // 일반적인 채팅 메시지 블록 탐색
    const candidates = Array.from(
      document.querySelectorAll('[class*="message"], [data-message-id], article')
    ).filter((el) => {
      const txt = (el.innerText || "").trim();
      return txt.length > 5 && txt.length < 4000 && !el.closest(".pp-root");
    });

    // 중복(부모-자식 동시 선택) 제거: 가장 안쪽 요소만 유지
    const leaf = candidates.filter(
      (el) => !candidates.some((other) => other !== el && el.contains(other))
    );

    const recent = leaf.slice(-24).map((el) =>
      (el.innerText || "")
        .replace(/\[STATUS_WIDGET\][\s\S]*?\[\/STATUS_WIDGET\]/gi, "")
        .replace(/\n{3,}/g, "\n\n")
        .trim()
    ).filter(Boolean);

    let log = recent.join("\n\n");
    if (log.length > 14000) log = log.slice(-14000);

    // 제목/헤더에서 캐릭터명 추정
    const titleGuess = (
      document.querySelector("header h1, header h2, [class*='char-name'], [class*='character-name']")?.innerText || ""
    ).trim().slice(0, 30);

    return { log, titleGuess };
  }

  function insertIntoLumiverseComposer(text) {
    const box =
      document.querySelector("textarea") ||
      document.querySelector('[contenteditable="true"]');
    if (!box) return false;
    box.focus();
    if (box.tagName === "TEXTAREA" || box.tagName === "INPUT") {
      const val = box.value.trim() ? `${box.value.trimEnd()}\n\n${text}` : text;
      const setter = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, "value")?.set;
      if (setter) setter.call(box, val);
      else box.value = val;
      box.dispatchEvent(new Event("input", { bubbles: true }));
    } else {
      document.execCommand("insertText", false, text);
    }
    return true;
  }

  // 4. OpenRouter 호출
  const DEVICES = [
    ["", "인물에 맞게"], ["slab", "아이폰"], ["galaxy", "갤럭시"], ["flip", "플립"],
    ["grid", "실속형"], ["gaming", "게이밍"], ["home", "홈버튼"],
    ["folder", "폴더폰"], ["letters", "편지함"],
  ];
  const APP_META = {
    messages: ["메신저", "💬", "#fcca0c"],
    calls: ["통화", "📞", "#2fbe6c"],
    search: ["인터넷", "🌐", "#3a82f6"],
    videos: ["유튜브", "▶", "#f23b3b"],
    sns: ["인스타", "📸", "#d8469c"],
    notes: ["메모", "📝", "#ff9d3b"],
    photos: ["앨범", "🖼", "#6a8ef0"],
    calendar: ["일정", "📅", "#21b3a0"],
    pay: ["결제", "💳", "#4bb5a6"],
    alarms: ["알람", "⏰", "#5666a8"],
    places: ["장소", "📍", "#3da45a"],
    settings: ["설정", "⚙️", "#757b86"],
  };

  const SYSTEM_PROMPT = `You invent the private phone of ONE character from an ongoing roleplay, right after the latest message. Return ONE JSON object only (no markdown fences, no commentary).
Write naturally in Korean (unless the character uses another language in LOG, then include "tr" with Korean translation).
Keep it messy, short, realistic, and deeply tied to LOG. Never invent huge contradictory facts.

JSON schema:
{
  "tie": {"now": "한 줄 관계 요약", "hidden": "말 못 할 속마음"},
  "device": {"model": "slab|galaxy|flip|grid|gaming|home|folder|letters", "why": "이 기종을 쓰는 짧은 이유", "dark": false, "tone": "#b8d4f0", "wallWhy": "배경화면 이유"},
  "status": {"time": "23:41", "date": "6월 19일 목요일", "battery": 57},
  "lock": {"pin": "0000", "hint": "25자 이내 힌트"},
  "notifications": [{"from": "이름", "text": "알림 내용", "time": "방금"}],
  "messages": [{"name": "상대 이름", "time": "오후 10:12", "unread": 0, "lead": true, "draft": "쓰다 만 글(선택)", "lines": [{"me": false, "text": "대사", "time": "오후 10:10", "deleted": false}]}],
  "calls": [{"name": "이름", "kind": "out|in|missed|cancelled", "time": "어제", "length": "3분"}],
  "search": [{"q": "검색어", "time": "오후 9:30"}],
  "web": [{"title": "페이지 제목", "site": "사이트명", "time": "어제", "secret": false}],
  "videos": [{"title": "영상 제목", "channel": "채널명", "length": "12:04", "time": "어제"}],
  "sns": [{"handle": "계정명", "secret": false, "bio": "소개", "posts": [{"text": "글 내용", "time": "2일 전", "likes": 12}]}],
  "notes": [{"title": "제목", "body": "본문", "time": "어제", "locked": false}],
  "photos": [{"caption": "사진 설명(20자 내외)", "tone": "#f3d5e5", "time": "어제", "kind": "own|got|secret|together"}],
  "calendar": [{"date": "6월 21일", "title": "일정", "memo": "메모"}],
  "pay": [{"place": "결제처", "amount": "12,000원", "time": "어제"}],
  "alarms": [{"time": "07:30", "label": "알람 이름", "on": true}],
  "places": [{"name": "장소", "note": "메모", "time": "어제"}]
}`;

  async function callOpenRouter(system, user, apiKey, model) {
    const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: model || DEFAULT_MODEL,
        temperature: 0.9,
        max_tokens: 8000,
        messages: [
          { role: "system", content: system },
          { role: "user", content: user },
        ],
      }),
    });
    if (!res.ok) {
      let msg = `API 오류 (${res.status})`;
      try { msg = (await res.json())?.error?.message || msg; } catch {}
      throw new Error(msg);
    }
    const data = await res.json();
    return data?.choices?.[0]?.message?.content || "";
  }

  function parseLoose(text) {
    const cleaned = String(text || "").replace(/<think>[\s\S]*?<\/think>/gi, "").trim();
    const s = cleaned.indexOf("{");
    const e = cleaned.lastIndexOf("}");
    if (s < 0 || e < s) throw new Error("AI가 올바른 JSON을 반환하지 않았어요.");
    return JSON.parse(cleaned.slice(s, e + 1));
  }

  // 5. DOM 헬퍼
  const h = (tag, props = {}, ...kids) => {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(props)) {
      if (v == null || v === false) continue;
      if (k === "class") el.className = v;
      else if (k === "value") el.value = v;
      else if (k === "vars") for (const [n, val] of Object.entries(v)) el.style.setProperty(n, val);
      else if (k.startsWith("on") && typeof v === "function") el.addEventListener(k.slice(2), v);
      else el.setAttribute(k, v === true ? "" : v);
    }
    for (const kid of kids.flat(3)) {
      if (kid != null && kid !== false) el.append(kid instanceof Node ? kid : String(kid));
    }
    return el;
  };
  const TONE_LIST = ["#7c9cc9", "#c98f7c", "#7fb08f", "#b48ac2", "#c9a95f", "#6fa9b3", "#c27f97"];
  const toneOf = (s) => TONE_LIST[[...String(s || "x")].reduce((a, c) => a + c.charCodeAt(0), 0) % TONE_LIST.length];

  // 6. UI 상태
  const launcher = h("button", { class: "pp-launcher", type: "button", title: "휴대폰 훔쳐보기" }, "휴대폰");
  const topTitle = h("span", { class: "pp-top-title" }, "휴대폰 훔쳐보기");
  const topActions = h("div", { class: "pp-top-actions" });
  const stage = h("div", { class: "pp-stage" });
  const root = h(
    "div",
    { class: "pp-root", hidden: true },
    h("header", { class: "pp-top" }, topTitle, topActions),
    stage
  );
  document.body.append(launcher, root);

  function applyLook() {
    const light = getSettings().look === "light";
    for (const el of [launcher, root]) {
      if (light) el.setAttribute("data-look", "light");
      else el.removeAttribute("data-look");
    }
  }
  applyLook();

  let currentPeek = null;
  let ui = null;
  let busy = false;
  let draftModel = "";
  let draftName = "";
  let draftUser = "";

  const topBtn = (label, onclick, cls = "") =>
    h("button", { type: "button", class: `pp-top-btn ${cls}`.trim(), onclick }, label);

  function closeModal() {
    root.hidden = true;
    currentPeek = null;
    ui = null;
  }

  function showSettings() {
    const s = getSettings();
    topTitle.textContent = "Phone Peek 설정";
    topActions.replaceChildren(topBtn("돌아가기", showStart), topBtn("닫기", closeModal));
    const keyInput = h("input", { class: "pp-input", type: "password", placeholder: "sk-or-v1-...", value: s.apiKey });
    const modelInput = h("input", { class: "pp-input", type: "text", placeholder: DEFAULT_MODEL, value: s.model });
    const langSel = h("select", { class: "pp-input", value: s.language },
      h("option", { value: "auto" }, "캐릭터 언어 + 한국어 번역"),
      h("option", { value: "ko" }, "모두 한국어")
    );
    langSel.value = s.language;
    const msg = h("p", { class: "pp-note" });
    stage.replaceChildren(
      h("div", { class: "pp-start" },
        h("h2", {}, "OpenRouter 연결 설정"),
        h("label", { class: "pp-field" }, "OpenRouter API 키", keyInput),
        h("label", { class: "pp-field" }, "사용할 모델명", modelInput),
        h("label", { class: "pp-field" }, "언어 설정", langSel),
        h("button", {
          type: "button", class: "pp-go",
          onclick: () => {
            setSettings({ apiKey: keyInput.value.trim(), model: modelInput.value.trim() || DEFAULT_MODEL, language: langSel.value });
            msg.textContent = "저장되었습니다.";
          },
        }, "저장하기"),
        msg,
        h("p", { class: "pp-note" }, "API 키는 현재 브라우저의 localStorage에만 저장됩니다.")
      )
    );
  }

  function showStart(errText = "") {
    const scraped = scrapeCurrentChat();
    if (!draftName && scraped.titleGuess) draftName = scraped.titleGuess;
    const s = getSettings();
    const history = getPeeks();
    topTitle.textContent = "휴대폰 훔쳐보기";
    topActions.replaceChildren(
      topBtn(s.look === "light" ? "다크" : "화이트", () => {
        setSettings({ look: getSettings().look === "light" ? "dark" : "light" });
        applyLook();
        showStart();
      }),
      topBtn("설정", showSettings),
      topBtn("닫기", closeModal)
    );

    const nameInput = h("input", {
      class: "pp-input", type: "text", placeholder: "예: 이도하, 권재혁", value: draftName,
      oninput: (e) => { draftName = e.target.value; },
    });
    const userInput = h("input", {
      class: "pp-input", type: "text", placeholder: "내 이름 (페르소나, 예: 차유건)", value: draftUser,
      oninput: (e) => { draftUser = e.target.value; },
    });
    const modelsBox = h("div", { class: "pp-models" });
    const renderModels = () => {
      modelsBox.replaceChildren(
        ...DEVICES.map(([val, label]) =>
          h("button", {
            type: "button", class: "pp-model", "aria-checked": String(draftModel === val),
            onclick: () => { draftModel = val; renderModels(); },
          }, label)
        )
      );
    };
    renderModels();

    const histBox = h("div", { class: "pp-history" });
    if (history.length) {
      histBox.append(h("h3", {}, "전에 본 휴대폰"));
      for (const p of history) {
        histBox.append(
          h("div", { class: "pp-old" },
            h("button", { type: "button", class: "pp-old-open", onclick: () => openPhone(p) },
              h("b", {}, `${p.name} · ${p.data?.status?.date || ""} ${p.data?.status?.time || ""}`),
              h("small", {}, `${p.data?.tie?.now || "저장된 휴대폰"} · ${new Date(p.at).toLocaleString("ko-KR", { month: "numeric", day: "numeric", hour: "numeric", minute: "2-digit" })}`)
            ),
            topBtn("삭제", () => { deletePeek(p.id); showStart(); })
          )
        );
      }
    }

    stage.replaceChildren(
      h("div", { class: "pp-start" },
        h("h2", {}, "누구 휴대폰을 볼까요?"),
        errText && h("p", { class: "pp-error" }, errText),
        !s.apiKey && h("p", { class: "pp-error" }, "먼저 우측 상단 [설정]에서 OpenRouter API 키를 입력해 주세요."),
        h("label", { class: "pp-field" }, "캐릭터 이름", nameInput),
        h("label", { class: "pp-field" }, "내 이름 (선택)", userInput),
        h("h3", {}, "기종"),
        modelsBox,
        h("button", { type: "button", class: "pp-go", disabled: busy, onclick: () => makePhone() },
          busy ? "만드는 중..." : "몰래 집어 들기"),
        h("p", { class: "pp-note" }, `현재 화면에서 최근 대화 약 ${scraped.log.length.toLocaleString()}자를 자동으로 읽어옵니다.`),
        histBox
      )
    );
  }

  async function makePhone() {
    const s = getSettings();
    if (!s.apiKey) return showStart("설정에서 OpenRouter API 키를 먼저 입력해 주세요.");
    const owner = draftName.trim();
    if (!owner) return showStart("캐릭터 이름을 입력해 주세요.");
    const { log } = scrapeCurrentChat();
    if (!log) return showStart("현재 화면에서 채팅 메시지를 찾지 못했어요. 채팅방 안에서 열어 주세요.");

    busy = true;
    topTitle.textContent = `${owner}의 휴대폰 만드는 중...`;
    topActions.replaceChildren(topBtn("닫기", closeModal));
    stage.replaceChildren(
      h("div", { class: "pp-wait" },
        h("div", { class: "pp-spinner" }),
        h("p", { class: "pp-note" }, `숨을 죽이고 ${owner}의 휴대폰을 집어 드는 중... (${s.model})`)
      )
    );

    try {
      const userPrompt = [
        `PHONE OWNER: ${owner}`,
        draftUser.trim() ? `OTHER LEAD (the user peeking): ${draftUser.trim()}` : "",
        draftModel ? `DEVICE MODEL: force "${draftModel}"` : "",
        `LANGUAGE: ${s.language === "ko" ? "Korean only." : "Korean unless LOG uses another language."}`,
        `LOG (latest chat messages):\n${log}`,
        `\nGenerate ${owner}'s private phone JSON now.`,
      ].filter(Boolean).join("\n\n");

      const rawText = await callOpenRouter(SYSTEM_PROMPT, userPrompt, s.apiKey, s.model);
      const parsed = parseLoose(rawText);
      const peek = { id: "pk_" + Date.now(), name: owner, user: draftUser.trim() || "나", at: Date.now(), data: parsed };
      savePeek(peek);
      busy = false;
      openPhone(peek);
    } catch (e) {
      busy = false;
      showStart(`휴대폰을 만들지 못했어요: ${e.message}`);
    }
  }

  // 7. 휴대폰 화면 렌더링
  function openPhone(peek) {
    currentPeek = peek;
    ui = { unlocked: false, pad: false, typed: "", nav: [], webTab: "search", opened: new Set() };
    renderPhone();
  }

  function renderPhone() {
    if (!currentPeek || !ui) return;
    const d = currentPeek.data || {};
    const dev = d.device || {};
    const st = d.status || { time: "23:41", date: "오늘", battery: 62 };
    const tone = dev.tone || "#c7d8ee";
    const isDark = Boolean(dev.dark || dev.model === "gaming");

    topTitle.textContent = `${currentPeek.name}의 ${dev.model === "letters" ? "편지함" : "휴대폰"}`;
    topActions.replaceChildren(
      topBtn("들키기", () => {
        const text = `*${currentPeek.name}의 휴대폰을 몰래 들여다보다가 눈이 마주쳤다.*`;
        insertIntoLumiverseComposer(text);
        closeModal();
      }, "pp-top-hot"),
      topBtn("내려놓기", showStart)
    );

    const screen = h("div", {
      class: "pp-screen",
      vars: {
        "--wall-bg": isDark ? "#1a1c24" : `linear-gradient(160deg, ${tone}, #eef2f7)`,
        "--wall-ink": isDark ? "#f1f2f4" : "#1d1f24",
      },
    });
    const phone = h("div", {
      class: "pp-phone",
      "data-device": dev.model || "slab",
      "data-dark": isDark ? "" : null,
    }, screen);

    if (dev.model !== "letters") {
      screen.append(h("div", { class: "pp-status" }, h("span", {}, st.time), h("span", {}, `${st.battery}%`)));
    }

    let bodyEl;
    if (!ui.unlocked) {
      bodyEl = renderLock(d, st);
    } else if (ui.nav.length === 0) {
      bodyEl = renderHome(d, st);
    } else {
      const cur = ui.nav[ui.nav.length - 1];
      bodyEl = renderApp(cur.view, cur.arg, d);
    }
    screen.append(bodyEl);

    if (dev.model !== "letters") {
      screen.append(
        h("button", {
          type: "button", class: "pp-homebar", "aria-label": "홈으로",
          onclick: () => { if (ui.unlocked) { ui.nav = []; renderPhone(); } },
        }, h("i", {}))
      );
    }

    stage.replaceChildren(phone);
  }

  function renderLock(d, st) {
    const lock = d.lock || {};
    const unlock = () => { ui.unlocked = true; ui.pad = false; ui.typed = ""; renderPhone(); };
    if (!ui.pad) {
      return h("div", { class: "pp-view pp-lock" },
        h("div", { class: "pp-lock-date" }, st.date || ""),
        h("div", { class: "pp-lock-clock" }, st.time || "23:41"),
        h("div", { class: "pp-lock-notes" },
          (d.notifications || []).slice(0, 3).map((n) =>
            h("div", { class: "pp-notif" },
              h("span", { class: "pp-ava", vars: { "--c": toneOf(n.from) } }, (n.from || "알")[0]),
              h("div", {}, h("b", {}, n.from || "알림"), h("span", {}, n.text || ""))
            )
          )
        ),
        h("button", { type: "button", class: "pp-lock-tip", onclick: () => { ui.pad = true; renderPhone(); } },
          lock.pin ? "눌러서 잠금 풀기" : "눌러서 열기")
      );
    }
    const pin = String(lock.pin || "").replace(/\D/g, "").slice(0, 4);
    if (!pin) { unlock(); return h("div"); }
    const press = (n) => {
      if (n === "←") { ui.typed = ui.typed.slice(0, -1); return renderPhone(); }
      ui.typed += n;
      if (ui.typed.length >= 4) {
        if (ui.typed === pin) return unlock();
        ui.typed = "";
      }
      renderPhone();
    };
    return h("div", { class: "pp-view pp-lock pp-pin" },
      h("div", { style: "font-weight:700" }, "비밀번호 입력"),
      h("div", { class: "pp-dots" }, [0, 1, 2, 3].map((i) => h("i", { class: i < ui.typed.length ? "on" : "" }))),
      lock.hint && h("div", { style: "font-size:12px;opacity:.8" }, `힌트: ${lock.hint}`),
      h("div", { class: "pp-pins" },
        ["1","2","3","4","5","6","7","8","9","","0","←"].map((n) =>
          n ? h("button", { type: "button", class: n === "←" ? "pp-del" : "", onclick: () => press(n) }, n) : h("span")
        )
      ),
      h("button", { type: "button", class: "pp-finger", onclick: unlock }, `잠든 ${currentPeek.name}의 손가락 빌리기`)
    );
  }

  function renderHome(d, st) {
    const apps = Object.keys(APP_META).filter((k) => {
      if (k === "settings") return true;
      if (k === "messages") return (d.messages || []).length > 0;
      if (k === "calls") return (d.calls || []).length > 0;
      if (k === "search") return (d.search || []).length > 0 || (d.web || []).length > 0;
      if (k === "videos") return (d.videos || []).length > 0;
      if (k === "sns") return (d.sns || []).length > 0;
      if (k === "notes") return (d.notes || []).length > 0;
      if (k === "photos") return (d.photos || []).length > 0;
      if (k === "calendar") return (d.calendar || []).length > 0;
      if (k === "pay") return (d.pay || []).length > 0;
      if (k === "alarms") return (d.alarms || []).length > 0;
      if (k === "places") return (d.places || []).length > 0;
      return false;
    });
    const unread = (d.messages || []).reduce((sum, t) => sum + (Number(t.unread) || 0), 0);
    return h("div", { class: "pp-view pp-home" },
      d.tie?.now && h("div", { class: "pp-widget-box" }, h("small", {}, st.date || "TODAY"), h("b", {}, d.tie.now)),
      h("div", { class: "pp-apps" },
        apps.map((k) => {
          const [label, icon, bg] = APP_META[k];
          return h("button", {
            type: "button", class: "pp-app",
            onclick: () => { ui.nav.push({ view: k }); renderPhone(); },
          },
            h("span", { class: "pp-icon", vars: { "background-color": bg } },
              icon, k === "messages" && unread > 0 && h("em", {}, unread)
            ),
            h("span", { class: "pp-app-name" }, label)
          );
        })
      )
    );
  }

  function makePage(title, content, foot = null) {
    return h("div", { class: "pp-view pp-page" },
      h("div", { class: "pp-bar" },
        h("button", { type: "button", class: "pp-back", onclick: () => { ui.nav.pop(); renderPhone(); } }, "‹"),
        h("span", { class: "pp-bar-title" }, title),
        h("span")
      ),
      h("div", { class: "pp-scroll" }, content),
      foot
    );
  }

  function renderApp(view, arg, d) {
    if (view === "messages") {
      return makePage("메신저", h("div", { class: "pp-list" },
        (d.messages || []).map((t, i) => {
          const last = (t.lines || []).slice(-1)[0];
          return h("button", {
            type: "button", class: "pp-row",
            onclick: () => { t.unread = 0; ui.nav.push({ view: "thread", arg: i }); renderPhone(); },
          },
            h("span", { class: "pp-ava", vars: { "--c": toneOf(t.name) } }, (t.name || "?")[0]),
            h("span", { class: "pp-row-main" },
              h("span", { class: "pp-row-title" }, t.name || "대화"),
              h("span", { class: "pp-row-sub" },
                t.draft ? [h("span", { class: "pp-draft" }, "임시저장"), t.draft] : (last?.deleted ? "삭제된 메시지" : last?.text || "")
              )
            ),
            h("span", { class: "pp-row-end" }, t.time || "", t.unread > 0 && h("em", {}, t.unread))
          );
        })
      ));
    }
    if (view === "thread") {
      const t = (d.messages || [])[arg];
      if (!t) return makePage("대화", "대화가 없습니다.");
      const ta = h("textarea", { rows: "1", placeholder: `${currentPeek.name}인 척 답장하기...`, value: t.draft || "" });
      const sendBtn = h("button", {
        type: "button",
        onclick: () => {
          const val = ta.value.trim();
          if (!val) return;
          t.lines = t.lines || [];
          t.lines.push({ me: true, text: val, time: "방금" });
          t.draft = "";
          savePeek(currentPeek);
          renderPhone();
        },
      }, "전송");
      return makePage(t.name,
        h("div", { class: "pp-lines" },
          (t.lines || []).map((l, k) => {
            const key = `${arg}:${k}`;
            const hidden = l.deleted && !ui.opened.has(key);
            return h("div", { class: `pp-line ${l.me ? "me" : ""}` },
              hidden
                ? h("button", { type: "button", class: "pp-bubble pp-gone", onclick: () => { ui.opened.add(key); renderPhone(); } }, "삭제된 메시지 (눌러서 보기)")
                : h("span", { class: "pp-bubble" }, l.text || "", l.tr && h("span", { class: "pp-tr" }, l.tr)),
              l.time && h("small", { class: "pp-time" }, l.time)
            );
          })
        ),
        h("div", { class: "pp-compose" }, ta, sendBtn)
      );
    }
    if (view === "calls") {
      return makePage("통화", h("div", { class: "pp-list" },
        (d.calls || []).map((c) =>
          h("div", { class: "pp-row" },
            h("span", { class: "pp-ava", vars: { "--c": toneOf(c.name) } }, (c.name || "?")[0]),
            h("span", { class: "pp-row-main" },
              h("span", { class: "pp-row-title" }, c.name),
              h("span", { class: "pp-row-sub" }, `${({ out: "건 전화", in: "받은 전화", missed: "부재중", cancelled: "취소됨" })[c.kind] || c.kind} ${c.length || ""}`)
            ),
            h("span", { class: "pp-row-end" }, c.time || "")
          )
        )
      ));
    }
    if (view === "search") {
      const seg = h("div", { class: "pp-seg" },
        h("button", { type: "button", "aria-selected": String(ui.webTab === "search"), onclick: () => { ui.webTab = "search"; renderPhone(); } }, "검색 기록"),
        h("button", { type: "button", "aria-selected": String(ui.webTab === "web"), onclick: () => { ui.webTab = "web"; renderPhone(); } }, "방문/탭")
      );
      const listEl = ui.webTab === "search"
        ? h("div", { class: "pp-list" }, (d.search || []).map((x) => h("div", { class: "pp-row" }, h("span", { class: "pp-row-main" }, h("span", { class: "pp-row-title" }, x.q)), h("span", { class: "pp-row-end" }, x.time || ""))))
        : h("div", { class: "pp-list" }, (d.web || []).map((x) => h("div", { class: "pp-row" }, h("span", { class: "pp-row-main" }, h("span", { class: "pp-row-title" }, (x.secret ? "🕶 " : "") + (x.title || "")), h("span", { class: "pp-row-sub" }, x.site || "")), h("span", { class: "pp-row-end" }, x.time || ""))));
      return makePage("인터넷", [seg, listEl]);
    }
    if (view === "videos") {
      return makePage("유튜브", h("div", { class: "pp-list" },
        (d.videos || []).map((v) =>
          h("div", { class: "pp-row" },
            h("span", { class: "pp-row-main" },
              h("span", { class: "pp-row-title" }, v.title),
              h("span", { class: "pp-row-sub" }, `${v.channel || ""} · ${v.length || ""}`)
            ),
            h("span", { class: "pp-row-end" }, v.time || "")
          )
        )
      ));
    }
    if (view === "sns") {
      return makePage("인스타그램", h("div", {},
        (d.sns || []).map((acc) =>
          h("div", { style: "margin-bottom:16px" },
            h("div", { style: "font-weight:700;font-size:14.5px;margin-bottom:4px" }, `${acc.secret ? "🔒 " : "@"}${acc.handle || ""}`),
            acc.bio && h("div", { style: "font-size:12.5px;color:var(--sub);margin-bottom:8px" }, acc.bio),
            (acc.posts || []).map((p) =>
              h("div", { class: "pp-post" }, p.text || "", h("small", {}, `♥ ${p.likes || 0} · ${p.time || ""}`))
            )
          )
        )
      ));
    }
    if (view === "notes") {
      return makePage("메모", h("div", { class: "pp-list" },
        (d.notes || []).map((n, i) =>
          h("button", { type: "button", class: "pp-row", onclick: () => { ui.nav.push({ view: "note", arg: i }); renderPhone(); } },
            h("span", { class: "pp-row-main" },
              h("span", { class: "pp-row-title" }, (n.locked ? "🔒 " : "") + (n.title || "메모")),
              h("span", { class: "pp-row-sub" }, n.locked ? "잠긴 메모" : (n.body || ""))
            ),
            h("span", { class: "pp-row-end" }, n.time || "")
          )
        )
      ));
    }
    if (view === "note") {
      const n = (d.notes || [])[arg];
      return makePage(n?.title || "메모", h("div", { class: "pp-paper" },
        h("h4", {}, n?.title || ""),
        h("small", {}, n?.time || ""),
        h("p", {}, n?.body || "")
      ));
    }
    if (view === "photos") {
      return makePage("앨범", h("div", { class: "pp-grid" },
        (d.photos || []).map((p) =>
          h("div", { class: "pp-shot", vars: { "--c": p.tone || "#d8e4f5" } }, p.caption || "")
        )
      ));
    }
    if (view === "calendar") {
      return makePage("일정", h("div", { class: "pp-list" },
        (d.calendar || []).map((c) => h("div", { class: "pp-row" }, h("span", { class: "pp-row-main" }, h("span", { class: "pp-row-title" }, c.title), h("span", { class: "pp-row-sub" }, c.memo || "")), h("span", { class: "pp-row-end" }, c.date || "")))
      ));
    }
    if (view === "pay") {
      return makePage("결제 내역", h("div", { class: "pp-list" },
        (d.pay || []).map((p) => h("div", { class: "pp-row" }, h("span", { class: "pp-row-main" }, h("span", { class: "pp-row-title" }, p.place), h("span", { class: "pp-row-sub" }, p.time || "")), h("span", { class: "pp-row-end", style: "font-weight:700;color:var(--fg)" }, p.amount || "")))
      ));
    }
    if (view === "alarms") {
      return makePage("알람", h("div", { class: "pp-list" },
        (d.alarms || []).map((a) => h("div", { class: "pp-row" }, h("span", { class: "pp-row-main" }, h("span", { class: "pp-row-title" }, a.time), h("span", { class: "pp-row-sub" }, a.label || "")), h("span", { class: "pp-row-end" }, a.on === false ? "꺼짐" : "켜짐")))
      ));
    }
    if (view === "places") {
      return makePage("다녀온 곳", h("div", { class: "pp-list" },
        (d.places || []).map((p) => h("div", { class: "pp-row" }, h("span", { class: "pp-row-main" }, h("span", { class: "pp-row-title" }, p.name), h("span", { class: "pp-row-sub" }, p.note || "")), h("span", { class: "pp-row-end" }, p.time || "")))
      ));
    }
    return makePage("설정", h("div", { class: "pp-paper" },
      h("h4", {}, `${currentPeek.name}의 휴대폰`),
      h("p", {}, `기종 이유: ${d.device?.why || "-"}\n배경화면: ${d.device?.wallWhy || "-"}\n현재 관계: ${d.tie?.now || "-"}\n속마음: ${d.tie?.hidden || "-"}`)
    ));
  }

  launcher.addEventListener("click", () => {
    root.hidden = false;
    if (currentPeek) renderPhone();
    else showStart();
  });

  return () => {
    launcher.remove();
    root.remove();
    document.getElementById(STYLE_ID)?.remove();
  };
}
