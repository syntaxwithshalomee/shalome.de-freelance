/* Shalome Zivanai portfolio: interactions and 3D effects.
   Loaded from a file (not inline) so the Content-Security-Policy can forbid inline scripts. */
(function () {
  'use strict';

  var root = document.documentElement;
  root.classList.add('js');

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  document.addEventListener('DOMContentLoaded', function () {
    initMenu();
    initCopy();
    initReveal();
    initTilt();
    initForm();
    initNetwork();
  });

  /* ---------- mobile menu ---------- */
  function initMenu() {
    var nav = document.getElementById('nav');
    var btn = document.getElementById('menuBtn');
    if (!nav || !btn) return;
    function set(open) {
      nav.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    }
    btn.addEventListener('click', function () { set(!nav.classList.contains('open')); });
    nav.addEventListener('click', function (e) { if (e.target.closest('ul a')) set(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
  }

  /* ---------- copy request template ---------- */
  function initCopy() {
    var btn = document.getElementById('copyTpl');
    var src = document.getElementById('tpl');
    var toast = document.getElementById('toastTpl');
    if (!btn || !src || !toast) return;
    var timer;
    function msg(t) {
      toast.textContent = t;
      clearTimeout(timer);
      timer = setTimeout(function () { toast.textContent = ''; }, 2500);
    }
    function fallback() {
      try {
        var r = document.createRange(); r.selectNodeContents(src);
        var s = window.getSelection(); s.removeAllRanges(); s.addRange(r);
      } catch (e) { /* ignore */ }
      msg('Selected. Press Ctrl+C or Cmd+C to copy.');
    }
    btn.addEventListener('click', function () {
      try {
        navigator.clipboard.writeText(src.textContent).then(function () { msg('Copied.'); }, fallback);
      } catch (e) { fallback(); }
    });
  }

  /* ---------- reveal on scroll ---------- */
  function initReveal() {
    var els = document.querySelectorAll('.reveal');
    if (reduceMotion || !('IntersectionObserver' in window)) {
      els.forEach(function (el) { el.classList.add('in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------- 3D tilt on hover ---------- */
  function initTilt() {
    if (reduceMotion || !finePointer) return;
    document.querySelectorAll('[data-tilt]').forEach(function (el) {
      var max = parseFloat(el.getAttribute('data-tilt')) || 8;
      var raf = 0;
      el.addEventListener('pointerenter', function () { el.classList.add('active'); });
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5;
        var y = (e.clientY - r.top) / r.height - 0.5;
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(function () {
          el.style.setProperty('--rx', (-y * max).toFixed(2) + 'deg');
          el.style.setProperty('--ry', (x * max).toFixed(2) + 'deg');
          el.style.setProperty('--mx', ((x + 0.5) * 100).toFixed(1) + '%');
          el.style.setProperty('--my', ((y + 0.5) * 100).toFixed(1) + '%');
        });
      });
      el.addEventListener('pointerleave', function () {
        cancelAnimationFrame(raf);
        el.classList.remove('active');
        el.style.setProperty('--rx', '0deg');
        el.style.setProperty('--ry', '0deg');
      });
    });
  }

  /* ---------- contact form (FormSubmit, no page reload) ---------- */
  function initForm() {
    var form = document.getElementById('contactForm');
    var status = document.getElementById('formStatus');
    if (!form || !status || !window.fetch) return; // falls back to a normal form post
    var btn = form.querySelector('button[type="submit"]');
    var label = btn.textContent;

    function showError() {
      status.textContent = 'Sorry, that did not send. Please email me directly at ';
      var a = document.createElement('a');
      a.href = 'mailto:smukombi@gmail.com';
      a.textContent = 'smukombi@gmail.com';
      status.appendChild(a);
      status.appendChild(document.createTextNode('.'));
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (form.elements._honey && form.elements._honey.value) return; // spam bot
      var data = {};
      new FormData(form).forEach(function (v, k) { if (k !== '_next') data[k] = String(v).trim(); });
      btn.disabled = true;
      btn.textContent = 'Sending…';
      status.textContent = '';
      fetch(form.getAttribute('data-ajax'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(data)
      })
        .then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j }; }); })
        .then(function (res) {
          if (res.ok && String(res.j.success) === 'true') {
            form.reset();
            status.textContent = 'Thank you! Your message is on its way. I will reply within one working day.';
          } else {
            showError();
          }
        })
        .catch(showError)
        .then(function () { btn.disabled = false; btn.textContent = label; });
    });
  }

  /* ---------- 3D rotating secure-network globe ---------- */
  function initNetwork() {
    var cv = document.getElementById('net');
    if (!cv || !cv.getContext) return;
    var ctx = cv.getContext('2d');

    var N = 96, pts = [], adj = [], edges = [], packets = [], bursts = [];
    var golden = Math.PI * (3 - Math.sqrt(5));
    var i, j;
    for (i = 0; i < N; i++) {
      var y = 1 - (i / (N - 1)) * 2, rad = Math.sqrt(1 - y * y), t = golden * i;
      pts.push([Math.cos(t) * rad, y, Math.sin(t) * rad]);
      adj.push([]);
    }
    var seen = {};
    for (i = 0; i < N; i++) {
      var d = [];
      for (j = 0; j < N; j++) {
        if (j === i) continue;
        var a = pts[i], b = pts[j];
        d.push([(a[0] - b[0]) * (a[0] - b[0]) + (a[1] - b[1]) * (a[1] - b[1]) + (a[2] - b[2]) * (a[2] - b[2]), j]);
      }
      d.sort(function (p, q) { return p[0] - q[0]; });
      for (var k = 0; k < 3; k++) {
        var n = d[k][1], key = Math.min(i, n) + '-' + Math.max(i, n);
        if (seen[key]) continue;
        seen[key] = 1;
        edges.push([i, n]);
        adj[i].push(n); adj[n].push(i);
      }
    }

    var W = 0, H = 0, dpr = 1, rotY = 0, rotX = -0.35, tiltX = 0, tiltY = 0, aimX = 0, aimY = 0;
    var proj = new Array(N);

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = cv.clientWidth; H = cv.clientHeight;
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reduceMotion) draw(0);
    }

    function project(p, out) {
      var cy = Math.cos(rotY + tiltY), sy = Math.sin(rotY + tiltY);
      var cx = Math.cos(rotX + tiltX), sx = Math.sin(rotX + tiltX);
      var x = p[0] * cy - p[2] * sy, z = p[0] * sy + p[2] * cy;
      var y2 = p[1] * cx - z * sx, z2 = p[1] * sx + z * cx;
      var R = Math.min(W, H) * 0.42, s = 2.8 / (2.8 - z2);
      out = out || {};
      out.x = W / 2 + x * R * s; out.y = H / 2 + y2 * R * s; out.z = z2; out.s = s;
      return out;
    }

    function lerp3(a, b, t) {
      var p = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
      var l = Math.sqrt(p[0] * p[0] + p[1] * p[1] + p[2] * p[2]) || 1; // keep on sphere surface
      return [p[0] / l, p[1] / l, p[2] / l];
    }

    function spawn() {
      var from = (Math.random() * N) | 0, nb = adj[from];
      packets.push({ a: from, b: nb[(Math.random() * nb.length) | 0], t: 0, v: 0.006 + Math.random() * 0.008, threat: Math.random() < 0.18, hops: 0 });
    }
    for (i = 0; i < 12; i++) { spawn(); packets[i].t = Math.random(); }

    function draw(dt) {
      ctx.clearRect(0, 0, W, H);
      var R = Math.min(W, H) * 0.42;
      for (i = 0; i < N; i++) proj[i] = project(pts[i], proj[i]);

      // shield rings
      ctx.save();
      ctx.translate(W / 2, H / 2);
      for (var r = 0; r < 2; r++) {
        ctx.beginPath();
        ctx.ellipse(0, 0, R * (1.12 + r * 0.1), R * (0.32 + r * 0.05), (r ? -0.5 : 0.35) + rotY * 0.3, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(124,58,237,' + (r ? 0.12 : 0.2) + ')';
        ctx.lineWidth = 1.2;
        ctx.setLineDash(r ? [3, 7] : []);
        ctx.stroke();
      }
      ctx.restore();
      ctx.setLineDash([]);

      // edges
      ctx.lineWidth = 1;
      for (i = 0; i < edges.length; i++) {
        var p = proj[edges[i][0]], q = proj[edges[i][1]], depth = ((p.z + q.z) / 2 + 1) / 2;
        ctx.strokeStyle = 'rgba(124,58,237,' + (0.05 + depth * 0.28).toFixed(3) + ')';
        ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
      }
      // nodes
      for (i = 0; i < N; i++) {
        var pn = proj[i], dn = (pn.z + 1) / 2;
        ctx.fillStyle = 'rgba(101,39,214,' + (0.18 + dn * 0.7).toFixed(3) + ')';
        ctx.beginPath(); ctx.arc(pn.x, pn.y, 1 + dn * 2.2, 0, Math.PI * 2); ctx.fill();
      }

      // packets
      for (i = packets.length - 1; i >= 0; i--) {
        var k = packets[i];
        k.t += k.v * dt;
        if (k.threat && k.t > 0.55) { // blocked by the "firewall"
          bursts.push({ p: lerp3(pts[k.a], pts[k.b], 0.55), life: 1 });
          packets.splice(i, 1); spawn(); continue;
        }
        if (k.t >= 1) {
          k.hops++;
          if (k.hops > 6) { packets.splice(i, 1); spawn(); continue; }
          var nb = adj[k.b]; k.a = k.b; k.b = nb[(Math.random() * nb.length) | 0]; k.t = 0;
        }
        var pp = project(lerp3(pts[k.a], pts[k.b], k.t)), dp = (pp.z + 1) / 2;
        var col = k.threat ? '229,72,77' : '155,109,255';
        ctx.fillStyle = 'rgba(' + col + ',' + (0.35 + dp * 0.65).toFixed(3) + ')';
        ctx.shadowColor = 'rgba(' + col + ',.9)'; ctx.shadowBlur = 10;
        ctx.beginPath(); ctx.arc(pp.x, pp.y, 2 + dp * 2, 0, Math.PI * 2); ctx.fill();
        ctx.shadowBlur = 0;
      }

      // "threat blocked" bursts
      for (i = bursts.length - 1; i >= 0; i--) {
        var bz = bursts[i];
        bz.life -= 0.02 * dt;
        if (bz.life <= 0) { bursts.splice(i, 1); continue; }
        var bp = project(bz.p);
        ctx.strokeStyle = 'rgba(31,157,107,' + bz.life.toFixed(3) + ')';
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(bp.x, bp.y, 4 + (1 - bz.life) * 22, 0, Math.PI * 2); ctx.stroke();
      }
    }

    resize();
    if (window.ResizeObserver) new ResizeObserver(resize).observe(cv);
    else window.addEventListener('resize', resize);
    if (reduceMotion) { draw(0); return; }

    if (finePointer) {
      window.addEventListener('pointermove', function (e) {
        aimY = (e.clientX / window.innerWidth - 0.5) * 0.7;
        aimX = (e.clientY / window.innerHeight - 0.5) * 0.4;
      }, { passive: true });
    }

    var onScreen = true, last = 0, rafId = 0;
    function frame(now) {
      var dt = last ? Math.min((now - last) / 16.67, 3) : 1;
      last = now;
      rotY += 0.0022 * dt;
      tiltX += (aimX - tiltX) * 0.05; tiltY += (aimY - tiltY) * 0.05;
      draw(dt);
      rafId = requestAnimationFrame(frame);
    }
    function start() { if (!rafId && onScreen && !document.hidden) { last = 0; rafId = requestAnimationFrame(frame); } }
    function stop() { cancelAnimationFrame(rafId); rafId = 0; }
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) { onScreen = es[0].isIntersecting; onScreen ? start() : stop(); }).observe(cv);
    }
    document.addEventListener('visibilitychange', function () { document.hidden ? stop() : start(); });
    start();
  }
})();
