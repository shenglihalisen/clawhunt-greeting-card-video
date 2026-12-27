/* 拾光贺卡 · 交互绑定（原创 MIT） */
(function () {
  'use strict';
  var C = window.CARD;
  var $ = function (id) { return document.getElementById(id); };

  function buildButtons() {
    var tb = $('theme-buttons');
    C.THEMES.forEach(function (th, i) {
      var b = document.createElement('button');
      b.textContent = th.name; b.dataset.i = String(i);
      b.onclick = function () { C.setTheme(i); syncButtons(); };
      tb.appendChild(b);
    });
    var gb = $('greet-buttons');
    C.GREETINGS.forEach(function (gr, i) {
      var b = document.createElement('button');
      b.textContent = gr.title; b.dataset.i = String(i);
      b.onclick = function () { C.setGreeting(i); syncInputs(); syncButtons(); };
      gb.appendChild(b);
    });
  }

  function syncButtons() {
    Array.prototype.forEach.call($('theme-buttons').children, function (b, i) { b.className = i === C.state.theme ? 'active' : ''; });
    Array.prototype.forEach.call($('greet-buttons').children, function (b, i) { b.className = i === C.state.greet ? 'active' : ''; });
    $('btn-wide').className = C.state.portrait ? '' : 'active';
    $('btn-tall').className = C.state.portrait ? 'active' : '';
  }

  function syncInputs() {
    var g = C.GREETINGS[C.state.greet];
    $('in-title').value = g.title; $('in-line1').value = g.line1; $('in-line2').value = g.line2; $('in-sign').value = g.sign;
  }

  buildButtons();
  syncButtons();
  syncInputs();

  $('btn-play').onclick = function () { C.toggle(); };
  $('btn-replay').onclick = function () { C.replay(); };
  $('scrub').addEventListener('input', function (e) { C.pause(); C.seek(Number(e.target.value)); });
  $('btn-wide').onclick = function () { C.setPortrait(false); syncButtons(); };
  $('btn-tall').onclick = function () { C.setPortrait(true); syncButtons(); };
  [['in-title', 'title'], ['in-line1', 'line1'], ['in-line2', 'line2'], ['in-sign', 'sign']].forEach(function (pair) {
    $(pair[0]).addEventListener('input', function (e) {
      var patch = {}; patch[pair[1]] = e.target.value; C.setGreetingText(patch);
    });
  });
  window.addEventListener('keydown', function (e) {
    if (e.code === 'Space') { e.preventDefault(); C.toggle(); }
    else if (e.code === 'ArrowRight') { C.pause(); C.seek(C.state.t + 1000 / C.FPS); }
    else if (e.code === 'ArrowLeft') { C.pause(); C.seek(C.state.t - 1000 / C.FPS); }
  });

  var params = new URLSearchParams(location.search);
  if (params.get('verify') === '1') { C.verify(); C.updateHud(); }
  C.start();
})();
