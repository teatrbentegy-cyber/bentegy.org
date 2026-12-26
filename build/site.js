(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hd = document.getElementById('hd');

  // шапка: ховається, коли читають униз, повертається, коли гортають угору; знак змінюється разом із розділом
  var mk = document.getElementById('mk'), zones = [].slice.call(document.querySelectorAll('[data-mk]')), y0 = 0;
  var hero = document.querySelector('.hero2');
  var onScroll = function () {
    var y = window.scrollY, k = hero ? window.innerHeight * 0.7 : 40, n = 'znak';
    hd.classList.toggle('s', y > k);
    if (Math.abs(y - y0) > 4) { hd.classList.toggle('h', y > k && y > y0); y0 = y; }
    zones.forEach(function (z) { var r = z.getBoundingClientRect(); if (r.top < window.innerHeight * 0.45 && r.bottom > 60) n = z.getAttribute('data-mk'); });
    if (mk && mk.getAttribute('src').indexOf('/' + n + '.svg') < 0) mk.src = '/brand/ch/' + n + '.svg';
  };
  if (hd) { window.addEventListener('scroll', onScroll, { passive: true }); onScroll(); }

  // перший екран: чотири вистави
  var hs = document.querySelectorAll('.hero2:not(.one) .hs'), ht = document.querySelectorAll('.hero2:not(.one) .ht'), hb = document.querySelectorAll('.hx button');
  if (hs.length > 1) {
    var c = 0, tm, box = document.querySelector('.hx');
    var go = function (i, hold) {
      c = (i + hs.length) % hs.length;
      [hs, ht].forEach(function (l) { [].forEach.call(l, function (el, j) { el.classList.toggle('on', j === c); }); });
      [].forEach.call(hb, function (el, j) { el.setAttribute('aria-current', j === c); });
      clearTimeout(tm); box.style.setProperty('--d8', hold ? '0s' : '8s');
      if (!hold && !reduce) tm = setTimeout(function () { go(c + 1); }, 8000);
    };
    [].forEach.call(hb, function (b, i) { b.addEventListener('click', function () { go(i, 1); }); });
    var x0 = 0;
    hero.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    hero.addEventListener('touchend', function (e) { var d = e.changedTouches[0].clientX - x0; if (Math.abs(d) > 45) go(c + (d < 0 ? 1 : -1), 1); });
    go(0);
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
  if (!get()) box.hidden = false;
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
      fetch(f.action, { method: 'POST', mode: 'no-cors', body: new URLSearchParams(new FormData(f)) }).then(function () {
        m.textContent = m.getAttribute('data-ok'); m.className = 'nlm ok'; m.hidden = false;
        f.querySelector('.nlr').hidden = true;
        f.querySelector('.nln').hidden = true;
        if (typeof window.gtag === 'function') gtag('event', 'newsletter_signup', { language: f.getAttribute('data-lang') || '' });
      }).catch(function () {
        m.textContent = m.getAttribute('data-err'); m.className = 'nlm err'; m.hidden = false; b.disabled = false;
      });
    });
  });
})();
