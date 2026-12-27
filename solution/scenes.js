/* 拾光贺卡 · 8 镜头程序化绘制（原创 MIT，零外部素材） */
(function () {
  'use strict';

  function roundRect(ctx, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function geo(W, H, portrait) {
    return {
      cx: W / 2,
      cardW: portrait ? W * 0.84 : Math.min(1200, W * 0.62),
      cardH: portrait ? H * 0.40 : Math.min(640, H * 0.62),
      cy: portrait ? H * 0.46 : H * 0.5,
      titleSize: portrait ? 132 : 150,
      lineSize: portrait ? 68 : 72,
      signSize: portrait ? 54 : 50,
      small: portrait ? 40 : 36
    };
  }

  function drawBackground(ctx, W, H, theme, t) {
    var g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, theme.bg[0]); g.addColorStop(0.55, theme.bg[1]); g.addColorStop(1, theme.bg[2]);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    // deterministic star field
    for (var i = 0; i < 90; i++) {
      var x = window.CARD.prand(i * 3 + 1) * W;
      var y = window.CARD.prand(i * 7 + 2) * H * 0.72;
      var tw = 0.35 + 0.65 * Math.abs(Math.sin(t / 900 + i));
      ctx.globalAlpha = tw * 0.85;
      ctx.fillStyle = theme.accent;
      ctx.beginPath(); ctx.arc(x, y, 1.5 + window.CARD.prand(i + 50) * 2.5, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  function drawSnow(ctx, W, H, theme, t, count) {
    ctx.fillStyle = theme.text;
    for (var i = 0; i < count; i++) {
      var speed = 0.035 + window.CARD.prand(i + 9) * 0.06;
      var x = (window.CARD.prand(i + 21) * W + Math.sin(t / 1100 + i) * 26 + W) % W;
      var y = (window.CARD.prand(i + 37) * H + t * speed * 2.2) % H;
      var r = 2 + window.CARD.prand(i + 53) * 5;
      ctx.globalAlpha = 0.35 + 0.5 * window.CARD.prand(i + 71);
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  function drawLantern(ctx, x, y, s, theme, glow) {
    var rg = ctx.createRadialGradient(x, y, s * 0.2, x, y, s * 3.2);
    rg.addColorStop(0, theme.accent2); rg.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.globalAlpha = glow * 0.35; ctx.fillStyle = rg;
    ctx.beginPath(); ctx.arc(x, y, s * 3.2, 0, Math.PI * 2); ctx.fill();
    ctx.globalAlpha = glow;
    ctx.fillStyle = theme.accent2;
    ctx.beginPath(); ctx.ellipse(x, y, s * 0.78, s, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = theme.accent;
    ctx.fillRect(x - s * 0.42, y - s * 1.08, s * 0.84, s * 0.16);
    ctx.fillRect(x - s * 0.36, y + s * 0.94, s * 0.72, s * 0.16);
    ctx.fillRect(x - s * 0.06, y + s * 1.1, s * 0.12, s * 0.55);
    ctx.globalAlpha = 1;
  }

  function drawCard(ctx, g, theme, scale, alpha) {
    var w = g.cardW * scale, h = g.cardH * scale;
    var x = g.cx - w / 2, y = g.cy - h / 2;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.shadowColor = 'rgba(0,0,0,0.45)'; ctx.shadowBlur = 40;
    ctx.fillStyle = theme.paper;
    roundRect(ctx, x, y, w, h, 30 * scale); ctx.fill();
    ctx.shadowBlur = 0; ctx.shadowColor = 'rgba(0,0,0,0)';
    ctx.lineWidth = Math.max(3, 10 * scale); ctx.strokeStyle = theme.accent2;
    roundRect(ctx, x, y, w, h, 30 * scale); ctx.stroke();
    ctx.lineWidth = Math.max(1.5, 3 * scale); ctx.setLineDash([12 * scale, 9 * scale]);
    ctx.strokeStyle = theme.soft;
    roundRect(ctx, x + 22 * scale, y + 22 * scale, w - 44 * scale, h - 44 * scale, 18 * scale); ctx.stroke();
    ctx.setLineDash([]);
    // corner ornaments
    var c = 46 * scale;
    ctx.strokeStyle = theme.accent2; ctx.lineWidth = Math.max(2, 4 * scale);
    [[x + 40 * scale, y + 40 * scale, 1, 1], [x + w - 40 * scale, y + 40 * scale, -1, 1], [x + 40 * scale, y + h - 40 * scale, 1, -1], [x + w - 40 * scale, y + h - 40 * scale, -1, -1]].forEach(function (p) {
      ctx.beginPath(); ctx.moveTo(p[0], p[1] + p[3] * c); ctx.lineTo(p[0], p[1]); ctx.lineTo(p[0] + p[2] * c, p[1]); ctx.stroke();
      ctx.beginPath(); ctx.arc(p[0] + p[2] * 16 * scale, p[1] + p[3] * 16 * scale, 5 * scale, 0, Math.PI * 2); ctx.fillStyle = theme.accent2; ctx.fill();
    });
    ctx.restore();
  }

  function drawFirework(ctx, cx, cy, local, duration, theme, seed) {
    if (local < 0 || local > duration) return;
    var p = local / duration;
    var radius = window.CARD.ease(p) * Math.min(430, duration * 0.33);
    for (var i = 0; i < 54; i++) {
      var a = i / 54 * Math.PI * 2 + seed * 0.37;
      var sp = 0.55 + window.CARD.prand(i + seed) * 0.45;
      var r = radius * sp;
      var x = cx + Math.cos(a) * r;
      var y = cy + Math.sin(a) * r + p * p * 150;
      ctx.globalAlpha = Math.max(0, 1 - p) * (0.55 + 0.45 * window.CARD.prand(i + seed + 5));
      ctx.fillStyle = i % 3 === 0 ? theme.accent2 : (i % 3 === 1 ? theme.accent : theme.text);
      ctx.beginPath(); ctx.arc(x, y, 5 * (1 - p * 0.6), 0, Math.PI * 2); ctx.fill();
      ctx.globalAlpha *= 0.35;
      ctx.beginPath(); ctx.arc(cx + Math.cos(a) * r * 0.72, cy + Math.sin(a) * r * 0.72 + p * p * 90, 3, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  window.drawCardFrame = function (ctx, t, opt) {
    var C = window.CARD, W = opt.W, H = opt.H, theme = opt.theme, gr = opt.greeting, portrait = opt.portrait;
    var g = geo(W, H, portrait);
    var sc = C.sceneAt(t), local = t - sc.start, p = C.clamp(local / (sc.end - sc.start), 0, 1);
    drawBackground(ctx, W, H, theme, t);
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';

    if (sc.id === 'S01_SNOW_OPEN') {
      drawSnow(ctx, W, H, theme, t, 130);
      var a1 = C.clamp((local - 400) / 1500, 0, 1);
      ctx.globalAlpha = a1;
      ctx.fillStyle = theme.text;
      ctx.font = '700 ' + g.titleSize + 'px "Microsoft YaHei", "PingFang SC", serif';
      ctx.fillText(gr.title, g.cx, H * 0.42 - (1 - a1) * 30);
      ctx.globalAlpha = a1 * 0.9;
      ctx.font = g.small + 'px "Microsoft YaHei", sans-serif';
      ctx.fillStyle = theme.soft;
      ctx.fillText('A PROCEDURAL GREETING CARD · 30s', g.cx, H * 0.42 + g.titleSize * 0.95);
      ctx.globalAlpha = 1;
      return;
    }

    if (sc.id === 'S02_LANTERN_GLOW') {
      var fade = C.clamp(local / 500, 0, 1) * C.clamp((sc.end - t) / 500, 0, 1);
      for (var i = 0; i < 11; i++) {
        var bx = (i + 0.5) / 11 * W + Math.sin(local / 800 + i * 1.7) * 34;
        var by = H * 0.92 - (local * 0.05 + i * 47) * (0.55 + C.prand(i + 3) * 0.5) - C.prand(i + 17) * H * 0.25;
        drawLantern(ctx, bx, by, 34 + C.prand(i + 5) * 26, theme, fade * (0.55 + 0.45 * C.prand(i + 29)));
      }
      ctx.globalAlpha = fade; ctx.fillStyle = theme.text;
      ctx.font = '700 ' + (g.lineSize * 1.15) + 'px "Microsoft YaHei", serif';
      ctx.fillText('灯火可亲', g.cx, H * 0.16);
      ctx.globalAlpha = 1;
      return;
    }

    if (sc.id === 'S03_CARD_UNFOLD') {
      var ep = C.ease(C.clamp(local / 1700, 0, 1));
      var wScale = C.lerp(0.08, 1, ep);
      drawCard(ctx, g, theme, wScale, C.clamp(local / 300, 0, 1));
      drawSnow(ctx, W, H, theme, t, 40);
      return;
    }

    // scenes 4-8 keep the card visible
    var dim = 1;
    if (sc.id === 'S05_FIREWORKS') dim = 0.55;
    drawCard(ctx, g, theme, 1, 1);
    if (dim < 1) { ctx.fillStyle = 'rgba(0,0,0,' + (1 - dim) + ')'; ctx.fillRect(0, 0, W, H); }

    var titleY = g.cy - g.cardH * 0.27;
    var line1Y = g.cy - g.cardH * 0.04;
    var line2Y = g.cy + g.cardH * 0.13;
    var signY = g.cy + g.cardH * 0.30;

    ctx.fillStyle = theme.ink;
    ctx.font = '700 ' + (g.lineSize * 0.92) + 'px "Microsoft YaHei", serif';
    ctx.fillText(gr.title, g.cx, titleY);

    if (sc.id === 'S04_WISH_TYPING') {
      var n1 = Math.floor(C.clamp((local - 150) / 1700, 0, 1) * gr.line1.length);
      var n2 = Math.floor(C.clamp((local - 2300) / 1700, 0, 1) * gr.line2.length);
      ctx.font = g.lineSize + 'px "Microsoft YaHei", serif';
      ctx.fillText(gr.line1.slice(0, n1) + (n1 < gr.line1.length && Math.floor(local / 260) % 2 === 0 ? '▍' : ''), g.cx, line1Y);
      ctx.fillText(gr.line2.slice(0, n2) + (n2 >= gr.line2.length && Math.floor(local / 260) % 2 === 0 ? '▍' : ''), g.cx, line2Y);
      return;
    }

    if (sc.id === 'S05_FIREWORKS') {
      drawFirework(ctx, W * 0.3, H * 0.34, local - 150, 2100, theme, 3);
      drawFirework(ctx, W * 0.7, H * 0.3, local - 1500, 2000, theme, 11);
      drawFirework(ctx, W * 0.5, H * 0.42, local - 2900, 1700, theme, 19);
      ctx.fillStyle = theme.paper;
      ctx.globalAlpha = C.clamp(local / 500, 0, 1);
      ctx.font = g.lineSize + 'px "Microsoft YaHei", serif';
      ctx.fillText(gr.line1, g.cx, line1Y);
      ctx.fillText(gr.line2, g.cx, line2Y);
      ctx.globalAlpha = 1;
      return;
    }

    if (sc.id === 'S06_STAR_MESSAGE') {
      var k = C.clamp(local / 900, 0, 1);
      ctx.strokeStyle = theme.accent2; ctx.lineWidth = 3;
      ctx.globalAlpha = k * 0.9;
      ctx.beginPath();
      for (var s = 0; s < 7; s++) {
        var sx = g.cx + (C.prand(s + 90) - 0.5) * g.cardW * 0.72;
        var sy = g.cy - g.cardH * 0.33 + C.prand(s + 120) * g.cardH * 0.2;
        if (s === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
      }
      ctx.stroke();
      ctx.fillStyle = theme.accent2;
      for (var s2 = 0; s2 < 7; s2++) {
        var sx2 = g.cx + (C.prand(s2 + 90) - 0.5) * g.cardW * 0.72;
        var sy2 = g.cy - g.cardH * 0.33 + C.prand(s2 + 120) * g.cardH * 0.2;
        ctx.beginPath(); ctx.arc(sx2, sy2, 7, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;
      ctx.fillStyle = theme.ink;
      ctx.font = g.lineSize + 'px "Microsoft YaHei", serif';
      ctx.fillText(gr.line1, g.cx, line1Y);
      ctx.globalAlpha = k;
      ctx.font = '700 ' + g.lineSize + 'px "Microsoft YaHei", serif';
      ctx.fillStyle = theme.seal;
      ctx.fillText(gr.line2, g.cx, line2Y);
      ctx.globalAlpha = k * 0.95;
      ctx.font = g.signSize + 'px "Microsoft YaHei", serif';
      ctx.fillStyle = theme.ink;
      ctx.fillText(gr.sign, g.cx, signY);
      ctx.globalAlpha = 1;
      return;
    }

    // S07_SIGNATURE & S08_FINAL_HOLD
    ctx.fillStyle = theme.ink;
    ctx.font = g.lineSize + 'px "Microsoft YaHei", serif';
    ctx.fillText(gr.line1, g.cx, line1Y);
    ctx.fillText(gr.line2, g.cx, line2Y);
    ctx.font = g.signSize + 'px "Microsoft YaHei", serif';
    ctx.fillText(gr.sign, g.cx - g.cardW * 0.06, signY);
    var stampScale = 1, stampAlpha = 1;
    if (sc.id === 'S07_SIGNATURE') {
      var sp = C.clamp((local - 900) / 700, 0, 1);
      stampScale = C.lerp(1.9, 1, C.ease(sp));
      stampAlpha = C.clamp((local - 900) / 250, 0, 1);
    }
    var ss = 58 * stampScale;
    var sx3 = g.cx + g.cardW * 0.3, sy3 = signY;
    ctx.globalAlpha = stampAlpha;
    ctx.fillStyle = theme.seal;
    roundRect(ctx, sx3 - ss, sy3 - ss, ss * 2, ss * 2, 16); ctx.fill();
    ctx.fillStyle = '#fff6e0';
    ctx.font = '700 ' + (ss * 0.78) + 'px "Microsoft YaHei", serif';
    ctx.fillText(gr.seal, sx3, sy3 + 2);
    ctx.globalAlpha = 1;
    if (sc.id === 'S08_FINAL_HOLD') {
      var fo = C.clamp((local - 600) / 900, 0, 1);
      ctx.globalAlpha = fo * 0.92;
      ctx.fillStyle = theme.text;
      ctx.font = g.small + 'px "Microsoft YaHei", sans-serif';
      ctx.fillText('拾光贺卡 · 程序化生成 · ' + C.DURATION / 1000 + 's · ' + C.FPS + 'fps', g.cx, H * 0.9);
      ctx.globalAlpha = 1;
    }
  };
})();
