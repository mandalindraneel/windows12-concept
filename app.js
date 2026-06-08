"use strict";

const $  = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
function el(tag, attrs = {}, ...kids) {
  const n = document.createElement(tag);
  for (const k in attrs) {
    const v = attrs[k];
    if (v == null || v === false) continue;
    if (k === "class") n.className = v;
    else if (k === "html") n.innerHTML = v;
    else if (k === "text") n.textContent = v;
    else if (k === "style" && typeof v === "object") Object.assign(n.style, v);
    else if (k === "dataset") Object.assign(n.dataset, v);
    else if (k.startsWith("on") && typeof v === "function") n.addEventListener(k.slice(2).toLowerCase(), v);
    else n.setAttribute(k, v);
  }
  for (const c of kids.flat()) {
    if (c == null || c === false) continue;
    n.appendChild(typeof c === "object" ? c : document.createTextNode(c));
  }
  return n;
}
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const USER = { name: "Indraneel Mandal", initials: "IM" };

const SVG = {
  close:   '<svg viewBox="0 0 12 12"><path stroke="currentColor" stroke-width="1.4" d="M1 1l10 10M11 1L1 11"/></svg>',
  min:     '<svg viewBox="0 0 12 12"><path stroke="currentColor" stroke-width="1.4" d="M1.5 6h9"/></svg>',
  max:     '<svg viewBox="0 0 12 12"><rect x="1.5" y="1.5" width="9" height="9" fill="none" stroke="currentColor" stroke-width="1.3" rx="1"/></svg>',
  restore: '<svg viewBox="0 0 12 12"><rect x="1.5" y="3.5" width="7" height="7" fill="none" stroke="currentColor" stroke-width="1.2" rx="1"/><path fill="none" stroke="currentColor" stroke-width="1.2" d="M4 3.5V2.2A.7.7 0 0 1 4.7 1.5h5.1a.7.7 0 0 1 .7.7v5.1a.7.7 0 0 1-.7.7H8.5"/></svg>',
  back:    '<svg viewBox="0 0 24 24" width="18" height="18"><path fill="currentColor" d="M14 6l-6 6 6 6 1.4-1.4L10.8 12l4.6-4.6z"/></svg>',
  fwd:     '<svg viewBox="0 0 24 24" width="18" height="18"><path fill="currentColor" d="M10 6l6 6-6 6-1.4-1.4L13.2 12 8.6 7.4z"/></svg>',
  up:      '<svg viewBox="0 0 24 24" width="18" height="18"><path fill="currentColor" d="M12 8l-6 6 1.4 1.4L12 10.8l4.6 4.6L18 14z"/></svg>',
  reload:  '<svg viewBox="0 0 24 24" width="17" height="17"><path fill="currentColor" d="M12 5V2L8 6l4 4V7a5 5 0 1 1-5 5H5a7 7 0 1 0 7-7z"/></svg>',
  home:    '<svg viewBox="0 0 24 24" width="17" height="17"><path fill="currentColor" d="M12 3 3 11h2v9h5v-6h4v6h5v-9h2z"/></svg>',
  search:  '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M10 4a6 6 0 1 0 3.7 10.7l4.8 4.8 1.4-1.4-4.8-4.8A6 6 0 0 0 10 4Zm0 2a4 4 0 1 1 0 8 4 4 0 0 1 0-8Z"/></svg>',
  ext:     '<svg viewBox="0 0 24 24" width="16" height="16"><path fill="currentColor" d="M14 3v2h3.6l-7.3 7.3 1.4 1.4L19 6.4V10h2V3h-7ZM5 5h5V3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5h-2v5H5V5Z"/></svg>',
  plus:    '<svg viewBox="0 0 24 24" width="18" height="18"><path fill="currentColor" d="M11 5h2v6h6v2h-6v6h-2v-6H5v-2h6z"/></svg>',
  net:     '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 18a1.6 1.6 0 1 1 0 3.2A1.6 1.6 0 0 1 12 18Zm0-5c1.7 0 3.3.7 4.4 1.8l-1.5 1.5A4 4 0 0 0 12 16a4 4 0 0 0-2.9 1.2l-1.5-1.5A6.2 6.2 0 0 1 12 13Zm0-4.5c2.9 0 5.5 1.2 7.4 3.1l-1.5 1.5A8.4 8.4 0 0 0 12 11a8.4 8.4 0 0 0-5.9 2.4L4.6 12A10.4 10.4 0 0 1 12 8.5Zm0-4.5c4 0 7.7 1.6 10.3 4.3l-1.5 1.5A12.6 12.6 0 0 0 12 6.5 12.6 12.6 0 0 0 3.2 9.8L1.7 8.3A14.6 14.6 0 0 1 12 4Z"/></svg>',
  vol:     '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M4 9v6h4l5 5V4L8 9H4Zm12.5 3a3.5 3.5 0 0 0-2-3.2v6.4a3.5 3.5 0 0 0 2-3.2Zm-2-7.3v2.1a6 6 0 0 1 0 10.4v2.1a8 8 0 0 0 0-14.6Z"/></svg>',
  bat:     '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M4 8h13a2 2 0 0 1 2 2v.5h1.5v3H19v.5a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2Zm0 2v4h13v-4H4Z"/></svg>',
  wifi:    '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 18a1.6 1.6 0 1 1 0 3.2A1.6 1.6 0 0 1 12 18Zm0-5c1.7 0 3.3.7 4.4 1.8l-1.5 1.5A4 4 0 0 0 12 16a4 4 0 0 0-2.9 1.2l-1.5-1.5A6.2 6.2 0 0 1 12 13Zm0-4.5c2.9 0 5.5 1.2 7.4 3.1l-1.5 1.5A8.4 8.4 0 0 0 12 11a8.4 8.4 0 0 0-5.9 2.4L4.6 12A10.4 10.4 0 0 1 12 8.5Zm0-4.5c4 0 7.7 1.6 10.3 4.3l-1.5 1.5A12.6 12.6 0 0 0 12 6.5 12.6 12.6 0 0 0 3.2 9.8L1.7 8.3A14.6 14.6 0 0 1 12 4Z"/></svg>',
  bt:      '<svg viewBox="0 0 24 24"><path fill="currentColor" d="m12 2 5 4-4 3 4 3-5 4v-7l-3 3-1.4-1.4L10.6 12 7.6 9.4 9 8l3 3V2Zm1.5 4.6L12 5.4v2.4l1.5-1.2ZM12 16.2v2.4l1.5-1.2-1.5-1.2Z"/></svg>',
  plane:   '<svg viewBox="0 0 24 24"><path fill="currentColor" d="m21 14-9-4V4.5a1.5 1.5 0 0 0-3 0V10l-7 3v2l7-2v4l-2 1.5V20l3.5-1 3.5 1v-1.5L11 17v-4l10 3v-2Z"/></svg>',
  saver:   '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z"/></svg>',
  moon:    '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12.3 3a7 7 0 1 0 8.7 9.2A9 9 0 0 1 12.3 3Z"/></svg>',
  acc:     '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 2a2 2 0 1 1 0 4 2 2 0 0 1 0-4Zm9 5c0 .6-.4 1-1 1-2 .4-4 .6-5 .7V14l2 6.3c.2.6-.2 1.2-.8 1.4-.6.2-1.2-.1-1.4-.7L13 16h-2l-1.8 5c-.2.6-.8.9-1.4.7-.6-.2-1-.8-.8-1.4L9 14V8.7C8 8.6 6 8.4 4 8c-.6 0-1-.4-1-1s.5-1 1-1c2.7.5 5.6.7 8 .7s5.3-.2 8-.7c.6 0 1 .4 1 1Z"/></svg>',
  gear:    '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm0 2a2 2 0 1 1 0 4 2 2 0 0 1 0-4Zm9 2 2 1.5-2 3.4-2.3-1a8 8 0 0 1-3 1.7L15.2 22H8.8l-.4-2.4a8 8 0 0 1-3-1.7l-2.3 1-2-3.4 2-1.5a9 9 0 0 1 0-3.6l-2-1.5 2-3.4 2.3 1a8 8 0 0 1 3-1.7L8.8 2h6.4l.4 2.4a8 8 0 0 1 3 1.7l2.3-1 2 3.4-2 1.5a9 9 0 0 1 0 3.6Z"/></svg>',
  powerIco:'<svg viewBox="0 0 24 24"><path fill="currentColor" d="M13 3h-2v10h2V3Zm4.8 2.2-1.4 1.4A7 7 0 1 1 7.6 6.6L6.2 5.2a9 9 0 1 0 11.6 0Z"/></svg>',
  sleep:   '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12.3 3a7 7 0 1 0 8.7 9.2A9 9 0 0 1 12.3 3Z"/></svg>',
  restart: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 5V2L8 6l4 4V7a5 5 0 1 1-5 5H5a7 7 0 1 0 7-7z"/></svg>',
  taskview:'<svg viewBox="0 0 24 24"><path fill="currentColor" d="M3 4h8v7H3V4Zm10 0h8v4h-8V4ZM3 13h8v7H3v-7Zm10-3h8v10h-8V10Z"/></svg>',
  folder:  '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M4 6a2 2 0 0 1 2-2h4l2 2h6a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6Z"/></svg>',
  file:    '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M6 2h8l5 5v13a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1Zm8 1.5V8h4.5L14 3.5Z"/></svg>',
  img:     '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm1 11.5L9 12l3 3.5L15 11l4 5.5V7H5v9.5ZM8.5 9.5A1.5 1.5 0 1 1 8.5 6.5a1.5 1.5 0 0 1 0 3Z"/></svg>',
  pc:      '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M4 4h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1h-6v2h3v2H7v-2h3v-2H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Z"/></svg>',
  trash:   '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M9 3h6l1 2h4v2H4V5h4l1-2ZM6 8h12l-1 12a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2L6 8Z"/></svg>',
  view:    '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 5c-5 0-9 4.5-10 7 1 2.5 5 7 10 7s9-4.5 10-7c-1-2.5-5-7-10-7Zm0 3a4 4 0 1 1 0 8 4 4 0 0 1 0-8Z"/></svg>',
  sort:    '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M3 5h18v2H3V5Zm0 6h12v2H3v-2Zm0 6h6v2H3v-2Z"/></svg>',
  paint:   '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 3a9 9 0 0 0 0 18c1.6 0 2-1.3 1.3-2.2-.7-1 0-2.3 1.2-2.3H17a4 4 0 0 0 4-4c0-5-4-7.5-9-7.5Zm-4 9a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3Zm2-4a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3Zm5 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3Z"/></svg>',
  display: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M3 4h18v12H3V4Zm6 14h6v2H9v-2Z"/></svg>',
  refresh: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 5V2L8 6l4 4V7a5 5 0 1 1-5 5H5a7 7 0 1 0 7-7z"/></svg>',
  focus:   '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm0-6 2 3h-4l2-3Zm0 20-2-3h4l-2 3ZM2 12l3-2v4l-3-2Zm20 0-3 2v-4l3 2Z"/></svg>',
};
const GLYPH = {
  explorer:  'M4 6a2 2 0 0 1 2-2h4l2 2h6a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6Z',
  edge:      'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm0 2a8 8 0 0 1 7.4 5H14c-.3-1.8-.9-3.4-1.6-4.7.5-.2 1.05-.3 1.6-.3Zm-1.6.3C9.6 5.6 9 7.2 8.7 9H4.6a8 8 0 0 1 5.8-4.7ZM4.1 11h4.6c-.1 1-.1 2 0 3H4.1a8 8 0 0 1 0-3Zm6.6 0h2.6c.1 1 .1 2 0 3h-2.6c-.1-1-.1-2 0-3Zm4.6 0h4.6a8 8 0 0 1 0 3h-4.6c.1-1 .1-2 0-3ZM4.6 16h4.1c.3 1.8.9 3.4 1.6 4.7A8 8 0 0 1 4.6 16Zm6.1 0h2.6c-.3 1.7-.9 3.1-1.3 3.9-.4-.8-1-2.2-1.3-3.9Zm4.7 0h4.1a8 8 0 0 1-5.8 4.7c.8-1.3 1.4-2.9 1.7-4.7Z',
  copilot:   'M12 2l1.8 5.2L19 9l-5.2 1.8L12 16l-1.8-5.2L5 9l5.2-1.8L12 2Zm6 11 .9 2.6 2.6.9-2.6.9-.9 2.6-.9-2.6-2.6-.9 2.6-.9.9-2.6Z',
  notepad:   'M5 3h9l5 5v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Zm9 1.5V8h3.5L14 4.5ZM7 11h10v1.6H7V11Zm0 3.4h10V16H7v-1.6Zm0 3.4h6.5v1.6H7v-1.6Z',
  photos:    'M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm1 11.5L9 12l3 3.5L15 11l4 5.5V7H5v9.5ZM8.5 9.5A1.5 1.5 0 1 1 8.5 6.5a1.5 1.5 0 0 1 0 3Z',
  calculator:'M6 2h12a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm0 2v4h12V4H6Zm1 7v2h2v-2H7Zm4 0v2h2v-2h-2Zm4 0v2h2v-2h-2ZM7 15v2h2v-2H7Zm4 0v2h2v-2h-2Zm4 0v5h2v-5h-2Z',
  store:     'M7 6V5a5 5 0 0 1 10 0v1h3l-1.2 13.2a2 2 0 0 1-2 1.8H7.2a2 2 0 0 1-2-1.8L4 6h3Zm2 0h6V5a3 3 0 0 0-6 0v1Z',
  settings:  'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm0 2a2 2 0 1 1 0 4 2 2 0 0 1 0-4Zm9 2 2 1.5-2 3.4-2.3-1a8 8 0 0 1-3 1.7L15.2 22H8.8l-.4-2.4a8 8 0 0 1-3-1.7l-2.3 1-2-3.4 2-1.5a9 9 0 0 1 0-3.6l-2-1.5 2-3.4 2.3 1a8 8 0 0 1 3-1.7L8.8 2h6.4l.4 2.4a8 8 0 0 1 3 1.7l2.3-1 2 3.4-2 1.5a9 9 0 0 1 0 3.6Z',
  recycle:   'M9 3h6l1 2h4v2H4V5h4l1-2ZM6 8h12l-1 12a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2L6 8Zm3 3v7h2v-7H9Zm4 0v7h2v-7h-2Z',
  thispc:    'M4 4h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1h-6v2h3v2H7v-2h3v-2H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Zm1 2v8h14V6H5Z',
};

