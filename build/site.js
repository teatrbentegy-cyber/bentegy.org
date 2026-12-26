(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hd = document.getElementById('hd');

  // шапка: ховається, коли читають униз, повертається, коли гортають угору
  var y0 = 0;
  var hero = document.querySelector('.hero2');
  var onScroll = function () {
    var y = window.scrollY, k = hero ? 60 : 40;
    hd.classList.toggle('s', y > k);
    if (Math.abs(y - y0) > 4) { hd.classList.toggle('h', y > (hero ? 24 : k) && y > y0); y0 = y; }
  };
  if (hd) { window.addEventListener('scroll', onScroll, { passive: true }); onScroll(); }

  // світло вистав: тло сторінки бере колір розділу, який зараз на екрані
  var lights = [].slice.call(document.querySelectorAll('main > [data-light], .slab[data-light], .prow[data-light]')), base = getComputedStyle(document.body).getPropertyValue('--k').trim(), heroLight = base, cur = '';
  var light = function () {
    var c = heroLight, h = window.innerHeight * 0.38;
    if (!lights.length) return;
    lights.forEach(function (l) { if (l.getBoundingClientRect().top < h) c = l.getAttribute('data-light') || c; });
    if (c !== cur) { cur = c; document.body.style.setProperty('--k', c); }
  };
  window.addEventListener('scroll', light, { passive: true });

  // перший екран: вистави міняє людина, сам він не гортається
  var hs = document.querySelectorAll('.hero2:not(.one) .hs'), ht = document.querySelectorAll('.hero2:not(.one) .ht'), hb = document.querySelectorAll('.hx button');
  if (hs.length > 1) {
    var c = 0;
    var go = function (i) {
      c = (i + hs.length) % hs.length;
      [hs, ht].forEach(function (l) { [].forEach.call(l, function (el, j) { el.classList.toggle('on', j === c); }); });
      [].forEach.call(hb, function (el, j) { el.setAttribute('aria-current', j === c); });
      hero.style.setProperty('--t', hs[c].getAttribute('data-tone') || '#a30f08'); hero.style.setProperty('--dk', hs[c].getAttribute('data-dark') || '#120d0b'); hero.setAttribute('data-s', c); document.dispatchEvent(new CustomEvent('bentegy:slide'));
      var b = hb[c]; if (b && b.parentNode.scrollWidth > b.parentNode.clientWidth) b.parentNode.scrollTo({ left: b.offsetLeft - 18, behavior: reduce ? 'auto' : 'smooth' });
    };
    [].forEach.call(hb, function (b, i) { b.addEventListener('click', function () { go(i); }); });
    var x0 = 0, y00 = 0;
    hero.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; y00 = e.touches[0].clientY; }, { passive: true });
    hero.addEventListener('touchend', function (e) { if (e.target.closest('.hx')) return; var t = e.changedTouches[0], d = t.clientX - x0; if (Math.abs(d) > 45 && Math.abs(d) > Math.abs(t.clientY - y00)) go(c + (d < 0 ? 1 : -1)); });
    // решта кадрів вантажиться, коли сторінка вже готова
    window.addEventListener('load', function () { setTimeout(function () { [].forEach.call(document.querySelectorAll('.hero2 img[loading]'), function (m) { m.loading = 'eager'; }); }, 600); });
  }
  light();

  // персонаж стежить за курсором, на телефоні за гортанням
  var pups = [].slice.call(document.querySelectorAll('.pup'));
  if (pups.length && !reduce) {
    var look = function (x, y) { pups.forEach(function (pup) { var r = pup.getBoundingClientRect(), a = x - (r.left + r.width / 2), b = y - (r.top + r.height / 2), d = Math.hypot(a, b) || 1, k = Math.min(1, d / 160); pup.style.transform = 'translate(' + (a / d * 9 * k).toFixed(1) + 'px,' + (b / d * 6 * k).toFixed(1) + 'px)'; }); };
    window.addEventListener('pointermove', function (e) { if (e.pointerType === 'mouse') look(e.clientX, e.clientY); }, { passive: true });
    if (window.matchMedia('(hover: none)').matches) window.addEventListener('scroll', function () { var f = document.querySelector('.nlr'), r = f && f.getBoundingClientRect(); if (r) look(r.left + r.width / 2 + Math.sin(window.scrollY / 60) * 140, r.top < window.innerHeight ? r.top : window.innerHeight); }, { passive: true });
  }

  // ПЕРСОНАЖ. Логотип устає, вітається, веде сторінкою, наприкінці кланяється й знову стає логотипом.
  // Малюнки: /brand/personazh/ruh.json (робить Графдизайн, тут їх не міняємо). На екрані він завжди один.
  var stg = [].slice.call(document.querySelectorAll('.stg'));
  if (stg.length) {
    var R = null, act = null, plan = [], pi = 0, t0 = 0, times = 0, lastHtml = '', run = !reduce, woke = false, mode = '', stopB = document.querySelector('.mstop');
    var KEY = { sidaie: 18, vkazuie: 2, kvytok: 2, klaniaietsia: 4, vitaietsia: 2, kvitka: 3, strybaie: 4, 'ne-znaie': 2, sumuie: 1 };
    var root = ('up' in document.documentElement.dataset ? document.documentElement.dataset.up : '/') + 'brand/personazh/ruh.json';
    var put = function (el, html) { if (html === lastHtml && el === act) return; el.firstElementChild.innerHTML = html; lastHtml = html; };
    var seq = function (n, o) { o = o || {}; var f = R[n].map(function (x) { return [x[0], o.fast ? Math.max(1, Math.min(x[1], 3)) : x[1]]; }); return { f: o.back ? f.reverse() : f, times: o.times || 1, loop: !!o.loop }; };
    var set = function (p) { plan = p; pi = 0; times = 0; t0 = performance.now(); };
    var bez = [].slice.call(document.querySelectorAll('[data-bez]'));
    // що він робить на цьому місці
    var plans = function (a) {
      if (a === 'hero') {
        var sl = document.querySelector('.hero2 .hs.on'), d = sl ? sl.getAttribute('data-act') : '';
        if (!d) { var p0 = woke ? [seq('sidaie', { fast: 1 })] : []; woke = false; return p0.concat([{ f: [R.sidaie[18]], loop: true }]); }
        var up = woke ? [] : [{ f: [[R.sidaie[18][0], 10]], times: 1 }, seq('sidaie', { back: 1, fast: 1 })]; woke = true;
        return up.concat(d === 'vkazuie' ? [seq('vkazuie', { times: 2 }), seq('ozyraietsia', { loop: 1 })] : [seq('vitaietsia', { times: 4 }), seq('ozyraietsia', { loop: 1 })]);
      }
      if (a === 'kinets') return [seq('klaniaietsia'), seq('sidaie'), { f: [R.sidaie[18]], loop: true }];
      return [seq(a, { loop: 1 })];
    };
    var stillPose = function (a) { return a === 'hero' || a === 'kinets' ? R.sidaie[18][0] : a === 'ide' ? '' : R[a][KEY[a] || 0][0]; };
    // Він не з'являється й не зникає посеред екрана: заходить від краю ногами й так само виходить.
    var ph = '', off = 0, side = 1, tw = 0, wx = -1e9, wt = 0, came = false, last = 0;
    var frameAt = function (f, ms) { var N = f.reduce(function (m, x) { return m + x[1]; }, 0), n = ms / 1000 * 12 % N, k = 0; while (n >= f[k][1]) { n -= f[k][1]; k++; } return f[k][0]; };
    var seen = function (el) { var r = el.getBoundingClientRect(), H = window.innerHeight; return Math.max(0, Math.min(r.bottom, H) - Math.max(r.top, 0)) / Math.min(r.height || 1, H); };
    // поруч із «Під уніформою» й «Між світом і душею» його немає
    var nearBez = function (lim) { var H = window.innerHeight; return bez.some(function (b) { var r = b.getBoundingClientRect(); return Math.min(r.bottom, H) - Math.max(r.top, 0) > H * lim; }); };
    var kind = function (el) { return el.classList.contains('hst0') ? 'hero' : el.getAttribute('data-a'); };
    var strict = function (el) { var k = kind(el); return k !== 'hero' && k !== 'kinets' && k !== 'ide'; };
    // смуга, якою він іде під час гортання: від краю до краю, поки вона піднімається екраном
    var lane = function (el) { var r = el.parentNode.getBoundingClientRect(), H = window.innerHeight, a = H - r.height * 0.55, z = H * 0.3 - r.height * 0.4; return (a - r.top) / (a - z); };
    var face = function (el, dir) { el.firstElementChild.style.transform = dir ? 'scaleX(' + dir + ')' : ''; };
    var clear = function () { if (!act) return; act.firstElementChild.innerHTML = ''; act.style.transform = ''; face(act, 0); if (kind(act) === 'hero' && hero) hero.classList.remove('live'); act = null; ph = ''; if (stopB) stopB.hidden = true; };
    var edge = function (el) { var fw = el.offsetWidth, b = el.getBoundingClientRect(), x = b.left - (parseFloat((el.style.transform.match(/-?[\d.]+/) || [0])[0]) || 0); return side > 0 ? window.innerWidth - x - fw * 0.1 : -(x + fw * 0.85); };
    var pick = function () {
      var best = null, bs = 0.45;
      stg.forEach(function (s) {
        var k = seen(s), a = kind(s);
        if (a === 'hero' ? k > 0.02 : a === 'ide' ? (reduce ? k > 0.3 : lane(s) > 0 && lane(s) < 1) : a === 'kinets' ? k > 0.12 : k > 0.45 && !nearBez(0.22)) { if (k > bs || !best) { bs = k; best = s; } }
      });
      return best;
    };
    var draw = function () {
      if (!R) return;
      var now = performance.now(), dt = Math.min(now - last, 120); last = now;
      if (act && (seen(act) <= 0 || (kind(act) === 'ide' && !reduce && (lane(act) <= 0 || lane(act) >= 1)))) clear();
      if (!act) {
        var s = pick(); if (!s) return;
        act = s; lastHtml = ''; mode = ''; wx = -1e9; var k0 = kind(act);
        if (k0 === 'hero' && hero) hero.classList.add('live');
        // кнопка є лише там, де рух триває: у фіналі він сам зупиняється, а кнопка закривала б суми внесків
        if (stopB) stopB.hidden = reduce || k0 === 'kinets';
        ph = 'do'; off = 0;
        if (strict(act) && !reduce && run) { ph = 'in'; side = act.getAttribute('data-side') === 'l' || (window.innerWidth <= 760 && act.classList.contains('spt')) ? -1 : 1; off = edge(act); tw = 0; }
      }
      var a = act.getAttribute('data-a'), fw = act.offsetWidth, st = 0.4 * fw; // st: шлях за один цикл ходи
      if (a === 'ide') {
        if (reduce) { put(act, R.stoit[0][0]); act.style.transform = 'translateX(6vw)'; return; }
        if (!run) { put(act, R.stoit[0][0]); return; }
        var x = -fw * 0.85 + (window.innerWidth + fw * 0.8) * Math.max(0, Math.min(1, lane(act)));
        if (Math.abs(x - wx) > 0.5) { face(act, x < wx && wx > -1e8 ? -1 : 0); wx = x; wt = now; put(act, R.ide[((Math.floor(x / st * 8) % 8) + 8) % 8][0]); }
        else if (now - wt > 650) { face(act, 0); put(act, frameAt(R.ozyraietsia, now - wt - 650)); } // людина спинилася: він теж, і озирається
        act.style.transform = 'translateX(' + x.toFixed(1) + 'px)';
        return;
      }
      if (reduce) { put(act, stillPose(a)); return; }
      if (!run) return;
      if (strict(act)) {
        if (ph !== 'out' && nearBez(0.34)) { ph = 'out'; tw = 0; }
        if (ph === 'out' && !nearBez(0.22)) { ph = 'in'; tw = 0; }
        if (ph === 'in' || ph === 'out') {
          tw += dt; var v = fw * 1.05 * dt / 1000, to = ph === 'in' ? 0 : edge(act), d = to - off;
          face(act, d < 0 ? -1 : 1);
          if (Math.abs(d) <= v) { off = to; if (ph === 'out') { act.firstElementChild.innerHTML = ''; lastHtml = ''; act.style.transform = ''; ph = 'gone'; if (stopB) stopB.hidden = true; return; } ph = 'do'; mode = ''; act.style.transform = ''; face(act, 0); }
          else { off += d < 0 ? -v : v; act.style.transform = 'translateX(' + off.toFixed(1) + 'px)'; put(act, R.ide[Math.floor(tw / 1000 * 1.05 / 0.4 * 8) % 8][0]); return; }
        }
        if (ph === 'gone') { if (nearBez(0.22)) return; ph = 'in'; off = edge(act); tw = 0; if (stopB) stopB.hidden = false; return; }
      }
      if (a === 'kinets' && !came) {
        var kr = act.getBoundingClientRect(), kq = Math.max(0, Math.min(1, (window.innerHeight - kr.top - kr.height * 0.12) / (kr.height * 0.75))), kx = -(1 - kq) * (fw + 40);
        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) kq = 1;
        if (kq < 1) {
          if (Math.abs(kx - wx) > 0.5) { face(act, kx < wx && wx > -1e8 ? -1 : 0); wx = kx; wt = now; put(act, R.ide[Math.floor(-kx / st * 8) % 8 ? 8 - Math.floor(-kx / st * 8) % 8 : 0][0]); }
          else if (now - wt > 650) { face(act, 0); put(act, frameAt(R.ozyraietsia, now - wt - 650)); }
          act.style.transform = 'translateX(' + kx.toFixed(1) + 'px)'; return;
        }
        came = true; act.style.transform = ''; face(act, 0);
      }
      if (mode !== a) { mode = a; set(plans(a)); }
      for (var g = 0; g < 9; g++) {
        var p = plan[pi], n = (now - t0) / 1000 * 12, N = p.f.reduce(function (m, f) { return m + f[1]; }, 0);
        if (p.loop) n %= N;
        if (n < N) { var k = 0; while (n >= p.f[k][1]) { n -= p.f[k][1]; k++; } put(act, p.f[k][0]); return; }
        t0 += N / 12 * 1000; if (++times >= p.times) { times = 0; pi = Math.min(pi + 1, plan.length - 1); }
      }
    };
    document.addEventListener('bentegy:slide', function () { mode = ''; draw(); });
    var startP = function () {
      fetch(root).then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (d) {
        R = d; stg.forEach(function (x) { x.firstElementChild.innerHTML = ''; }); draw();
        window.addEventListener('scroll', function () { requestAnimationFrame(draw); }, { passive: true }); window.addEventListener('resize', draw);
        if (!reduce) { setInterval(function () { if (!document.hidden) draw(); }, 1000 / 30); }
      }).catch(function () { document.documentElement.classList.add('bezruhu'); });
    };
    if (document.readyState === 'complete') setTimeout(startP, 300); else window.addEventListener('load', function () { setTimeout(startP, 300); });
    if (stopB) stopB.addEventListener('click', function () {
      run = !run; stopB.setAttribute('aria-pressed', String(!run)); stopB.textContent = stopB.getAttribute(run ? 'data-off' : 'data-on'); mode = '';
      if (!run && act && act.getAttribute('data-a') !== 'ide') { if (ph === 'in' || ph === 'out') { ph = 'do'; off = 0; } act.style.transform = ''; face(act, 0); put(act, stillPose(act.getAttribute('data-a'))); if (act.getAttribute('data-a') === 'hero') woke = false; }
    });
  }

  // меню телефона: Escape закриває, сторінка під ним недоступна з клавіатури
  var bg = document.querySelector('.burger');
  if (bg) {
    bg.addEventListener('toggle', function () { ['main', 'footer'].forEach(function (q) { var el = document.querySelector(q); if (el) el.inert = bg.open; }); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && bg.open) { bg.open = false; bg.querySelector('summary').focus(); } });
  }

  // «Нове»: усе, що з'явилося після попереднього дня, коли людина заходила (зберігається лише в її браузері)
  try {
    var today = new Date().toISOString().slice(0, 10), v = JSON.parse(localStorage.getItem('bentegy-visit') || '{}');
    if (v.last !== today) { v = { prev: v.last || '', last: today }; localStorage.setItem('bentegy-visit', JSON.stringify(v)); }
    if (v.prev) [].forEach.call(document.querySelectorAll('time[data-new]'), function (t) {
      if (t.getAttribute('datetime') > v.prev) { var b = document.createElement('span'); b.className = 'fr'; b.textContent = t.getAttribute('data-new') + ', '; t.insertBefore(b, t.firstChild); }
    });
  } catch (e) {}

  // «Підтримати»: сума, обрана внизу іншої сторінки
  var m = /[?&]sum=(\d+)/.exec(location.search), chip = m && document.querySelector('.give .amc[data-v="' + m[1] + '"]');
  if (chip) chip.click();

  // close mobile menu on navigation
  document.querySelectorAll('.burger .panel a').forEach(function (a) {
    a.addEventListener('click', function () { var d = a.closest('details'); if (d) d.removeAttribute('open'); });
  });
})();

