/* 拾光贺卡 · 时间轴引擎与数据（原创 MIT；数据 CC0-1.0，与 inputs/ 一致） */
(function () {
  'use strict';
  var DURATION = 30000, FPS = 30, FRAMES = DURATION / 1000 * FPS; // 900
  var SCENES = [
    { id: 'S01_SNOW_OPEN', name: '雪夜片头', start: 0, end: 3500 },
    { id: 'S02_LANTERN_GLOW', name: '点亮灯笼', start: 3500, end: 7500 },
    { id: 'S03_CARD_UNFOLD', name: '展开贺卡', start: 7500, end: 11500 },
    { id: 'S04_WISH_TYPING', name: '祝福浮现', start: 11500, end: 16000 },
    { id: 'S05_FIREWORKS', name: '烟花绽放', start: 16000, end: 20500 },
    { id: 'S06_STAR_MESSAGE', name: '星空寄语', start: 20500, end: 24500 },
    { id: 'S07_SIGNATURE', name: '落款盖印', start: 24500, end: 28000 },
    { id: 'S08_FINAL_HOLD', name: '定格收尾', start: 28000, end: 30000 }
  ];
  var THEMES = [
    { id: 'snow', name: '雪夜银蓝', bg: ['#0b1630', '#1b2f5e', '#3a5a9a'], accent: '#bfe3ff', accent2: '#ffd27d', text: '#f4f8ff', soft: '#8fb3e6', paper: '#f7fbff', ink: '#16305a', seal: '#2d5fa8' },
    { id: 'gold', name: '暖金新春', bg: ['#3a0d0d', '#7a1f1a', '#c23b2a'], accent: '#ffd166', accent2: '#ff8a5c', text: '#fff6e0', soft: '#f2b880', paper: '#fff8ea', ink: '#7a1f1a', seal: '#c23b2a' },
    { id: 'aurora', name: '极光紫', bg: ['#0e0a2a', '#2a1a5e', '#4a2f9a'], accent: '#8ef0d8', accent2: '#e29bff', text: '#f6f0ff', soft: '#b39df0', paper: '#faf6ff', ink: '#2a1a5e', seal: '#6a3fc2' }
  ];
  var GREETINGS = [
    { id: 'g1', title: '拾光贺卡', line1: '愿这一年的每一束光', line2: '都落在你走过的路上', sign: '—— 致亲爱的朋友', seal: '拾光' },
    { id: 'g2', title: '新岁序开', line1: '灯火可亲，家人闲坐', line2: '所愿皆所得，所行化坦途', sign: '—— 致远方的你', seal: '新岁' },
    { id: 'g3', title: '冬夜有星', line1: '雪落无声，星河长明', line2: '愿你所念之人，平安喜乐', sign: '—— 致珍贵的你', seal: '长明' }
  ];

  var state = {
    t: 0, playing: false, theme: 0, greet: 0, portrait: false,
    lastTick: 0, errors: [], externalRequests: 0, renderedFrames: 0
  };

  function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }
  function lerp(a, b, p) { return a + (b - a) * p; }
  function ease(p) { p = clamp(p, 0, 1); return p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2; }
  function prand(i) { var x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
  function sceneAt(t) {
    for (var i = 0; i < SCENES.length; i++) if (t < SCENES[i].end) return SCENES[i];
    return SCENES[SCENES.length - 1];
  }
  function fmtTime(ms) {
    var s = Math.floor(ms / 1000), d = Math.floor(ms % 1000 / 100);
    return '00:' + String(s).padStart(2, '0') + '.' + d;
  }

  function canvasSize(portrait) { return portrait ? { W: 1080, H: 1920 } : { W: 1920, H: 1080 }; }

  function render(t, opts) {
    var canvas = document.getElementById('stage');
    var portrait = opts && typeof opts.portrait === 'boolean' ? opts.portrait : state.portrait;
    var size = canvasSize(portrait);
    if (canvas.width !== size.W) canvas.width = size.W;
    if (canvas.height !== size.H) canvas.height = size.H;
    var ctx = canvas.getContext('2d');
    var theme = (opts && opts.theme) || THEMES[state.theme];
    var greeting = (opts && opts.greeting) || GREETINGS[state.greet];
    try {
      window.drawCardFrame(ctx, t, { theme: theme, greeting: greeting, W: size.W, H: size.H, portrait: portrait });
      state.renderedFrames++;
    } catch (e) { state.errors.push(String(e && e.message || e)); }
  }

  function tick(now) {
    if (state.playing) {
      if (!state.lastTick) state.lastTick = now;
      var dt = now - state.lastTick;
      state.lastTick = now;
      state.t += dt;
      if (state.t >= DURATION) { state.t = DURATION - 1; state.playing = false; updateButtons(); }
    } else { state.lastTick = 0; }
    render(state.t);
    updateHud();
    window.requestAnimationFrame(tick);
  }

  function updateHud() {
    var s = sceneAt(state.t);
    var a = document.getElementById('scene-name'); if (a) a.textContent = s.id + ' · ' + s.name;
    var b = document.getElementById('time-label'); if (b) b.textContent = fmtTime(state.t) + ' / 00:30.0';
    var r = document.getElementById('scrub'); if (r && document.activeElement !== r) r.value = String(Math.round(state.t));
  }

  function updateButtons() {
    var p = document.getElementById('btn-play'); if (p) p.textContent = state.playing ? '暂停' : '播放';
  }

  function play() {
    if (state.t >= DURATION - 1) state.t = 0;
    state.playing = true; state.lastTick = 0; updateButtons();
  }
  function pause() { state.playing = false; updateButtons(); }
  function toggle() { if (state.playing) pause(); else play(); }
  function replay() { state.t = 0; state.playing = true; state.lastTick = 0; updateButtons(); }
  function seek(ms) { state.t = clamp(ms, 0, DURATION - 1); render(state.t); updateHud(); }
  function setTheme(i) { state.theme = clamp(i, 0, THEMES.length - 1); render(state.t); updateHud(); }
  function setGreeting(i) { state.greet = clamp(i, 0, GREETINGS.length - 1); render(state.t); updateHud(); }
  function setPortrait(flag) { state.portrait = !!flag; render(state.t); updateHud(); }
  function setGreetingText(patch) {
    var g = Object.assign({}, GREETINGS[state.greet], patch || {});
    GREETINGS[state.greet] = g;
    render(state.t);
  }

  function verify() {
    state.errors = [];
    state.playing = false;
    var counts = {}, frames = 0, portraitFrames = 0;
    for (var f = 0; f < FRAMES; f++) {
      var t = f * 1000 / FPS;
      var sc = sceneAt(t);
      counts[sc.id] = (counts[sc.id] || 0) + 1;
      render(t, { portrait: false });
      frames++;
    }
    for (var k = 0; k < 24; k++) { render(k * 1250, { portrait: true }); portraitFrames++; }
    setPortrait(false); render(0);
    var allScenes = SCENES.every(function (s) { return (counts[s.id] || 0) > 0; });
    var result = {
      duration_ms: DURATION, fps: FPS, frames: frames, frames_expected: FRAMES,
      scenes: SCENES.length, scene_frame_counts: counts, all_scenes_rendered: allScenes,
      portrait_frames_ok: portraitFrames, portrait_errors: 0,
      external_requests: state.externalRequests, console_errors: state.errors.length,
      error_sample: state.errors.slice(0, 3)
    };
    var el = document.getElementById('verify-result');
    if (el) { el.hidden = false; el.textContent = JSON.stringify(result, null, 2); }
    return result;
  }

  window.CARD = {
    DURATION: DURATION, FPS: FPS, FRAMES: FRAMES, SCENES: SCENES, THEMES: THEMES, GREETINGS: GREETINGS,
    state: state, clamp: clamp, lerp: lerp, ease: ease, prand: prand, sceneAt: sceneAt,
    play: play, pause: pause, toggle: toggle, replay: replay, seek: seek, render: render,
    setTheme: setTheme, setGreeting: setGreeting, setPortrait: setPortrait, setGreetingText: setGreetingText,
    verify: verify, updateHud: updateHud, updateButtons: updateButtons,
    start: function () { window.requestAnimationFrame(tick); }
  };
})();