const APPS = {
  explorer:  { name: "File Explorer",   glyph: "explorer",   grad: "linear-gradient(135deg,#ffd34d,#ff9f1c)",            w: 900, h: 560 },
  edge:      { name: "Edge",            glyph: "edge",       grad: "linear-gradient(135deg,#3ec1ff,#0a7bd4 60%,#004a96)", w: 980, h: 640 },
  copilot:   { name: "Copilot",         glyph: "copilot",    grad: "linear-gradient(135deg,#7a5cff,#ff5aa0)",            w: 440, h: 600 },
  notepad:   { name: "Notepad",         glyph: "notepad",    grad: "linear-gradient(135deg,#9aa6ff,#5566ff)",            w: 700, h: 520 },
  photos:    { name: "Photos",          glyph: "photos",     grad: "linear-gradient(135deg,#ff7ac3,#a05cff)",            w: 780, h: 560 },
  calculator:{ name: "Calculator",      glyph: "calculator", grad: "linear-gradient(135deg,#7cd6a0,#39b37a)",            w: 360, h: 560 },
  store:     { name: "Microsoft Store", glyph: "store",      grad: "linear-gradient(135deg,#33d6c0,#1c9fd4)",            w: 840, h: 600 },
  settings:  { name: "Settings",        glyph: "settings",   grad: "linear-gradient(135deg,#aeb6c6,#6b7488)",            w: 900, h: 600 },
  recycle:   { name: "Recycle Bin",     glyph: "recycle",    grad: "linear-gradient(135deg,#8fd0ff,#4f8fd0)",            w: 560, h: 420 },
};
const ALIAS = { thispc: "explorer" };
const PINNED = ["explorer", "edge", "copilot", "notepad", "photos", "calculator", "store", "settings"];

const ACCENTS = {
  blue:   ["#3a8dff", "#5e7bff"], purple: ["#9b5cff", "#6f5cff"],
  green:  ["#28c76f", "#1aa356"], orange: ["#ff8a3c", "#ff6a2c"],
  pink:   ["#ff5aa0", "#ff4d7e"], red:    ["#ff5a5a", "#e8392f"],
  teal:   ["#19c2c2", "#0f9bb0"], magenta:["#e052d6", "#b53cc8"],
};
const WALLPAPERS = ["spotlight", "aurora", "sunset", "bloom", "light", "graphite"];

const state = {
  built: false,
  windows: new Map(),
  zTop: 100,
  uidSeq: 1,
  theme: "dark",
  accent: "blue",
  wallpaper: "spotlight",
  focusMode: false,
  desktops: [{ id: 1, name: "Desktop 1" }],
  curDesktop: 1,
  deskSeq: 1,
  selectedIcon: null,
  qs: { wifi: true, bt: true, plane: false, saver: false, night: false, acc: false },
  fx: { transparency: true, grain: true, animations: true },
};

function appIcon(id, size = 38, radius = 11) {
  const key = ALIAS[id] || id;
  const a = APPS[key] || { grad: "linear-gradient(135deg,#888,#555)", glyph: "file" };
  const g = GLYPH[id] || GLYPH[key] || (a.glyph && GLYPH[a.glyph]) || GLYPH.notepad;
  const t = el("div", { class: "tile", style: { width: size + "px", height: size + "px", borderRadius: radius + "px", background: a.grad } });
  t.innerHTML = `<svg viewBox="0 0 24 24"><path fill="#fff" d="${g}"/></svg>`;
  return t;
}

function startBoot() {
  applyAccent(state.accent);
  applyWallpaper(state.wallpaper);
  document.documentElement.dataset.fxTransparency = state.fx.transparency ? "on" : "off";
  document.documentElement.dataset.fxGrain = state.fx.grain ? "on" : "off";
  document.documentElement.dataset.fxAnim = state.fx.animations ? "on" : "off";
  tickClock();
  const boot = $("#boot");
  const go = () => { boot.removeEventListener("click", go); showWelcome(); };
  boot.addEventListener("click", go);
  setTimeout(go, 1900);
}
function showWelcome() {
  $("#boot").hidden = true;
  $("#welcome").hidden = false;
  const chk = $("#agreeChk"), btn = $("#signInBtn");
  chk.addEventListener("change", () => { btn.disabled = !chk.checked; });
  btn.addEventListener("click", () => { if (!btn.disabled) enterDesktop(); });
  $("#welcomePower").addEventListener("click", () => doShutdown("Shutting down…"));
  const onKey = (e) => { if (e.key === "Enter" && chk.checked) { document.removeEventListener("keydown", onKey); enterDesktop(); } };
  document.addEventListener("keydown", onKey);
}
function enterDesktop() {
  $("#welcome").hidden = true;
  const d = $("#desktop");
  d.hidden = false;
  d.classList.add("entering");
  setTimeout(() => d.classList.remove("entering"), 800);
  if (!state.built) { buildAll(); state.built = true; }
  setTimeout(() => toast("Welcome back", `Signed in as ${USER.name}. This is a concept by ${USER.name}.`, "copilot"), 700);
}

function tickClock() {
  const now = new Date();
  const t12 = now.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  const dShort = now.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" });
  const dMini = now.toLocaleDateString([], { month: "short", day: "numeric" });
  if ($("#wkClock")) $("#wkClock").textContent = t12;
  if ($("#wkDate")) $("#wkDate").textContent = dShort;
  $$(".tb-clock .ti").forEach(e => e.textContent = t12);
  $$(".tb-clock .da").forEach(e => e.textContent = dMini);
  $$(".dw-clock .t").forEach(e => e.textContent = t12);
  $$(".dw-clock .d").forEach(e => e.textContent = dShort);
}
setInterval(tickClock, 1000);

function buildAll() {
  buildDeskWidgets();
  buildIcons();
  buildTaskbar();
  buildStart();
  buildQuick();
  buildWidgets();
  buildNotif();
  buildPower();
  wireGlobal();
}

function buildDeskWidgets() {
  const host = $("#deskWidgets");
  host.style.cssText = "position:absolute;inset:0;z-index:6;pointer-events:none";
  host.innerHTML = "";
  const vw = window.innerWidth;
  const baseX = Math.max(20, vw - 320);
  const widgets = [
    { y: 18,  cls: "dw dw-clock glass", html: `<div class="t">9:41</div><div class="d">Friday</div><div class="loc">${SVG.net}<span>San Francisco · Online</span></div>` },
    { y: 150, cls: "dw dw-weather glass", html: weatherHTML() },
    { y: 350, cls: "dw dw-cal glass", html: calHTML() },
  ];
  widgets.forEach(w => {
    const node = el("div", { class: w.cls, html: w.html, style: { position: "absolute", left: baseX + "px", top: w.y + "px", width: "300px", pointerEvents: "auto" } });
    makeFloat(node);
    host.appendChild(node);
  });
  tickClock();
}
function weatherHTML() {
  return `<div class="top"><div><div class="temp">21°</div><div class="meta">Mostly sunny · San Francisco</div></div><div class="ico">⛅</div></div>
  <div class="fc">
    <div><span>1PM</span><div style="font-size:18px">☀️</div><b>23°</b></div>
    <div><span>2PM</span><div style="font-size:18px">⛅</div><b>22°</b></div>
    <div><span>3PM</span><div style="font-size:18px">🌤️</div><b>22°</b></div>
    <div><span>4PM</span><div style="font-size:18px">☁️</div><b>20°</b></div>
    <div><span>5PM</span><div style="font-size:18px">🌧️</div><b>18°</b></div>
  </div>`;
}
function calHTML() {
  const now = new Date();
  const y = now.getFullYear(), m = now.getMonth(), today = now.getDate();
  const first = new Date(y, m, 1).getDay();
  const days = new Date(y, m + 1, 0).getDate();
  const dn = ["S", "M", "T", "W", "T", "F", "S"].map(d => `<div class="dn">${d}</div>`).join("");
  let cells = "";
  for (let i = 0; i < first; i++) cells += `<div class="day muted"></div>`;
  for (let d = 1; d <= days; d++) cells += `<div class="day ${d === today ? "today" : ""}">${d}</div>`;
  return `<div class="h"><b>${now.toLocaleDateString([], { month: "long" })}</b><span>${y}</span></div><div class="grid">${dn}${cells}</div>`;
}

function buildIcons() {
  const host = $("#icons");
  host.innerHTML = "";
  const DESK = [
    { id: "recycle", label: "Recycle Bin" }, { id: "thispc", label: "This PC" },
    { id: "edge", label: "Edge" }, { id: "copilot", label: "Copilot" },
    { id: "notepad", label: "Notepad" }, { id: "store", label: "Store" },
  ];
  DESK.forEach(d => {
    const ic = el("div", { class: "dicon", dataset: { id: d.id }, title: d.label },
      appIcon(d.id, 42, 11), el("span", { text: d.label }));
    ic.addEventListener("click", (e) => { e.stopPropagation(); selectIcon(ic); });
    ic.addEventListener("dblclick", () => { launchApp(d.id); deselectIcons(); });
    host.appendChild(ic);
  });
}
function selectIcon(ic) { deselectIcons(); ic.classList.add("sel"); state.selectedIcon = ic; }
function deselectIcons() { $$(".dicon.sel").forEach(i => i.classList.remove("sel")); state.selectedIcon = null; }

function buildTaskbar() {
  const tb = $("#taskbar");
  tb.innerHTML = "";

  const left = el("div", { class: "tb-left" });
  const widgetBtn = el("button", { class: "tb-btn tb-widgets", title: "Widgets" },
    el("span", { class: "em", text: "⛅" }), el("span", { class: "wx", text: "21°" }));
  widgetBtn.addEventListener("click", (e) => { e.stopPropagation(); toggleFlyout("widgets"); });
  left.append(widgetBtn);

  const center = el("div", { class: "tb-center" });
  const start = el("button", { class: "tb-btn tb-start", title: "Start" });
  start.innerHTML = `<span class="winlogo"><span></span><span></span><span></span><span></span></span>`;
  start.addEventListener("click", (e) => { e.stopPropagation(); toggleFlyout("start"); });
  const search = el("button", { class: "tb-btn tb-search", title: "Search (Win+S)" },
    el("span", { html: SVG.search, style: { width: "17px", height: "17px" } }), el("span", { class: "ph", text: "Search" }));
  search.addEventListener("click", (e) => { e.stopPropagation(); openCmdk(); });
  const taskviewBtn = el("button", { class: "tb-btn", title: "Task view", html: SVG.taskview });
  taskviewBtn.addEventListener("click", (e) => { e.stopPropagation(); openTaskView(); });
  center.append(start, search, taskviewBtn);
  PINNED.forEach(id => center.append(makeTaskApp(id)));

  const right = el("div", { class: "tb-right" });
  const tray = el("button", { class: "tray", title: "Quick settings" });
  tray.innerHTML = SVG.net + SVG.vol + SVG.bat;
  tray.addEventListener("click", (e) => { e.stopPropagation(); toggleFlyout("quick"); });
  const clock = el("button", { class: "tb-clock", title: "Notifications" },
    el("span", { class: "ti", text: "9:41" }), el("span", { class: "da", text: "May 29" }));
  clock.addEventListener("click", (e) => { e.stopPropagation(); toggleFlyout("notif"); });
  const showDesk = el("button", { class: "tb-showdesk", title: "Show desktop" });
  showDesk.addEventListener("click", (e) => { e.stopPropagation(); minimizeAll(); });
  right.append(tray, clock, showDesk);

  tb.append(left, center, right);
  updateTaskApps();
}
function makeTaskApp(id) {
  const b = el("button", { class: "tb-btn tb-app", dataset: { app: id }, title: APPS[id]?.name || id },
    appIcon(id, 26, 8), el("span", { class: "ind" }));
  b.addEventListener("click", (e) => { e.stopPropagation(); taskAppClick(id); });
  b.addEventListener("mouseenter", () => showTbPreview(id, b));
  b.addEventListener("mouseleave", hideTbPreview);
  return b;
}
function taskAppClick(id) {
  const w = findWin(id);
  if (!w) return launchApp(id);
  if (w.min) return unminimize(w.uid);
  if (isFocused(w)) return minimize(w.uid);
  focusWin(w.uid);
}
function updateTaskApps() {
  $$(".tb-app").forEach(b => {
    const id = b.dataset.app;
    const w = findWin(id);
    b.classList.toggle("running", !!w);
    b.classList.toggle("active", !!w && !w.min && isFocused(w));
  });
}