// copy boilerplate texts
document.querySelectorAll('button.copy').forEach(function (b) {
  b.addEventListener('click', function () {
    var el = document.getElementById(b.getAttribute('data-copy'));
    if (!el || !navigator.clipboard) return;
    navigator.clipboard.writeText(el.innerText.trim()).then(function () {
      var t = b.textContent; b.textContent = b.getAttribute('data-done'); b.classList.add('ok');
      setTimeout(function () { b.textContent = t; b.classList.remove('ok'); }, 1800);
    });
  });
});

// GA4 conversion events (active only when a GA4 ID is set in the admin)
document.addEventListener('click', function (ev) {
  var a = ev.target.closest && ev.target.closest('a[href]');
  if (!a || typeof window.gtag !== 'function') return;
  var h = a.getAttribute('href') || '';
  if (h.indexOf('mailto:') === 0) {
    var addr = h.slice(7).split('?')[0];
    gtag('event', 'email_click', { address: addr.split('@')[0], email: addr });
  } else if (/wayforpay\.com\/donate/.test(h)) {
    var _am = parseFloat(a.getAttribute('data-amount') || '');
    gtag('event', 'donate_click', _am ? { link_url: h, value: _am, currency: a.getAttribute('data-cur') || 'EUR' } : { link_url: h });
    if (window.BENTEGY_ADS && window.BENTEGY_ADS.donate) gtag('event', 'conversion', { send_to: window.BENTEGY_ADS.donate });
  } else if (a.getAttribute('data-provider') || /wayforpay\.com\/payment|concert\.ua/.test(h)) {
    var pr = a.getAttribute('data-provider') || (/concert\.ua/.test(h) ? 'concertua' : 'wayforpay');
    gtag('event', 'ticket_click', { provider: pr, show: a.getAttribute('data-show') || '', show_date: a.getAttribute('data-date') || '', link_url: h });
    if (window.BENTEGY_ADS) gtag('event', 'conversion', { send_to: window.BENTEGY_ADS.ticket });
  } else if (/t\.me\//.test(h) || /instagram\.com/.test(h)) {
    gtag('event', 'social_click', { network: /t\.me/.test(h) ? 'telegram' : 'instagram', link_url: h });
  }
});

