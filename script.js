(function () {
  document.documentElement.classList.remove("no-js");
  var nav = document.querySelector('.nav');
  var burger = document.querySelector('.burger');
  var links = document.querySelector('.links');

  // Sticky nav background on scroll
  function onScroll() { nav.classList.toggle('scrolled', window.scrollY > 10); }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Mobile menu
  function setMenu(open) {
    links.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  burger.addEventListener('click', function () { setMenu(!links.classList.contains('open')); });
  links.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });

  // Reveal on scroll
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  // Card spotlight follows the pointer
  document.querySelectorAll('.card').forEach(function (card) {
    card.addEventListener('pointermove', function (e) {
      var r = card.getBoundingClientRect();
      card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      card.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  });

  // Contact form: compose an email (no backend needed)
  var form = document.getElementById('contact-form');
  var note = document.getElementById('form-note');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var bad = [];
    ['name', 'email', 'message'].forEach(function (n) {
      var f = form.elements[n];
      var ok = f.value.trim() !== '' && (n !== 'email' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value.trim()));
      f.classList.toggle('invalid', !ok);
      f.setAttribute('aria-invalid', String(!ok));
      if (!ok) bad.push(f);
    });
    if (bad.length) {
      note.textContent = 'Please fill in your name, a valid email and a short message.';
      note.classList.add('error');
      bad[0].focus();
      return;
    }
    note.classList.remove('error');
    var v = function (n) { return form.elements[n].value.trim(); };
    var subject = 'Project enquiry: ' + v('service') + ' (' + v('name') + ')';
    var body = v('message') + '\n\n' + v('name') + '\n' + v('email');
    window.location.href = 'mailto:hello@webitlabs.eu?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    note.textContent = 'Your email app should open now. If it does not, write to hello@webitlabs.eu.';
  });

  document.getElementById('year').textContent = new Date().getFullYear();
})();

// Animated network background
(function () {
  var c = document.getElementById('net');
  if (!c || !c.getContext) return;
  var ctx = c.getContext('2d');
  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var dpr = Math.min(window.devicePixelRatio || 1, 2);
  var w, h, pts = [], mouse = { x: -999, y: -999 }, raf;
  var LINK = 140;

  function size() {
    w = c.clientWidth; h = c.clientHeight;
    c.width = w * dpr; c.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var n = Math.round(Math.min(90, (w * h) / 16000));
    pts = [];
    for (var i = 0; i < n; i++) {
      pts.push({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35, r: Math.random() * 1.6 + .8 });
    }
  }

  function frame() {
    ctx.clearRect(0, 0, w, h);
    for (var i = 0; i < pts.length; i++) {
      var p = pts[i];
      if (!still) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        var mx = mouse.x - p.x, my = mouse.y - p.y, md = mx * mx + my * my;
        if (md < 160 * 160) { p.x += mx * .004; p.y += my * .004; }
      }
      for (var j = i + 1; j < pts.length; j++) {
        var q = pts[j], dx = p.x - q.x, dy = p.y - q.y, d = Math.sqrt(dx * dx + dy * dy);
        if (d < LINK) {
          ctx.strokeStyle = 'rgba(150, 170, 255,' + (0.22 * (1 - d / LINK)) + ')';
          ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
        }
      }
      ctx.fillStyle = i % 3 ? 'rgba(167, 139, 250, .75)' : 'rgba(34, 211, 238, .85)';
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
    }
    if (!still) raf = requestAnimationFrame(frame);
  }

  size(); frame();
  var t;
  window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(function () { size(); if (still) frame(); }, 150); });
  window.addEventListener('pointermove', function (e) { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });
  document.addEventListener('visibilitychange', function () {
    if (still) return;
    if (document.hidden) cancelAnimationFrame(raf); else raf = requestAnimationFrame(frame);
  });
})();