let tbPrevTimer = null;
function showTbPreview(id, btn) {
  const w = findWin(id);
  if (!w) return;
  clearTimeout(tbPrevTimer);
  const pv = $("#tbPreview");
  pv.innerHTML = "";
  const bar = el("div", { class: "pv-bar" }, appIcon(id, 16, 5), el("span", { class: "nm", text: APPS[id].name }),
    el("button", { class: "x", html: SVG.close, onclick: (e) => { e.stopPropagation(); closeWin(w.uid); hideTbPreview(); } }));
  const body = el("div", { class: "pv-body", text: w.min ? "Minimized" : "Live window" });
  pv.append(bar, body);
  pv.hidden = false;
  const r = btn.getBoundingClientRect();
  let x = clamp(r.left + r.width / 2 - 120, 8, window.innerWidth - 248);
  pv.style.left = x + "px";
  pv.onmouseenter = () => clearTimeout(tbPrevTimer);
  pv.onmouseleave = hideTbPreview;
}
function hideTbPreview() { tbPrevTimer = setTimeout(() => { $("#tbPreview").hidden = true; }, 120); }

function buildStart() {
  const s = $("#start");
  s.innerHTML = "";
  const searchWrap = el("div", { class: "start-search" }, el("span", { html: SVG.search }));
  const input = el("input", { type: "text", placeholder: "Search for apps, settings and documents" });
  searchWrap.appendChild(input);

  const scroll = el("div", { class: "start-scroll" });
  const pinnedSec = el("div");
  pinnedSec.append(
    el("div", { class: "start-sec-h" }, el("b", { text: "Pinned" }), el("button", { text: "All apps  ›", onclick: () => toast("All apps", "Concept: full app list isn't part of this demo.", "store") }))
  );
  const pinGrid = el("div", { class: "pin-grid" });
  PINNED.forEach(id => {
    const p = el("div", { class: "pin", title: APPS[id].name }, appIcon(id, 38, 10), el("span", { text: APPS[id].name }));
    p.addEventListener("click", () => { launchApp(id); closeFlyouts(); });
    pinGrid.append(p);
  });
  pinnedSec.append(pinGrid);

  const recoSec = el("div");
  recoSec.append(el("div", { class: "start-sec-h" }, el("b", { text: "Recommended" }), el("button", { text: "More  ›", onclick: () => toast("Recommended", "Concept: recents are simulated.", "copilot") })));
  const recoGrid = el("div", { class: "reco-grid" });
  [
    { id: "notepad", t: "Welcome note.txt", s: "Recently edited" },
    { id: "photos", t: "Spotlight.jpg", s: "Yesterday" },
    { id: "edge", t: "about:concept", s: "Browser page" },
    { id: "settings", t: "Personalization", s: "Pinned" },
  ].forEach(r => {
    const node = el("div", { class: "reco" }, appIcon(r.id, 30, 8), el("div", { class: "meta" }, el("b", { text: r.t }), el("span", { text: r.s })));
    node.addEventListener("click", () => { launchApp(r.id); closeFlyouts(); });
    recoGrid.append(node);
  });
  recoSec.append(recoGrid);

  const results = el("div", { class: "start-results", style: { display: "none" } });

  input.addEventListener("input", () => {
    const q = input.value.trim().toLowerCase();
    if (!q) { results.style.display = "none"; pinnedSec.style.display = ""; recoSec.style.display = ""; return; }
    pinnedSec.style.display = "none"; recoSec.style.display = "none"; results.style.display = "";
    results.innerHTML = "";
    const hits = Object.keys(APPS).filter(id => APPS[id].name.toLowerCase().includes(q));
    if (!hits.length) { results.append(el("div", { class: "sr-empty", text: `No results for "${input.value}"` })); return; }
    hits.forEach(id => {
      const item = el("div", { class: "sr-item" }, appIcon(id, 30, 8), el("div", {}, el("b", { text: APPS[id].name, style: { fontSize: "13.5px" } }), el("div", { text: "App", style: { fontSize: "11px", color: "var(--txt-dim)" } })));
      item.addEventListener("click", () => { launchApp(id); closeFlyouts(); });
      results.append(item);
    });
  });

  scroll.append(pinnedSec, recoSec, results);

  const foot = el("div", { class: "start-foot" });
  const user = el("div", { class: "start-user" }, el("div", { class: "ava", text: USER.initials }), el("b", { text: USER.name }));
  const powerBtn = el("button", { class: "start-power", title: "Power", html: SVG.powerIco });
  powerBtn.addEventListener("click", (e) => { e.stopPropagation(); closeFlyouts(); toggleFlyout("power"); });
  foot.append(user, powerBtn);

  s.append(searchWrap, scroll, foot);
}

function buildQuick() {
  const q = $("#quick");
  q.innerHTML = "";
  const tiles = el("div", { class: "qs-tiles" });
  const defs = [
    { k: "wifi", ico: SVG.wifi, label: "Wi-Fi" },
    { k: "bt", ico: SVG.bt, label: "Bluetooth" },
    { k: "plane", ico: SVG.plane, label: "Airplane" },
    { k: "saver", ico: SVG.saver, label: "Saver" },
    { k: "night", ico: SVG.moon, label: "Night light" },
    { k: "acc", ico: SVG.acc, label: "Accessibility" },
  ];
  defs.forEach(d => {
    const t = el("button", { class: "qs-tile" + (state.qs[d.k] ? " on" : ""), dataset: { k: d.k } },
      el("span", { html: d.ico }), el("span", { text: d.label }));
    t.addEventListener("click", () => {
      state.qs[d.k] = !state.qs[d.k];
      t.classList.toggle("on", state.qs[d.k]);
      if (d.k === "night") applyNight();
      toast(d.label, state.qs[d.k] ? "Turned on" : "Turned off", "settings");
    });
    tiles.append(t);
  });

  const bright = el("div", { class: "qs-slider" }, el("span", { html: SVG.view }),
    el("input", { class: "range", type: "range", min: "20", max: "100", value: "85" }));
  bright.querySelector("input").addEventListener("input", (e) => { $("#wallpaper").style.filter = `brightness(${0.5 + e.target.value / 130})`; });
  const vol = el("div", { class: "qs-slider" }, el("span", { html: SVG.vol }),
    el("input", { class: "range", type: "range", min: "0", max: "100", value: "60" }));

  const foot = el("div", { class: "qs-foot" });
  foot.append(el("div", { class: "bat" }, el("span", { html: SVG.bat }), el("span", { text: "86%" })),
    el("button", { title: "All settings", html: SVG.gear, onclick: () => { launchApp("settings"); closeFlyouts(); } }));

  q.append(tiles, bright, vol, foot);
}
function applyNight() {
  $("#wallpaper").style.filter = state.qs.night ? "sepia(.4) saturate(1.2) brightness(.95)" : "";
}

function buildWidgets() {
  const w = $("#widgets");
  w.innerHTML = "";
  w.append(el("div", { class: "wg-card dw-weather", html: weatherHTML() }));
  const calCard = el("div", { class: "wg-card dw-cal", html: calHTML() });
  w.append(calCard);

  const todo = el("div", { class: "wg-card" });
  todo.append(el("div", { class: "dw-head" }, el("b", { text: "TO DO" }), el("span", { text: "3 tasks", style: { fontSize: "11px", color: "var(--txt-faint)" } })));
  [
    { t: "Polish the Windows 12 concept", done: true },
    { t: "Add license + disclaimer page", done: true },
    { t: "Ship it to Indraneel", done: false },
  ].forEach(item => {
    const row = el("div", { class: "todo-row" + (item.done ? " done" : "") }, el("div", { class: "chk" }), el("span", { text: item.t }));
    row.addEventListener("click", () => row.classList.toggle("done"));
    todo.append(row);
  });
  w.append(todo);

  const news = el("div", { class: "wg-card" });
  news.append(el("div", { class: "dw-head" }, el("b", { text: "TOP STORIES" })));
  [
    { t: "Concept OS reimagines the desktop", s: "Design · 2h", g: "linear-gradient(135deg,#3a8dff,#5e7bff)" },
    { t: "Fluent design goes fully glassy", s: "Tech · 5h", g: "linear-gradient(135deg,#ff7ac3,#a05cff)" },
    { t: "Productivity tips for split layouts", s: "How-to · 1d", g: "linear-gradient(135deg,#28c76f,#1aa356)" },
  ].forEach(n => {
    news.append(el("div", { class: "wg-news", style: { marginTop: "12px" } },
      el("div", { class: "thumb", style: { background: n.g } }),
      el("div", {}, el("b", { text: n.t }), el("span", { text: n.s }))));
  });
  w.append(news);
}

function buildNotif() {
  const n = $("#notif");
  n.innerHTML = "";
  const head = el("div", { class: "notif-h" }, el("b", { text: "Notifications" }),
    el("button", { text: "Clear all", onclick: () => { $$("#notif .ncard").forEach(c => c.remove()); toast("Notifications", "All notifications cleared.", "settings"); } }));
  n.append(head);
  [
    { id: "copilot", t: "Copilot", p: "Ask me to summarize your day or open an app.", s: "now" },
    { id: "store", t: "Microsoft Store", p: "3 updates are ready to install.", s: "12m" },
    { id: "edge", t: "Edge", p: "Your concept page about:concept is pinned.", s: "1h" },
  ].forEach(c => {
    n.append(el("div", { class: "ncard" }, appIcon(c.id, 30, 8),
      el("div", {}, el("b", { text: c.t }), el("p", { text: c.p }), el("small", { text: c.s }))));
  });
  n.append(el("div", { class: "mini-cal dw-cal", html: calHTML() }));
}

function buildPower() {
  const p = $("#power");
  p.innerHTML = "";
  const mk = (ico, label, fn) => { const b = el("button", { html: ico + `<span>${label}</span>` }); b.addEventListener("click", (e) => { e.stopPropagation(); closeFlyouts(); fn(); }); return b; };
  p.append(
    mk(SVG.sleep, "Sleep", () => { toast("Sleep", "Concept: returning to sign-in.", "settings"); setTimeout(lockToWelcome, 400); }),
    mk(SVG.restart, "Restart", () => doShutdown("Restarting…", true)),
    mk(SVG.powerIco, "Shut down", () => doShutdown("Shutting down…", false)),
  );
}

const FLYOUTS = ["start", "quick", "widgets", "notif", "power"];
function toggleFlyout(id) {
  const node = $("#" + id);
  const willOpen = node.hidden;
  closeFlyouts();
  if (willOpen) {
    node.hidden = false;
    if (id === "start") setTimeout(() => { const i = $("#start .start-search input"); if (i) i.focus(); }, 60);
  }
}
function closeFlyouts() { FLYOUTS.forEach(f => { const n = $("#" + f); if (n) n.hidden = true; }); }

function findWin(appId) {
  for (const w of state.windows.values()) if (w.appId === appId) return w;
  return null;
}
function isFocused(w) { return w.node.style.zIndex == state.zTop; }

function launchApp(rawId) {
  const appId = ALIAS[rawId] || rawId;
  const existing = findWin(appId);
  if (existing) {
    if (existing.min) unminimize(existing.uid);
    else focusWin(existing.uid);
    return existing;
  }
  const meta = APPS[appId];
  if (!meta) { toast("Unavailable", `"${rawId}" isn't part of this concept.`, "settings"); return; }

  const uid = "w" + (state.uidSeq++);
  const layer = $("#winLayer");

  const win = el("div", { class: "window opening", dataset: { uid, app: appId } });
  const idx = state.windows.size;
  const w = clamp(meta.w, 320, window.innerWidth - 40);
  const h = clamp(meta.h, 240, window.innerHeight - 100);
  let left = Math.max(20, (window.innerWidth - w) / 2 + (idx % 5) * 28 - 56);
  let top = Math.max(20, (window.innerHeight - h - 56) / 2 + (idx % 5) * 26 - 52);
  Object.assign(win.style, { width: w + "px", height: h + "px", left: left + "px", top: top + "px", zIndex: ++state.zTop });

  const title = el("div", { class: "titlebar" });
  title.append(appIcon(appId, 18, 5), el("span", { class: "tt-name", text: meta.name }));
  const ctrls = el("div", { class: "win-ctrls" });
  const minB = el("button", { class: "wc", title: "Minimize", html: SVG.min });
  const maxB = el("button", { class: "wc max-btn", title: "Maximize", html: SVG.max });
  const closeB = el("button", { class: "wc close", title: "Close", html: SVG.close });

  const cue = makeSnapCue(uid);
  maxB.append(cue);
  minB.addEventListener("click", (e) => { e.stopPropagation(); minimize(uid); });
  maxB.addEventListener("click", (e) => { e.stopPropagation(); toggleMax(uid); });
  closeB.addEventListener("click", (e) => { e.stopPropagation(); closeWin(uid); });
  ctrls.append(minB, maxB, closeB);
  title.append(ctrls);
  title.addEventListener("dblclick", (e) => { if (!e.target.closest(".win-ctrls")) toggleMax(uid); });

  const body = el("div", { class: "win-body" });

  const rh = el("div", { class: "resize-h" });
  const re = el("div", { class: "resize-e" });
  const rs = el("div", { class: "resize-s" });

  win.append(title, body, rh, re, rs);
  win.addEventListener("mousedown", () => focusWin(uid), true);
  layer.append(win);

  const obj = { uid, appId, node: win, body, min: false, maxed: false, snapped: false, prev: null, state: {} };
  state.windows.set(uid, obj);

  (RENDER[appId] || (() => body.append(el("div", { style: { padding: "30px" }, text: "Concept app." }))))(body, obj);
  if (INIT[appId]) INIT[appId](body, obj);

  makeDraggable(win, title, obj);
  makeResizable(win, rh, "both", obj);
  makeResizable(win, re, "e", obj);
  makeResizable(win, rs, "s", obj);

  setTimeout(() => win.classList.remove("opening"), 280);
  focusWin(uid);
  updateTaskApps();
  return obj;
}