// analytics consent banner
(function () {
  var box = document.getElementById('cookie');
  if (!box) return;
  var get = function () { try { return localStorage.getItem('bentegy-consent'); } catch (e) { return null; } };
  var set = function (v) { try { localStorage.setItem('bentegy-consent', v); } catch (e) {} };
  // показуємо після першого гортання (або за 12 секунд), щоб плашка не закривала перший екран
  if (!get()) {
    var open = function () { window.removeEventListener('scroll', onS); clearTimeout(tm); if (!get()) box.hidden = false; };
    var onS = function () { if (window.scrollY > 160) open(); };
    var tm = setTimeout(open, 12000);
    window.addEventListener('scroll', onS, { passive: true });
  }
  box.addEventListener('click', function (ev) {
    var b = ev.target.closest('[data-consent]');
    if (!b) return;
    var v = b.getAttribute('data-consent');
    set(v);
    var g = v === 'yes' ? 'granted' : 'denied';
    if (typeof window.gtag === 'function') gtag('consent', 'update', { analytics_storage: g, ad_storage: g, ad_user_data: g });
    box.hidden = true;
  });
  document.querySelectorAll('a[href="#cookie"]').forEach(function (a) {
    a.addEventListener('click', function (ev) { ev.preventDefault(); box.hidden = false; });
  });
})();