function makeSnapCue(uid) {
  const cue = el("div", { class: "snap-cue" });
  const grp1 = el("div", { class: "grp" });
  const leftZ = el("div", { class: "zone half", title: "Snap left" });
  const rightZ = el("div", { class: "zone half", title: "Snap right" });
  grp1.append(leftZ, rightZ);
  const grp2 = el("div", { class: "grp" });
  const maxZ = el("div", { class: "zone wide", title: "Maximize" });
  grp2.append(maxZ);
  const grp3 = el("div", { class: "grp" });
  const q1 = el("div", { class: "zone", style: { width: "20px", height: "11px" }, title: "Top-left" });
  const q2 = el("div", { class: "zone", style: { width: "20px", height: "11px" }, title: "Top-right" });
  grp3.append(q1, q2);
  cue.append(grp1, grp2, grp3);
  leftZ.addEventListener("click", (e) => { e.stopPropagation(); snapWin(uid, "left"); });
  rightZ.addEventListener("click", (e) => { e.stopPropagation(); snapWin(uid, "right"); });
  maxZ.addEventListener("click", (e) => { e.stopPropagation(); toggleMax(uid, true); });
  q1.addEventListener("click", (e) => { e.stopPropagation(); snapWin(uid, "tl"); });
  q2.addEventListener("click", (e) => { e.stopPropagation(); snapWin(uid, "tr"); });
  return cue;
}

function focusWin(uid) {
  const w = state.windows.get(uid);
  if (!w) return;
  if (w.node.style.zIndex != state.zTop) w.node.style.zIndex = ++state.zTop;
  state.windows.forEach(o => o.node.classList.toggle("focused", o.uid === uid));
  updateTaskApps();
}
function closeWin(uid) {
  const w = state.windows.get(uid);
  if (!w) return;
  w.node.classList.add("closing");
  setTimeout(() => { w.node.remove(); state.windows.delete(uid); updateTaskApps(); }, 180);
}
function minimize(uid) {
  const w = state.windows.get(uid);
  if (!w || w.min) return;
  w.min = true;
  w.node.classList.add("minimizing");
  setTimeout(() => { w.node.style.display = "none"; w.node.classList.remove("minimizing"); }, 200);
  updateTaskApps();
}
function unminimize(uid) {
  const w = state.windows.get(uid);
  if (!w) return;
  w.min = false;
  w.node.style.display = "";
  w.node.classList.add("opening");
  setTimeout(() => w.node.classList.remove("opening"), 260);
  focusWin(uid);
  updateTaskApps();
}
function minimizeAll() { state.windows.forEach(w => { if (!w.min) minimize(w.uid); }); }

function toggleMax(uid, force) {
  const w = state.windows.get(uid);
  if (!w) return;
  const goMax = force === true ? true : !w.maxed;
  if (goMax) {
    if (!w.maxed && !w.snapped) w.prev = { left: w.node.style.left, top: w.node.style.top, width: w.node.style.width, height: w.node.style.height };
    w.maxed = true; w.snapped = false;
    w.node.classList.add("maxed"); w.node.classList.remove("snapped");
    Object.assign(w.node.style, { left: "0px", top: "0px", width: "100vw", height: `calc(100vh - var(--tb-h))` });
    w.node.querySelector(".max-btn").innerHTML = SVG.restore;
    w.node.querySelector(".max-btn").append(makeSnapCue(uid));
  } else {
    restoreWin(w);
  }
  focusWin(uid);
}
function restoreWin(w) {
  w.maxed = false; w.snapped = false;
  w.node.classList.remove("maxed", "snapped");
  if (w.prev) Object.assign(w.node.style, w.prev);
  const mb = w.node.querySelector(".max-btn");
  mb.innerHTML = SVG.max; mb.append(makeSnapCue(w.uid));
}
function snapWin(uid, where) {
  const w = state.windows.get(uid);
  if (!w) return;
  if (!w.maxed && !w.snapped) w.prev = { left: w.node.style.left, top: w.node.style.top, width: w.node.style.width, height: w.node.style.height };
  w.maxed = false; w.snapped = true;
  w.node.classList.remove("maxed"); w.node.classList.add("snapped");
  const W = window.innerWidth, H = window.innerHeight - 56, g = 8;
  const rects = {
    left:  { left: g, top: g, width: W / 2 - g * 1.5, height: H - g * 2 },
    right: { left: W / 2 + g / 2, top: g, width: W / 2 - g * 1.5, height: H - g * 2 },
    tl:    { left: g, top: g, width: W / 2 - g * 1.5, height: H / 2 - g * 1.5 },
    tr:    { left: W / 2 + g / 2, top: g, width: W / 2 - g * 1.5, height: H / 2 - g * 1.5 },
    bl:    { left: g, top: H / 2 + g / 2, width: W / 2 - g * 1.5, height: H / 2 - g * 1.5 },
    br:    { left: W / 2 + g / 2, top: H / 2 + g / 2, width: W / 2 - g * 1.5, height: H / 2 - g * 1.5 },
  };
  const r = rects[where];
  Object.assign(w.node.style, { left: r.left + "px", top: r.top + "px", width: r.width + "px", height: r.height + "px" });
  const mb = w.node.querySelector(".max-btn"); mb.innerHTML = SVG.max; mb.append(makeSnapCue(uid));
  focusWin(uid);
  maybeSnapAssist(uid, where);
}
function maybeSnapAssist(uid, where) {

  const opp = { left: "right", right: "left", tl: "tr", tr: "tl", bl: "br", br: "bl" }[where];
  if (!opp) return;
  const others = [...state.windows.values()].filter(o => o.uid !== uid && !o.min);
  if (!others.length) return;
  const assist = $("#snapAssist");
  assist.innerHTML = "";
  const panel = el("div", { class: "sa-panel" });
  others.forEach(o => {
    const card = el("div", { class: "sa-card" });
    card.append(el("div", { class: "bar" }, appIcon(o.appId, 14, 4), el("span", { text: APPS[o.appId].name })),
      el("div", { class: "body", text: "Snap here" }));
    card.addEventListener("click", () => { snapWin(o.uid, opp); assist.hidden = true; });
    panel.append(card);
  });
  assist.append(panel);
  assist.hidden = false;
  assist.onclick = (e) => { if (e.target === assist) assist.hidden = true; };
  setTimeout(() => { assist.hidden = true; }, 6000);
}

function makeDraggable(win, handle, obj) {
  let sx, sy, ox, oy, dragging = false;
  handle.addEventListener("pointerdown", (e) => {
    if (e.target.closest(".win-ctrls")) return;
    if (obj.maxed) {  }
    dragging = true;
    handle.setPointerCapture(e.pointerId);
    sx = e.clientX; sy = e.clientY;
    const r = win.getBoundingClientRect();
    ox = r.left; oy = r.top;
    win.style.transition = "none";
  });
  handle.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const dx = e.clientX - sx, dy = e.clientY - sy;
    if ((obj.maxed || obj.snapped) && (Math.abs(dx) > 6 || Math.abs(dy) > 6)) {

      restoreWin(obj);
      const newW = win.offsetWidth;
      ox = clamp(e.clientX - newW / 2, 0, window.innerWidth - newW);
      oy = clamp(e.clientY - 21, 0, window.innerHeight - 80);
      win.style.left = ox + "px";
      win.style.top = oy + "px";
      sx = e.clientX; sy = e.clientY;
      return;
    }
    let nl = clamp(ox + dx, -win.offsetWidth + 80, window.innerWidth - 80);
    let nt = clamp(oy + dy, 0, window.innerHeight - 56 - 30);
    win.style.left = nl + "px"; win.style.top = nt + "px";
    showSnapHint(e.clientX, e.clientY);
  });
  handle.addEventListener("pointerup", (e) => {
    if (!dragging) return;
    dragging = false;
    win.style.transition = "";
    const zone = snapZoneFor(e.clientX, e.clientY);
    hideSnapHint();
    if (zone) snapWin(obj.uid, zone);
  });
}
function snapZoneFor(x, y) {
  const W = window.innerWidth, H = window.innerHeight, edge = 12;
  if (y <= edge) return "max";
  if (x <= edge) return y < H / 2 ? "tl" : (y > H - 80 ? "bl" : "left");
  if (x >= W - edge) return y < H / 2 ? "tr" : (y > H - 80 ? "br" : "right");
  return null;
}
let snapHintNode = null;
function showSnapHint(x, y) {
  const zone = snapZoneFor(x, y);
  const ov = $("#snapOverlay");
  if (!zone) { hideSnapHint(); return; }
  if (zone === "max") { hideSnapHint(); return; }
  ov.hidden = false;
  if (!snapHintNode) { snapHintNode = el("div", { class: "snap-zone-hint" }); ov.append(snapHintNode); }
  const W = window.innerWidth, H = window.innerHeight - 56, g = 8;
  const rects = {
    left: [g, g, W / 2 - g * 1.5, H - g * 2], right: [W / 2 + g / 2, g, W / 2 - g * 1.5, H - g * 2],
    tl: [g, g, W / 2 - g * 1.5, H / 2 - g * 1.5], tr: [W / 2 + g / 2, g, W / 2 - g * 1.5, H / 2 - g * 1.5],
    bl: [g, H / 2 + g / 2, W / 2 - g * 1.5, H / 2 - g * 1.5], br: [W / 2 + g / 2, H / 2 + g / 2, W / 2 - g * 1.5, H / 2 - g * 1.5],
  };
  const [l, t, w, h] = rects[zone];
  Object.assign(snapHintNode.style, { left: l + "px", top: t + "px", width: w + "px", height: h + "px" });
}
function hideSnapHint() { const ov = $("#snapOverlay"); if (snapHintNode) { snapHintNode.remove(); snapHintNode = null; } ov.hidden = true; }

function makeResizable(win, handle, dir, obj) {
  let sx, sy, sw, sh, sl, st, active = false;
  handle.addEventListener("pointerdown", (e) => {
    e.stopPropagation(); active = true;
    handle.setPointerCapture(e.pointerId);
    const r = win.getBoundingClientRect();
    sx = e.clientX; sy = e.clientY; sw = r.width; sh = r.height; sl = r.left; st = r.top;
    win.style.transition = "none";
    if (obj.maxed || obj.snapped) { obj.maxed = false; obj.snapped = false; win.classList.remove("maxed", "snapped"); }
  });
  handle.addEventListener("pointermove", (e) => {
    if (!active) return;
    const dx = e.clientX - sx, dy = e.clientY - sy;
    if (dir === "both" || dir === "e") win.style.width = clamp(sw + dx, 340, window.innerWidth - sl - 8) + "px";
    if (dir === "both" || dir === "s") win.style.height = clamp(sh + dy, 230, window.innerHeight - st - 8) + "px";
  });
  handle.addEventListener("pointerup", () => { active = false; win.style.transition = ""; });
}

function makeFloat(node) {
  let sx, sy, ox, oy, dragging = false;
  node.addEventListener("pointerdown", (e) => {
    if (e.target.closest(".todo-row, button, input, a")) return;
    dragging = true;
    node.setPointerCapture(e.pointerId);
    node.style.transition = "none";
    sx = e.clientX; sy = e.clientY;
    ox = parseInt(node.style.left); oy = parseInt(node.style.top);
    node.style.zIndex = 7;
  });
  node.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const nl = clamp(ox + e.clientX - sx, 4, window.innerWidth - node.offsetWidth - 4);
    const nt = clamp(oy + e.clientY - sy, 4, window.innerHeight - 56 - node.offsetHeight - 4);
    node.style.left = nl + "px"; node.style.top = nt + "px";
  });
  node.addEventListener("pointerup", () => { dragging = false; node.style.transition = ""; node.style.zIndex = 6; });
}

function openTaskView() {
  const tv = $("#taskview");
  tv.innerHTML = "";
  closeFlyouts();
  const grid = el("div", { class: "tv-grid" });
  const open = [...state.windows.values()];
  if (!open.length) {
    grid.append(el("div", { class: "tv-empty", text: "No open windows. Open an app from the taskbar or Start menu." }));
  } else {
    open.forEach(w => {
      const card = el("div", { class: "tv-card" });
      const close = el("button", { class: "closeX", html: SVG.close, onclick: (e) => { e.stopPropagation(); closeWin(w.uid); card.remove(); if (!state.windows.size) openTaskView(); } });
      card.append(
        el("div", { class: "bar" }, appIcon(w.appId, 18, 5), el("span", { text: APPS[w.appId].name })),
        el("div", { class: "prev", text: w.min ? "Minimized" : "Live preview" }), close);
      card.addEventListener("click", () => { tv.hidden = true; if (w.min) unminimize(w.uid); else focusWin(w.uid); });
      grid.append(card);
    });
  }

  const desks = el("div", { class: "tv-desktops" });
  state.desktops.forEach(d => {
    const dd = el("div", { class: "tv-desk" + (d.id === state.curDesktop ? " active" : "") }, el("span", { text: d.name }));
    dd.addEventListener("click", () => { state.curDesktop = d.id; toast("Desktop", `Switched to ${d.name}.`, "settings"); openTaskView(); });
    desks.append(dd);
  });
  const add = el("div", { class: "tv-desk" }, el("span", { class: "add", text: "+" }));
  add.addEventListener("click", () => {
    const id = ++state.deskSeq + 1;
    state.desktops.push({ id, name: "Desktop " + (state.desktops.length + 1) });
    toast("Desktop", "New desktop created.", "settings");
    openTaskView();
  });
  desks.append(add);

  tv.append(grid, desks, el("div", { class: "tv-hint", text: "Concept Task View · click a window to focus, or create a new virtual desktop" }));
  tv.hidden = false;
  tv.onclick = (e) => { if (e.target === tv) tv.hidden = true; };
}