// text pages: silent clips play only while they are on screen; with reduced motion they get controls instead
(function () {
  var vids = [].slice.call(document.querySelectorAll('video[data-inview]'));
  if (!vids.length) return;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) { vids.forEach(function (v) { v.controls = true; }); return; }
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (en) {
      var v = en.target;
      if (en.isIntersecting) { var p = v.play(); if (p && p.catch) p.catch(function () { v.controls = true; }); }
      else v.pause();
    });
  }, { threshold: 0.25 });
  vids.forEach(function (v) { io.observe(v); });
})();

// newsletter (Brevo double opt-in): post in the background and show the message in place.
// Without JS the form posts to Brevo directly. GA4 gets "newsletter_signup" (consent mode applies).
(function () {
  var forms = document.querySelectorAll('form.nlf');
  if (!forms.length || !window.fetch || !window.URLSearchParams || !window.FormData) return;
  [].forEach.call(forms, function (f) {
    f.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var inp = f.querySelector('input[name="EMAIL"]'), b = f.querySelector('button[type="submit"]'),
          m = f.querySelector('.nlm'), hp = f.querySelector('input[name="email_address_check"]');
      if (!inp.checkValidity()) { if (inp.reportValidity) inp.reportValidity(); return; }
      if (hp && hp.value) return;
      b.disabled = true;
      // Brevo відповідає, чи прийнято адресу. Якщо відповідь прочитати не можна, форма йде звичайним шляхом: результат покаже сама Brevo.
      fetch(f.action + (f.action.indexOf('?') < 0 ? '?' : '&') + 'isAjax=1', { method: 'POST', body: new FormData(f) }).then(function (r) {
        return r.json().catch(function () { return { success: r.ok }; });
      }).then(function (d) {
        b.disabled = false; m.hidden = false; m.tabIndex = -1;
        if (!d || !d.success) { m.textContent = m.getAttribute('data-err'); m.className = 'nlm err'; m.focus(); return; }
        m.textContent = m.getAttribute('data-ok'); m.className = 'nlm ok';
        f.querySelector('.nlr').hidden = true; f.querySelector('.nln').hidden = true; m.focus();
        if (typeof window.gtag === 'function') gtag('event', 'newsletter_signup', { language: f.getAttribute('data-lang') || '' });
      }).catch(function () { b.disabled = false; f.submit(); });
    });
  });
})();