function cmdkItems() {
  const items = [];
  Object.keys(APPS).forEach(id => items.push({ kind: "app", id, title: APPS[id].name, sub: "Application", run: () => launchApp(id) }));
  const cmds = [
    { title: "Toggle theme", sub: "Switch dark / light", ico: SVG.paint, run: () => applyTheme(state.theme === "dark" ? "light" : "dark") },
    { title: "Open Personalization", sub: "Themes, accent, wallpaper", ico: SVG.gear, run: () => { launchApp("settings"); const w = findWin("settings"); if (w) setTimeout(() => w.state.setActive && w.state.setActive("personalization"), 60); } },
    { title: "Focus session", sub: "Toggle focus mode", ico: SVG.focus, run: () => toggleFocus() },
    { title: "New virtual desktop", sub: "Task view", ico: SVG.taskview, run: () => { const id = ++state.deskSeq + 1; state.desktops.push({ id, name: "Desktop " + (state.desktops.length + 1) }); toast("Desktop", "New desktop created.", "settings"); } },
    { title: "Change wallpaper", sub: "Cycle background", ico: SVG.view, run: () => cycleWallpaper() },
    { title: "Sign out", sub: "Return to welcome", ico: SVG.powerIco, run: () => lockToWelcome() },
    { title: "Shut down", sub: "Power off (concept)", ico: SVG.powerIco, run: () => doShutdown("Shutting down…") },
  ];
  cmds.forEach(c => items.push({ kind: "command", ...c }));
  return items;
}
let cmdkSel = 0, cmdkFiltered = [];
function openCmdk() {
  closeFlyouts();
  const c = $("#cmdk"), input = $("#cmdkInput");
  c.hidden = false;
  input.value = "";
  renderCmdk("");
  setTimeout(() => input.focus(), 40);
  input.oninput = () => renderCmdk(input.value);
  input.onkeydown = (e) => {
    if (e.key === "ArrowDown") { e.preventDefault(); cmdkSel = Math.min(cmdkSel + 1, cmdkFiltered.length - 1); paintCmdkSel(); }
    else if (e.key === "ArrowUp") { e.preventDefault(); cmdkSel = Math.max(cmdkSel - 1, 0); paintCmdkSel(); }
    else if (e.key === "Enter") { e.preventDefault(); const it = cmdkFiltered[cmdkSel]; if (it) { closeCmdk(); it.run(); } }
    else if (e.key === "Escape") { closeCmdk(); }
  };
}
function closeCmdk() { $("#cmdk").hidden = true; }
function renderCmdk(q) {
  const res = $("#cmdkResults");
  const all = cmdkItems();
  const query = q.trim().toLowerCase();
  cmdkFiltered = !query ? all.slice(0, 9) : all.filter(i => i.title.toLowerCase().includes(query) || (i.sub || "").toLowerCase().includes(query));
  cmdkSel = 0;
  res.innerHTML = "";
  if (!cmdkFiltered.length) { res.append(el("div", { class: "cmdk-empty", text: `No matches for "${q}". Try an app name or "wallpaper".` })); return; }
  cmdkFiltered.forEach((it, i) => {
    const row = el("div", { class: "cmdk-row" + (i === 0 ? " sel" : ""), dataset: { i } });
    const icon = it.kind === "app" ? appIcon(it.id, 28, 8) : el("div", { class: "ic", html: it.ico || SVG.gear });
    row.append(icon, el("div", {}, el("b", { text: it.title }), el("span", { text: it.sub || "" })), el("span", { class: "kind", text: it.kind }));
    row.addEventListener("click", () => { closeCmdk(); it.run(); });
    row.addEventListener("mousemove", () => { cmdkSel = i; paintCmdkSel(); });
    res.append(row);
  });
}
function paintCmdkSel() {
  $$("#cmdkResults .cmdk-row").forEach((r, i) => r.classList.toggle("sel", i === cmdkSel));
  const sel = $$("#cmdkResults .cmdk-row")[cmdkSel];
  if (sel) sel.scrollIntoView({ block: "nearest" });
}

function toggleFocus() {
  state.focusMode = !state.focusMode;
  toast("Focus session", state.focusMode ? "Focus mode on · notifications muted." : "Focus mode off.", "copilot");
}

function openCtx(x, y) {
  const ctx = $("#ctx");
  ctx.innerHTML = "";
  const item = (ico, label, fn, rk) => {
    const b = el("button", { html: ico + `<span>${label}</span>` + (rk ? `<span class="rk">${rk}</span>` : "") });
    b.addEventListener("click", () => { ctx.hidden = true; fn(); });
    return b;
  };
  ctx.append(
    item(SVG.view, "View", () => toast("View", "Concept: icon layout options.", "settings")),
    item(SVG.sort, "Sort by", () => toast("Sort", "Concept: sort options.", "settings")),
    item(SVG.refresh, "Refresh", () => { document.body.style.opacity = ".9"; setTimeout(() => document.body.style.opacity = "1", 120); }, "F5"),
    el("div", { class: "sep" }),
    item(SVG.taskview, "Task view", () => openTaskView()),
    item(SVG.focus, "Focus session", () => toggleFocus()),
    item(SVG.view, "Next wallpaper", () => cycleWallpaper()),
    el("div", { class: "sep" }),
    item(SVG.display, "Display settings", () => { launchApp("settings"); }),
    item(SVG.paint, "Personalize", () => { launchApp("settings"); const w = findWin("settings"); if (w) setTimeout(() => w.state.setActive && w.state.setActive("personalization"), 60); }),
  );
  ctx.hidden = false;
  const cw = 240, ch = ctx.offsetHeight || 360;
  ctx.style.left = clamp(x, 4, window.innerWidth - cw) + "px";
  ctx.style.top = clamp(y, 4, window.innerHeight - ch - 60) + "px";
}

function applyTheme(t) {
  state.theme = t;
  document.documentElement.dataset.theme = t;
  refreshSettingsUI();
  toast("Personalization", `${t === "dark" ? "Dark" : "Light"} theme applied.`, "settings");
}
function applyAccent(name) {
  const [a, a2] = ACCENTS[name] || ACCENTS.blue;
  state.accent = name;
  const r = document.documentElement.style;
  r.setProperty("--accent", a);
  r.setProperty("--accent2", a2);

  const ink = ["orange"].includes(name) ? "#241200" : "#fff";
  r.setProperty("--accent-ink", ink);
  refreshSettingsUI();
}
function applyWallpaper(wp) {
  state.wallpaper = wp;
  $("#wallpaper").dataset.wp = wp;
  if (wp === "light" && state.theme === "dark") {  }
  refreshSettingsUI();
}
function cycleWallpaper() {
  const i = WALLPAPERS.indexOf(state.wallpaper);
  const next = WALLPAPERS[(i + 1) % WALLPAPERS.length];
  applyWallpaper(next);
  toast("Background", `Wallpaper: ${next}.`, "photos");
}
function refreshSettingsUI() {
  const w = findWin("settings");
  if (w && w.state.refresh) w.state.refresh();
}

function toast(title, msg, iconId = "copilot") {
  if (state.focusMode && iconId !== "power") return;
  const host = $("#toasts");
  const t = el("div", { class: "toast" }, appIcon(iconId, 34, 9),
    el("div", {}, el("b", { text: title }), msg ? el("p", { text: msg }) : null));
  host.append(t);
  setTimeout(() => { t.classList.add("out"); setTimeout(() => t.remove(), 300); }, 4200);
  t.addEventListener("click", () => { t.classList.add("out"); setTimeout(() => t.remove(), 300); });
}

function doShutdown(msg, restart = false) {
  closeFlyouts();
  const s = $("#shutdown");
  $("#shutdownMsg").textContent = msg;
  s.hidden = false;
  setTimeout(() => {
    s.hidden = true;
    state.windows.forEach(w => w.node.remove());
    state.windows.clear();
    lockToWelcome();
    if (restart) setTimeout(() => location.reload(), 100);
  }, 1800);
}
function lockToWelcome() {
  $("#desktop").hidden = true;
  $("#welcome").hidden = false;
  const chk = $("#agreeChk");
  if (chk) { chk.checked = true; $("#signInBtn").disabled = false; }
  tickClock();
}

function wireGlobal() {
  const desktop = $("#desktop");
  desktop.addEventListener("click", (e) => {
    if (e.target.closest(".flyout, .taskbar, .window, .ctx, .dicon, .tb-preview, .desk-widgets")) return;
    closeFlyouts();
    deselectIcons();
    $("#ctx").hidden = true;
  });
  desktop.addEventListener("contextmenu", (e) => {
    if (e.target.closest(".window, .flyout, .taskbar, .dicon")) return;
    e.preventDefault();
    closeFlyouts();
    openCtx(e.clientX, e.clientY);
  });
  document.addEventListener("keydown", (e) => {
    if ($("#desktop").hidden) return;

    if ((e.key === "k" && (e.ctrlKey || e.metaKey)) || (e.key.toLowerCase() === "s" && e.metaKey)) { e.preventDefault(); openCmdk(); return; }
    if (e.key === "Escape") {
      if (!$("#cmdk").hidden) { closeCmdk(); return; }
      if (!$("#taskview").hidden) { $("#taskview").hidden = true; return; }
      if (!$("#snapAssist").hidden) { $("#snapAssist").hidden = true; return; }
      if (!$("#ctx").hidden) { $("#ctx").hidden = true; return; }
      closeFlyouts();
    }

    if (e.key === "Meta" && !e.repeat) { e.preventDefault(); toggleFlyout("start"); }

    if (e.key === "Tab" && e.altKey) { e.preventDefault(); openTaskView(); }
  });
  window.addEventListener("resize", () => {
    state.windows.forEach(w => {
      if (w.maxed) { Object.assign(w.node.style, { width: "100vw", height: "calc(100vh - var(--tb-h))" }); return; }
      const r = w.node.getBoundingClientRect();
      if (r.left > window.innerWidth - 80) w.node.style.left = (window.innerWidth - 200) + "px";
      if (r.top > window.innerHeight - 80) w.node.style.top = (window.innerHeight - 120) + "px";
    });

    $$("#deskWidgets .dw").forEach(d => {
      d.style.left = clamp(parseInt(d.style.left), 4, window.innerWidth - d.offsetWidth - 4) + "px";
      d.style.top = clamp(parseInt(d.style.top), 4, window.innerHeight - 56 - d.offsetHeight - 4) + "px";
    });
  });
}

const RENDER = {};
const INIT = {};

RENDER.calculator = (body) => {
  body.innerHTML = `
    <div class="calc">
      <div class="calc-disp">
        <div class="calc-expr" id="calcExpr"></div>
        <div class="calc-main" id="calcMain">0</div>
      </div>
      <div class="calc-pad">
        <button class="cbtn fn" data-k="pct">%</button>
        <button class="cbtn fn" data-k="ce">CE</button>
        <button class="cbtn fn" data-k="c">C</button>
        <button class="cbtn fn" data-k="back">⌫</button>
        <button class="cbtn fn" data-k="inv">1/x</button>
        <button class="cbtn fn" data-k="sq">x²</button>
        <button class="cbtn fn" data-k="sqrt">√x</button>
        <button class="cbtn op" data-k="/">÷</button>
        <button class="cbtn" data-k="7">7</button>
        <button class="cbtn" data-k="8">8</button>
        <button class="cbtn" data-k="9">9</button>
        <button class="cbtn op" data-k="*">×</button>
        <button class="cbtn" data-k="4">4</button>
        <button class="cbtn" data-k="5">5</button>
        <button class="cbtn" data-k="6">6</button>
        <button class="cbtn op" data-k="-">−</button>
        <button class="cbtn" data-k="1">1</button>
        <button class="cbtn" data-k="2">2</button>
        <button class="cbtn" data-k="3">3</button>
        <button class="cbtn op" data-k="+">+</button>
        <button class="cbtn" data-k="neg">±</button>
        <button class="cbtn" data-k="0">0</button>
        <button class="cbtn" data-k="dot">.</button>
        <button class="cbtn eq" data-k="eq">=</button>
      </div>
    </div>`;
};
INIT.calculator = (body) => {
  const mainEl = $("#calcMain", body), exprEl = $("#calcExpr", body);
  let cur = "0", prev = null, op = null, justEq = false;
  const fmt = (n) => {
    if (!isFinite(n)) return "Cannot divide by zero";
    let s = parseFloat(n.toPrecision(12)).toString();
    return s;
  };
  const show = () => {
    mainEl.textContent = cur;
    mainEl.style.fontSize = cur.length > 12 ? "30px" : cur.length > 8 ? "38px" : "46px";
  };
  const opSym = { "+": "+", "-": "−", "*": "×", "/": "÷" };
  const compute = () => {
    const a = parseFloat(prev), b = parseFloat(cur);
    let r = 0;
    if (op === "+") r = a + b; else if (op === "-") r = a - b;
    else if (op === "*") r = a * b; else if (op === "/") r = b === 0 ? Infinity : a / b;
    return r;
  };
  const press = (k) => {
    if (/^[0-9]$/.test(k)) {
      if (cur === "0" || justEq) { cur = k; justEq = false; }
      else cur += k;
    } else if (k === "dot") { if (!cur.includes(".")) cur += "."; }
    else if (k === "c") { cur = "0"; prev = null; op = null; exprEl.textContent = ""; }
    else if (k === "ce") { cur = "0"; }
    else if (k === "back") { cur = cur.length > 1 ? cur.slice(0, -1) : "0"; }
    else if (k === "neg") { cur = (parseFloat(cur) * -1).toString(); }
    else if (k === "pct") { cur = (parseFloat(cur) / 100).toString(); }
    else if (k === "sq") { cur = fmt(Math.pow(parseFloat(cur), 2)); }
    else if (k === "sqrt") { cur = parseFloat(cur) < 0 ? "Invalid input" : fmt(Math.sqrt(parseFloat(cur))); }
    else if (k === "inv") { cur = parseFloat(cur) === 0 ? "Cannot divide by zero" : fmt(1 / parseFloat(cur)); }
    else if (["+", "-", "*", "/"].includes(k)) {
      if (op && prev !== null && !justEq) { const r = compute(); cur = fmt(r); prev = cur; }
      else prev = cur;
      op = k; justEq = false;
      exprEl.textContent = `${prev} ${opSym[op]}`;
      cur = "0";

      justEq = false;
      mainEl.textContent = prev;
      return;
    } else if (k === "eq") {
      if (op && prev !== null) {
        exprEl.textContent = `${prev} ${opSym[op]} ${cur} =`;
        cur = fmt(compute());
        prev = null; op = null; justEq = true;
      }
    }
    if (!isFinite(parseFloat(cur)) && cur !== "Cannot divide by zero" && cur !== "Invalid input" && isNaN(parseFloat(cur))) cur = "0";
    show();
  };
  body.querySelectorAll(".cbtn").forEach(b => b.addEventListener("click", () => press(b.dataset.k)));

  const keyHandler = (e) => {
    const w = body.closest(".window");
    if (!w || w.style.zIndex != state.zTop) return;
    const map = { "Enter": "eq", "=": "eq", "Backspace": "back", "Escape": "c", "%": "pct", ".": "dot",
      "+": "+", "-": "-", "*": "*", "/": "/" };
    if (/^[0-9]$/.test(e.key)) { press(e.key); }
    else if (map[e.key]) { e.preventDefault(); press(map[e.key]); }
  };
  document.addEventListener("keydown", keyHandler);
  show();
};

RENDER.notepad = (body, obj) => {
  body.innerHTML = `
    <div class="np">
      <div class="np-bar">
        <button data-a="new">New</button>
        <button data-a="open">Open</button>
        <button data-a="save">Save</button>
        <span class="spacer"></span>
        <button data-a="wrap">Word wrap: On</button>
      </div>
      <textarea spellcheck="false" placeholder="Start typing…">Welcome to Windows 12 — Concept Edition.

This is a concept framed and designed by Indraneel Mandal. It is an unofficial, fan-made design and is not affiliated with Microsoft.

Try it out:
• Open the Edge browser — it loads real websites.
• Open Settings → Personalization to change the theme, accent and wallpaper.
• Drag windows to the screen edges to snap them side by side.
• Press Ctrl + K (or click Search) for the command palette.

© 2026 Indraneel Mandal. All Rights Reserved.</textarea>
      <div class="np-status">
        <span id="npLn">Ln 1, Col 1</span>
        <span class="spacer"></span>
        <span id="npWords">0 words</span>
        <span id="npChars">0 characters</span>
      </div>
    </div>`;
};
INIT.notepad = (body) => {
  const ta = $("textarea", body), ln = $("#npLn", body), wc = $("#npWords", body), cc = $("#npChars", body);
  const update = () => {
    const v = ta.value;
    const pos = ta.selectionStart;
    const before = v.slice(0, pos);
    const line = before.split("\n").length;
    const col = pos - before.lastIndexOf("\n");
    ln.textContent = `Ln ${line}, Col ${col}`;
    const words = v.trim() ? v.trim().split(/\s+/).length : 0;
    wc.textContent = `${words} words`;
    cc.textContent = `${v.length} characters`;
  };
  ta.addEventListener("input", update);
  ta.addEventListener("keyup", update);
  ta.addEventListener("click", update);
  body.querySelectorAll(".np-bar button").forEach(b => b.addEventListener("click", () => {
    const a = b.dataset.a;
    if (a === "new") { if (!ta.value || confirm("Discard current text?")) { ta.value = ""; update(); } }
    else if (a === "open") toast("Notepad", "Concept: opening files isn't part of this demo.", "notepad");
    else if (a === "save") toast("Notepad", "Saved (concept — nothing is written to disk).", "notepad");
    else if (a === "wrap") { const on = ta.style.whiteSpace !== "pre"; ta.style.whiteSpace = on ? "pre" : "pre-wrap"; ta.style.overflowX = on ? "auto" : "hidden"; b.textContent = "Word wrap: " + (on ? "Off" : "On"); }
  }));
  update();
};

const FS = {
  Home: { type: "folder", children: {
    Desktop: { type: "folder", children: { "Welcome note.txt": { type: "txt" }, "Edge": { type: "app", app: "edge" } } },
    Documents: { type: "folder", children: {
      "Concept brief.txt": { type: "txt" },
      "Project Files": { type: "folder", children: { "design-spec.txt": { type: "txt" }, "changelog.txt": { type: "txt" } } },
      "License.txt": { type: "txt" },
    } },
    Downloads: { type: "folder", children: { "setup.txt": { type: "txt" } } },
    Pictures: { type: "folder", children: { "Spotlight.jpg": { type: "img", wp: "spotlight" }, "Aurora.jpg": { type: "img", wp: "aurora" }, "Sunset.jpg": { type: "img", wp: "sunset" }, "Bloom.jpg": { type: "img", wp: "bloom" } } },
    Music: { type: "folder", children: {} },
    Videos: { type: "folder", children: {} },
  } },
};
RENDER.explorer = (body, obj) => {
  body.innerHTML = `
    <div class="exp">
      <div class="exp-side">
        <div class="grp">Quick access</div>
        <div class="qi" data-path="Home">${SVG.home}<span>Home</span></div>
        <div class="qi" data-path="Home/Desktop">${SVG.folder}<span>Desktop</span></div>
        <div class="qi" data-path="Home/Documents">${SVG.folder}<span>Documents</span></div>
        <div class="qi" data-path="Home/Downloads">${SVG.folder}<span>Downloads</span></div>
        <div class="qi" data-path="Home/Pictures">${SVG.img}<span>Pictures</span></div>
        <div class="grp">This PC</div>
        <div class="qi" data-path="Home">${SVG.pc}<span>Local Disk (C:)</span></div>
      </div>
      <div class="exp-main">
        <div class="exp-nav">
          <button class="nb" data-n="back" title="Back">${SVG.back}</button>
          <button class="nb" data-n="fwd" title="Forward">${SVG.fwd}</button>
          <button class="nb" data-n="up" title="Up">${SVG.up}</button>
          <div class="exp-crumb" id="expCrumb"></div>
        </div>
        <div class="exp-files" id="expFiles"></div>
      </div>
    </div>`;
};
INIT.explorer = (body, obj) => {
  obj.state.path = "Home";
  obj.state.hist = ["Home"];
  obj.state.ptr = 0;
  const filesEl = $("#expFiles", body), crumbEl = $("#expCrumb", body);
  const getNode = (path) => {
    const parts = path.split("/");
    let node = FS[parts[0]];
    for (let i = 1; i < parts.length; i++) node = node.children[parts[i]];
    return node;
  };
  const iconFor = (entry, name) => {
    if (entry.type === "folder") return SVG.folder;
    if (entry.type === "img") return SVG.img;
    if (entry.type === "app") return appIcon(entry.app, 42, 11).outerHTML;
    return SVG.file;
  };
  const render = () => {
    const node = getNode(obj.state.path);
    crumbEl.innerHTML = obj.state.path.split("/").map((p, i, arr) => i === arr.length - 1 ? `<b>${p}</b>` : `${p} ›`).join(" ");
    filesEl.innerHTML = "";
    const kids = node && node.children ? Object.entries(node.children) : [];
    if (!kids.length) { filesEl.append(el("div", { class: "exp-empty", text: "This folder is empty." })); }
    kids.forEach(([name, entry]) => {
      const it = el("div", { class: "fitem", title: name, html: `${iconFor(entry, name)}<span>${name}</span>` });
      it.addEventListener("dblclick", () => {
        if (entry.type === "folder") nav(obj.state.path + "/" + name);
        else if (entry.type === "txt") { launchApp("notepad"); toast("Notepad", `Opened ${name} (concept).`, "notepad"); }
        else if (entry.type === "img") { launchApp("photos"); const w = findWin("photos"); if (w && w.state.openWp) setTimeout(() => w.state.openWp(entry.wp), 80); }
        else if (entry.type === "app") launchApp(entry.app);
      });
      filesEl.append(it);
    });
    $$(".exp-side .qi", body).forEach(q => q.classList.toggle("active", q.dataset.path === obj.state.path));
  };
  const nav = (path, fromHist) => {
    obj.state.path = path;
    if (!fromHist) { obj.state.hist = obj.state.hist.slice(0, obj.state.ptr + 1); obj.state.hist.push(path); obj.state.ptr++; }
    render();
  };
  $$(".exp-side .qi", body).forEach(q => q.addEventListener("click", () => nav(q.dataset.path)));
  body.querySelector('[data-n="back"]').addEventListener("click", () => { if (obj.state.ptr > 0) { obj.state.ptr--; nav(obj.state.hist[obj.state.ptr], true); } });
  body.querySelector('[data-n="fwd"]').addEventListener("click", () => { if (obj.state.ptr < obj.state.hist.length - 1) { obj.state.ptr++; nav(obj.state.hist[obj.state.ptr], true); } });
  body.querySelector('[data-n="up"]').addEventListener("click", () => { const p = obj.state.path.split("/"); if (p.length > 1) { p.pop(); nav(p.join("/")); } });
  render();
};

RENDER.settings = (body, obj) => {
  body.innerHTML = `
    <div class="set">
      <div class="set-nav">
        <div class="set-prof">
          <div class="ava">${USER.initials}</div>
          <div><b>${USER.name}</b><span>Local account</span></div>
        </div>
        <div class="ni" data-sec="system">${SVG.display}<span>System</span></div>
        <div class="ni" data-sec="bluetooth">${SVG.bt}<span>Bluetooth &amp; devices</span></div>
        <div class="ni" data-sec="network">${SVG.net}<span>Network &amp; internet</span></div>
        <div class="ni" data-sec="personalization">${SVG.paint}<span>Personalization</span></div>
        <div class="ni" data-sec="apps">${SVG.store}<span>Apps</span></div>
        <div class="ni" data-sec="accounts">${SVG.acc}<span>Accounts</span></div>
        <div class="ni" data-sec="time">${SVG.gear}<span>Time &amp; language</span></div>
        <div class="ni" data-sec="about">${SVG.pc}<span>About</span></div>
      </div>
      <div class="set-main" id="setMain"></div>
    </div>`;
};
INIT.settings = (body, obj) => {
  const main = $("#setMain", body);
  let current = "personalization";

  const themeCards = () => `
    <div class="theme-cards">
      <div class="theme-card ${state.theme === "dark" ? "active" : ""}" data-theme="dark"><div class="prev dark"></div><div class="lab">Dark</div></div>
      <div class="theme-card ${state.theme === "light" ? "active" : ""}" data-theme="light"><div class="prev light"></div><div class="lab">Light</div></div>
    </div>`;
  const accentSwatches = () => `<div class="accent-grid">` + Object.entries(ACCENTS).map(([k, v]) =>
    `<div class="accent-sw ${state.accent === k ? "active" : ""}" data-accent="${k}" title="${k}" style="background:linear-gradient(135deg,${v[0]},${v[1]})"></div>`).join("") + `</div>`;
  const wpThumbs = () => `<div class="wp-grid">` + WALLPAPERS.map(w =>
    `<div class="wp-thumb wp-prev-${w} ${state.wallpaper === w ? "active" : ""}" data-wp="${w}" title="${w}"></div>`).join("") + `</div>`;

  const sw = (on) => `<div class="switch ${on ? "on" : ""}"></div>`;

  const SECTIONS = {
    personalization: () => `
      <h2>Personalization</h2><div class="sub">Make Windows 12 yours — concept by ${USER.name}.</div>
      <div class="set-card"><h3>Theme mode</h3>${themeCards()}</div>
      <div class="set-card"><h3>Accent color</h3>${accentSwatches()}</div>
      <div class="set-card"><h3>Background</h3>${wpThumbs()}</div>
      <div class="set-card"><h3>Visual effects</h3>
        <div class="set-row"><div class="lbl"><b>Transparency effects</b><span>Acrylic / glass blur on surfaces</span></div>${sw(state.fx.transparency)}<input type="hidden" data-fx="transparency"></div>
        <div class="set-row"><div class="lbl"><b>Film grain overlay</b><span>Subtle texture over the wallpaper</span></div>${sw(state.fx.grain)}<input type="hidden" data-fx="grain"></div>
        <div class="set-row"><div class="lbl"><b>Animation effects</b><span>Window open / close motion</span></div>${sw(state.fx.animations)}<input type="hidden" data-fx="animations"></div>
      </div>`,
    system: () => `
      <h2>System</h2><div class="sub">Concept device overview.</div>
      <div class="set-card"><h3>Device</h3>
        <div class="about-spec"><span>Device name</span><b>INDRANEEL-PC</b></div>
        <div class="about-spec"><span>Processor</span><b>Concept Fusion 12-core @ 4.2 GHz</b></div>
        <div class="about-spec"><span>Installed RAM</span><b>32.0 GB</b></div>
        <div class="about-spec"><span>Graphics</span><b>Concept Xe Ultra</b></div>
        <div class="about-spec"><span>Storage</span><b>1 TB SSD</b></div>
      </div>
      <div class="set-card"><h3>Display</h3>
        <div class="set-row"><div class="lbl"><b>Night light</b><span>Warmer colors at night</span></div>${sw(state.qs.night)}<input type="hidden" data-nl></div>
        <div class="set-row"><div class="lbl"><b>HDR</b><span>Concept display supports HDR</span></div>${sw(true)}</div>
      </div>`,
    about: () => `
      <h2>About</h2><div class="sub">Concept system information.</div>
      <div class="set-card"><h3>Windows specifications</h3>
        <div class="about-spec"><span>Edition</span><b>Windows 12 Pro (Concept)</b></div>
        <div class="about-spec"><span>Version</span><b>Concept 1.0</b></div>
        <div class="about-spec"><span>OS build</span><b>27149.1000</b></div>
        <div class="about-spec"><span>Experience</span><b>Fluent Glass Pack 1.0</b></div>
        <div class="about-spec"><span>Designed by</span><b>${USER.name}</b></div>
      </div>
      <div class="set-card"><h3>Legal &amp; license</h3>
        <div class="set-placeholder" style="height:auto;align-items:flex-start;text-align:left;color:var(--txt-dim);font-size:12.5px;line-height:1.6">
          <p>© 2026 ${USER.name}. All Rights Reserved.</p>
          <p>This is an independent, unofficial design concept. It is not affiliated with, endorsed by, or associated with Microsoft Corporation. "Windows" is a trademark of Microsoft Corporation. Provided for demonstration and educational purposes only, with no warranty and no liability of any kind.</p>
        </div>
      </div>`,
    placeholder: (title) => `<h2>${title}</h2><div class="sub">Concept section.</div>
      <div class="set-placeholder">${SVG.gear}<div>This section is part of the concept shell.<br>Personalization, System and About are fully interactive.</div></div>`,
  };

  const renderSection = () => {
    const fn = SECTIONS[current];
    main.innerHTML = fn ? fn() : SECTIONS.placeholder(current[0].toUpperCase() + current.slice(1));

    $$(".theme-card", main).forEach(c => c.addEventListener("click", () => applyTheme(c.dataset.theme)));
    $$(".accent-sw", main).forEach(s => s.addEventListener("click", () => applyAccent(s.dataset.accent)));
    $$(".wp-thumb", main).forEach(t => t.addEventListener("click", () => { applyWallpaper(t.dataset.wp); toast("Background", `Wallpaper: ${t.dataset.wp}.`, "photos"); }));
    $$(".set-row .switch", main).forEach(s => {
      const input = s.nextElementSibling;
      s.addEventListener("click", () => {
        s.classList.toggle("on");
        const on = s.classList.contains("on");
        if (input && input.dataset.fx) {
          state.fx[input.dataset.fx] = on;
          if (input.dataset.fx === "transparency") document.documentElement.dataset.fxTransparency = on ? "on" : "off";
          if (input.dataset.fx === "grain") document.documentElement.dataset.fxGrain = on ? "on" : "off";
          if (input.dataset.fx === "animations") document.documentElement.dataset.fxAnim = on ? "on" : "off";
        } else if (input && input.hasAttribute("data-nl")) {
          state.qs.night = on; applyNight();
        }
      });
    });
  };
  const setActive = (sec) => {
    current = sec;
    $$(".set-nav .ni", body).forEach(n => n.classList.toggle("active", n.dataset.sec === sec));
    renderSection();
  };
  $$(".set-nav .ni", body).forEach(n => n.addEventListener("click", () => setActive(n.dataset.sec)));

  obj.state.setActive = setActive;
  obj.state.refresh = () => { if (["personalization", "system", "about"].includes(current)) renderSection(); };
  setActive("personalization");
};

const NT_LINKS = [
  { label: "Wikipedia", url: "https://www.wikipedia.org", color: "#1c1c1c", letter: "W" },
  { label: "Bing", url: "https://www.bing.com", color: "#0a7bd4", letter: "b" },
  { label: "YouTube", url: "https://www.youtube.com", color: "#ff0033", letter: "▶" },
  { label: "GitHub", url: "https://github.com", color: "#24292e", letter: "" },
  { label: "MDN", url: "https://developer.mozilla.org", color: "#000", letter: "M" },
  { label: "OpenStreetMap", url: "https://www.openstreetmap.org", color: "#7ebc6f", letter: "🗺" },
  { label: "Archive", url: "https://archive.org", color: "#3a3a3a", letter: "🏛" },
  { label: "About this concept", url: "about:concept", color: "var(--accent)", letter: "12" },
];

const NO_EMBED = ["google.com", "youtube.com", "github.com", "twitter.com", "x.com", "instagram.com", "facebook.com", "reddit.com", "linkedin.com", "netflix.com", "amazon.com"];

RENDER.edge = (body, obj) => {
  body.innerHTML = `
    <div class="edge">
      <div class="edge-tabs" id="edgeTabs"></div>
      <div class="edge-toolbar">
        <button class="eb" data-n="back" title="Back">${SVG.back}</button>
        <button class="eb" data-n="fwd" title="Forward">${SVG.fwd}</button>
        <button class="eb" data-n="reload" title="Reload">${SVG.reload}</button>
        <button class="eb" data-n="home" title="New tab page">${SVG.home}</button>
        <div class="edge-addr">
          ${SVG.search}
          <input id="edgeAddr" type="text" placeholder="Search the web or enter a URL" autocomplete="off" spellcheck="false" />
          <button class="edge-go" id="edgeGo">Go</button>
        </div>
        <button class="eb" data-n="ext" title="Open current page in a real new tab">${SVG.ext}</button>
      </div>
      <div class="edge-stage" id="edgeStage"></div>
    </div>`;
};
INIT.edge = (body, obj) => {
  const tabsEl = $("#edgeTabs", body), stage = $("#edgeStage", body), addr = $("#edgeAddr", body);
  let tabs = [];
  let activeId = null;
  let seq = 1;

  const normalizeUrl = (raw) => {
    let s = raw.trim();
    if (!s) return null;
    if (s === "about:concept" || s === "about:blank") return s;

    const looksUrl = /^(https?:\/\/)/i.test(s) || (/^[\w-]+(\.[\w-]+)+(\/.*)?$/.test(s) && !s.includes(" "));
    if (looksUrl) { if (!/^https?:\/\//i.test(s)) s = "https://" + s; return s; }

    return "https://www.bing.com/search?q=" + encodeURIComponent(s);
  };
  const hostOf = (url) => { try { return new URL(url).hostname.replace(/^www\./, ""); } catch { return url; } };
  const titleOf = (url) => {
    if (url === "about:concept") return "About this concept";
    if (url === "about:blank" || !url) return "New tab";
    return hostOf(url);
  };
  const isBlocked = (url) => /^https?:/i.test(url) && NO_EMBED.some(d => hostOf(url).endsWith(d));

  const renderTabs = () => {
    tabsEl.innerHTML = "";
    tabs.forEach(t => {
      const tab = el("div", { class: "etab" + (t.id === activeId ? " active" : ""), dataset: { id: t.id } });
      const fav = el("div", { class: "fav", style: { background: t.url && t.url !== "about:blank" && t.url !== "about:concept" ? "var(--accent)" : "transparent" }, text: t.url === "about:concept" ? "12" : (t.url && t.url !== "about:blank" ? hostOf(t.url)[0].toUpperCase() : "") });
      tab.append(fav, el("span", { class: "tt", text: t.title }));
      const x = el("button", { class: "x", html: SVG.close, onclick: (e) => { e.stopPropagation(); closeTab(t.id); } });
      tab.append(x);
      tab.addEventListener("click", () => setActive(t.id));
      tabsEl.append(tab);
    });
    const add = el("button", { class: "etab-new", title: "New tab", html: SVG.plus, onclick: () => newTab("about:blank") });
    tabsEl.append(add);
  };

  const renderStage = () => {
    const t = tabs.find(x => x.id === activeId);
    stage.innerHTML = "";
    addr.value = t.url === "about:blank" ? "" : (t.url === "about:concept" ? "about:concept" : t.url);
    if (!t.url || t.url === "about:blank") { stage.append(newTabPage()); return; }
    if (t.url === "about:concept") { stage.append(aboutConceptPage()); return; }
    if (isBlocked(t.url)) { stage.append(blockedPage(t.url)); return; }

    const load = el("div", { class: "edge-loading" });
    const frame = el("iframe", { class: "edge-frame", src: t.url, referrerpolicy: "no-referrer", sandbox: "allow-scripts allow-same-origin allow-forms allow-popups" });
    let settled = false;
    frame.addEventListener("load", () => { settled = true; load.remove(); });
    stage.append(load, frame);

    setTimeout(() => { if (!settled) { load.remove();  stage.append(refusedHint(t.url)); } }, 3500);
  };

  const newTabPage = () => {
    const wrap = el("div", { class: "nt" });
    const hr = new Date().getHours();
    const greet = hr < 12 ? "Good morning" : hr < 18 ? "Good afternoon" : "Good evening";
    const inner = el("div", { class: "nt-inner" });
    inner.append(el("div", { class: "nt-greet", html: `${greet}, <b>${USER.name.split(" ")[0]}</b>` }),
      el("div", { class: "nt-sub", text: "Concept browser · type a URL or search the web" }));
    const search = el("div", { class: "nt-search" }, el("span", { html: SVG.search }));
    const si = el("input", { type: "text", placeholder: "Search Bing or enter a website" });
    si.addEventListener("keydown", (e) => { if (e.key === "Enter") go(si.value); });
    search.append(si);
    inner.append(search);
    const links = el("div", { class: "nt-links" });
    NT_LINKS.forEach(l => {
      const node = el("div", { class: "nt-link", title: l.url },
        el("div", { class: "lico", style: { background: l.color }, html: l.letter || hostOf(l.url)[0].toUpperCase() }),
        el("span", { text: l.label }));
      node.addEventListener("click", () => go(l.url));
      links.append(node);
    });
    inner.append(links);
    inner.append(el("div", { class: "nt-note", text: "Note: many large sites (Google, YouTube, GitHub, social networks) block being shown inside other pages for security. The concept browser detects this and gives you a button to open them in a real new tab. Sites like Wikipedia, Bing, MDN and OpenStreetMap display right here." }));
    wrap.append(inner);
    return wrap;
  };

  const aboutConceptPage = () => {
    const w = el("div", { class: "about-page" });
    w.innerHTML = `<div class="wrap">
      <h1>Windows 12 — Concept Edition</h1>
      <div class="lead">An independent, fan-made design concept by ${USER.name}.</div>
      <p><strong>What is this?</strong> A from-scratch reimagining of what a future Windows could look and feel like — a glassy, Fluent-inspired desktop with a working window manager, snap layouts, virtual desktops, a command palette, live widgets, a settings app with real personalization, and this functional browser.</p>
      <h3>New concept ideas vs. Windows 11</h3>
      <p>• A <strong>command palette</strong> (Ctrl + K) to launch apps and run commands instantly.<br>
      • <strong>Always-on desktop widgets</strong> you can drag anywhere.<br>
      • <strong>Quarter + half snap layouts</strong> with snap assist.<br>
      • <strong>Virtual desktops</strong> in Task View.<br>
      • <strong>Focus sessions</strong> that mute notifications.<br>
      • A glass <strong>Fluent</strong> aesthetic with live accent + wallpaper theming.</p>
      <h3>Important notice</h3>
      <p>This is <strong>not</strong> an official product and is <strong>not affiliated with, endorsed by, or associated with Microsoft Corporation</strong>. "Windows" is a trademark of Microsoft Corporation. This concept is provided for demonstration and educational purposes only.</p>
      <div class="lic">© 2026 ${USER.name}. All Rights Reserved.<br>
      The creator is not responsible or liable for anything arising from the use of this concept. Websites opened here belong to their respective owners.</div>
    </div>`;
    return w;
  };

  const blockedPage = (url) => {
    const w = el("div", { class: "edge-block" });
    w.append(
      el("div", { class: "bigico", html: SVG.ext }),
      el("h3", { text: hostOf(url) }),
      el("p", { text: `${hostOf(url)} doesn't allow being displayed inside another page (this is a security setting many large sites use, called X-Frame-Options / frame-ancestors). You can open it in a real browser tab instead.` }),
      el("button", { class: "openbtn", html: SVG.ext + `<span>Open ${hostOf(url)} in a new tab</span>`, onclick: () => window.open(url, "_blank", "noopener") }),
    );
    return w;
  };
  const refusedHint = (url) => {
    const w = el("div", { class: "edge-block", style: { background: "transparent", pointerEvents: "none" } });
    const inner = el("div", { style: { pointerEvents: "auto", background: "var(--surface-solid)", padding: "22px", borderRadius: "14px", border: "1px solid var(--line)", textAlign: "center", boxShadow: "var(--shadow)" } });
    inner.append(el("p", { text: "If this page is blank, the site may be refusing to embed.", style: { color: "var(--txt-dim)", fontSize: "13px", marginBottom: "12px" } }),
      el("button", { class: "openbtn", html: SVG.ext + `<span>Open in a new tab</span>`, onclick: () => window.open(url, "_blank", "noopener") }));
    w.append(inner);
    return w;
  };

  const go = (raw) => {
    const url = normalizeUrl(raw);
    if (!url) return;
    const t = tabs.find(x => x.id === activeId);
    t.url = url; t.title = titleOf(url);
    t.hist = t.hist.slice(0, t.ptr + 1); t.hist.push(url); t.ptr++;
    renderTabs(); renderStage();
  };
  const newTab = (url = "about:blank") => {
    const id = "t" + (seq++);
    tabs.push({ id, url, title: titleOf(url), hist: [url], ptr: 0 });
    activeId = id;
    renderTabs(); renderStage();
    setTimeout(() => addr.focus(), 30);
  };
  const closeTab = (id) => {
    const i = tabs.findIndex(t => t.id === id);
    tabs.splice(i, 1);
    if (!tabs.length) { newTab("about:blank"); return; }
    if (activeId === id) activeId = tabs[Math.max(0, i - 1)].id;
    renderTabs(); renderStage();
  };
  const setActive = (id) => { activeId = id; renderTabs(); renderStage(); };

  addr.addEventListener("keydown", (e) => { if (e.key === "Enter") go(addr.value); });
  $("#edgeGo", body).addEventListener("click", () => go(addr.value));
  body.querySelector('[data-n="back"]').addEventListener("click", () => { const t = tabs.find(x => x.id === activeId); if (t.ptr > 0) { t.ptr--; t.url = t.hist[t.ptr]; t.title = titleOf(t.url); renderTabs(); renderStage(); } });
  body.querySelector('[data-n="fwd"]').addEventListener("click", () => { const t = tabs.find(x => x.id === activeId); if (t.ptr < t.hist.length - 1) { t.ptr++; t.url = t.hist[t.ptr]; t.title = titleOf(t.url); renderTabs(); renderStage(); } });
  body.querySelector('[data-n="reload"]').addEventListener("click", () => renderStage());
  body.querySelector('[data-n="home"]').addEventListener("click", () => { const t = tabs.find(x => x.id === activeId); t.url = "about:blank"; t.title = "New tab"; renderTabs(); renderStage(); });
  body.querySelector('[data-n="ext"]').addEventListener("click", () => { const t = tabs.find(x => x.id === activeId); if (t.url && t.url !== "about:blank" && t.url !== "about:concept") window.open(t.url, "_blank", "noopener"); else toast("Edge", "Open a website first, then you can pop it out.", "edge"); });

  newTab("about:concept");
};

RENDER.copilot = (body) => {
  body.innerHTML = `
    <div class="cop">
      <div class="cop-head">
        <div class="cop-orb"></div>
        <div><b>Copilot</b><span>Concept assistant · by ${USER.name}</span></div>
      </div>
      <div class="cop-msgs" id="copMsgs"></div>
      <div class="cop-chips" id="copChips"></div>
      <div class="cop-input">
        <input id="copInput" type="text" placeholder="Ask Copilot anything…" autocomplete="off" />
        <button id="copSend" title="Send">${SVG.fwd}</button>
      </div>
    </div>`;
};
INIT.copilot = (body) => {
  const msgs = $("#copMsgs", body), input = $("#copInput", body), chips = $("#copChips", body);
  const add = (text, who) => { const m = el("div", { class: "cmsg " + who, text }); msgs.append(m); msgs.scrollTop = msgs.scrollHeight; return m; };
  const typing = () => { const t = el("div", { class: "cop-typing" }, el("span"), el("span"), el("span")); msgs.append(t); msgs.scrollTop = msgs.scrollHeight; return t; };

  const reply = (q) => {
    const s = q.toLowerCase();
    if (/hello|hi|hey/.test(s)) return `Hi ${USER.name.split(" ")[0]}! I'm the concept Copilot. Ask me about this Windows 12 concept, or try the suggestion chips below.`;
    if (/windows 12|concept|feature/.test(s)) return "This is a concept by Indraneel Mandal — a glassy Fluent desktop with snap layouts, virtual desktops, a command palette (Ctrl+K), live widgets, a real settings app and a working browser. It's not an official product and isn't affiliated with Microsoft.";
    if (/browser|edge|website|internet/.test(s)) return "Open Edge from the taskbar. It loads real sites like Wikipedia and Bing inside the window. Big sites that block embedding (Google, YouTube, GitHub) get a one-click 'open in a new tab' button.";
    if (/theme|dark|light|accent|wallpaper|personal/.test(s)) return "Open Settings → Personalization. You can switch dark/light, pick from 8 accent colors and 6 wallpapers — everything updates live.";
    if (/snap|layout|window|split/.test(s)) return "Drag a window to a screen edge, or hover the maximize button to pick a snap zone. After snapping one window, Snap Assist offers to fill the other half.";
    if (/joke/.test(s)) return "Why did the window go to therapy? It had too many unresolved dependencies. 🪟";
    if (/tip/.test(s)) return "Tip: press Ctrl + K anywhere to open the command palette — you can launch apps, flip the theme, or cycle the wallpaper without touching the mouse.";
    if (/time|date/.test(s)) return "Check the clock widget on the desktop or the taskbar — it's live.";
    if (/summarize|my day|today/.test(s)) return "Concept summary: 3 to-dos (2 done), mostly-sunny 21°, and one pinned browser page. You're on track to ship this concept. ✅";
    return "That's a concept demo, so my answers are scripted — but try asking about features, the browser, themes, snapping, or say 'tip' or 'joke'.";
  };
  const send = (text) => {
    const q = (text || input.value).trim();
    if (!q) return;
    add(q, "me"); input.value = "";
    const t = typing();
    setTimeout(() => { t.remove(); add(reply(q), "bot"); }, 650);
  };
  $("#copSend", body).addEventListener("click", () => send());
  input.addEventListener("keydown", (e) => { if (e.key === "Enter") send(); });
  ["What's new in this concept?", "How does the browser work?", "Change my theme", "Give me a tip", "Tell me a joke"].forEach(c => {
    const chip = el("button", { class: "cop-chip", text: c });
    chip.addEventListener("click", () => send(c));
    chips.append(chip);
  });
  add(`Hello ${USER.name.split(" ")[0]}! I'm your concept Copilot. This whole experience is a design concept by ${USER.name}. What would you like to know?`, "bot");
};

const PHOTO_GRADS = {
  spotlight: "linear-gradient(135deg,#3a2a8a,#2a6fd0,#d0508a)",
  aurora: "linear-gradient(135deg,#14dca0,#1e78ff)",
  sunset: "linear-gradient(135deg,#ff7828,#ff3c8c)",
  bloom: "linear-gradient(135deg,#965aff,#3c8cff,#ff5aaa)",
  light: "linear-gradient(135deg,#aec4ff,#ffbedc)",
  graphite: "linear-gradient(135deg,#4a4f60,#15171f)",
};
RENDER.photos = (body) => {
  body.innerHTML = `<div class="ph"><div class="ph-bar">Photos · Collection</div><div class="ph-grid" id="phGrid"></div></div>`;
};
INIT.photos = (body, obj) => {
  const grid = $("#phGrid", body);
  const open = (wp) => {
    const view = el("div", { class: "ph-view" });
    const close = () => view.remove();
    view.append(
      el("button", { class: "close", html: SVG.close, onclick: close }),
      el("div", { class: "big", style: { background: PHOTO_GRADS[wp] } }),
      el("div", { class: "acts" },
        el("button", { class: "prim", text: "Set as wallpaper", onclick: () => { applyWallpaper(wp); toast("Photos", `Set "${wp}" as your wallpaper.`, "photos"); close(); } }),
        el("button", { text: "Close", onclick: close })),
    );
    view.addEventListener("click", (e) => { if (e.target === view) close(); });
    body.querySelector(".ph").append(view);
  };
  obj.state.openWp = open;
  WALLPAPERS.forEach(wp => {
    const item = el("div", { class: "ph-item", style: { background: PHOTO_GRADS[wp] } }, el("div", { class: "nm", text: wp[0].toUpperCase() + wp.slice(1) + ".jpg" }));
    item.addEventListener("click", () => open(wp));
    grid.append(item);
  });
};

RENDER.store = (body) => {
  body.innerHTML = `
    <div class="store">
      <div class="store-hero"><h2>Microsoft Store</h2><p>Concept storefront — by ${USER.name}</p></div>
      <div class="store-grid" id="storeGrid"></div>
    </div>`;
};
INIT.store = (body) => {
  const grid = $("#storeGrid", body);
  const APPS_LIST = [
    { n: "Spotify", g: "linear-gradient(135deg,#1ed760,#118a3d)", glyph: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm4.5 14.5c-.2.3-.6.4-.9.2-2.5-1.5-5.6-1.9-9.3-1-.4.1-.7-.1-.8-.5s.1-.7.5-.8c4-.9 7.5-.5 10.3 1.2.3.2.4.6.2.9Z", s: "★ 4.8" },
    { n: "Discord", g: "linear-gradient(135deg,#5865f2,#3a44c4)", glyph: "M20 5a18 18 0 0 0-4.5-1.4l-.3.6A14 14 0 0 1 12 4c-1 0-2 .1-3.2.2l-.3-.6A18 18 0 0 0 4 5C1.5 8.7 1 12.3 1.2 15.9A18 18 0 0 0 6 18l.5-.9c-.6-.2-1.2-.5-1.7-.8l.4-.3a13 13 0 0 0 11.6 0l.4.3c-.5.3-1.1.6-1.7.8L16 18a18 18 0 0 0 4.8-2.1c.3-4.2-.5-7.8-2.8-11Zm-9 9c-.9 0-1.6-.8-1.6-1.8S8.1 9.5 9 9.5s1.6.8 1.6 1.8S9.9 14 9 14Zm6 0c-.9 0-1.6-.8-1.6-1.8s.7-1.7 1.6-1.7 1.6.8 1.6 1.8-.7 1.7-1.6 1.7Z", s: "★ 4.7" },
    { n: "Figma", g: "linear-gradient(135deg,#ff5a5a,#a259ff)", glyph: "M9 2h3v6H9a3 3 0 1 1 0-6Zm3 0h3a3 3 0 1 1 0 6h-3V2Zm3 7a3 3 0 1 1 0 6 3 3 0 0 1 0-6Zm-6 0h3v3a3 3 0 1 1-3-3Zm0 7h3v3a3 3 0 1 1-3-3Z", s: "★ 4.9" },
    { n: "VLC", g: "linear-gradient(135deg,#ff8a00,#e85d04)", glyph: "M12 4l-2 9h4l-2-9Zm-4 11h8l1 4a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1l1-4Z", s: "★ 4.6" },
    { n: "Notion", g: "linear-gradient(135deg,#cfcfcf,#8d8d8d)", glyph: "M5 4h10l4 4v12H5V4Zm3 5v8l6-8v8", s: "★ 4.5" },
    { n: "Slack", g: "linear-gradient(135deg,#36c5f0,#e01e5a)", glyph: "M10 4a2 2 0 1 1 4 0v6a2 2 0 1 1-4 0V4Zm-6 6a2 2 0 1 1 0 4h6a2 2 0 1 1 0-4H4Zm10 6a2 2 0 1 1 4 0 2 2 0 0 1-4 0Zm6-6a2 2 0 1 1 0-4 2 2 0 0 1 0 4Z", s: "★ 4.4" },
    { n: "Steam", g: "linear-gradient(135deg,#1b2838,#66c0f4)", glyph: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm3 6a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM8 13l2 1a2 2 0 1 1-1 2l-3-1v-1l2-1Z", s: "★ 4.7" },
    { n: "OBS Studio", g: "linear-gradient(135deg,#302e3a,#5a5670)", glyph: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 3a6 6 0 1 1 0 12 6 6 0 0 1 0-12Zm0 2a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z", s: "★ 4.8" },
  ];
  APPS_LIST.forEach(a => {
    const tile = el("div", { class: "tile", style: { width: "54px", height: "54px", background: a.g } });
    tile.innerHTML = `<svg viewBox="0 0 24 24"><path fill="#fff" d="${a.glyph}"/></svg>`;
    const btn = el("button", { text: "Get" });
    btn.addEventListener("click", () => {
      if (btn.classList.contains("got")) return;
      btn.textContent = "Installing…";
      setTimeout(() => { btn.textContent = "Installed"; btn.classList.add("got"); toast(a.n, "Installed (concept).", "store"); }, 1100);
    });
    grid.append(el("div", { class: "app-card" }, tile, el("b", { text: a.n }), el("span", { class: "stars", text: a.s }), btn));
  });
};

RENDER.recycle = (body) => {
  body.innerHTML = `
    <div class="recycle">
      ${SVG.trash}
      <b>Recycle Bin is empty</b>
      <p>Items you delete will appear here (concept).</p>
      <button id="rcEmpty">Empty Recycle Bin</button>
    </div>`;
};
INIT.recycle = (body) => {
  $("#rcEmpty", body).addEventListener("click", () => toast("Recycle Bin", "Already empty — nothing to remove.", "recycle"));
};

window.addEventListener("DOMContentLoaded", startBoot);
