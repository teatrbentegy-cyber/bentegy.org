(function () {
  var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var tel = window.matchMedia('(max-width: 900px)'), hover = window.matchMedia('(hover: hover)').matches;
  var $ = function (i) { return document.getElementById(i); }, all = function (q, r) { return [].slice.call((r || document).querySelectorAll(q)); };
  var wait = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
  var seen = function (el, f, th, rm) { if (!el) return; var o = new IntersectionObserver(function (e) { if (e[e.length - 1].isIntersecting) { o.disconnect(); f(); } }, { threshold: th || 0, rootMargin: rm || '0px' }); o.observe(el); };

  // Шапка бере колір розділу, над яким стоїть (клас lt: папір).
  var hd = $('hd');
  if (hd) {
    var lts = all('main .lt'), tk = 0;
    var tone = function () {
      tk = 0; var y = hd.offsetHeight, c = false, b = document.querySelector('.nbur');
      lts.forEach(function (s) { var r = s.getBoundingClientRect(); if (r.height && r.top <= y + 1 && r.bottom > y / 2) c = true; });
      if (b && b.open) c = true;
      hd.style.setProperty('--hbg', c ? '#f4f0ec' : '#0a0a0a'); hd.style.setProperty('--hfg', c ? '#0a0a0a' : '#f2f1ee');
    };
    window.addEventListener('scroll', function () { tk = tk || requestAnimationFrame(tone); }, { passive: true }); window.addEventListener('resize', tone);
    all('.nbur').forEach(function (b) { b.addEventListener('toggle', tone); }); tone();
  }

  // Очі логотипа дивляться на курсор, а на телефоні за гортанням. Малюнок той самий, рухаються лише зіниці.
  if (!calm) {
    var ex = innerWidth / 2, ey = innerHeight / 2, et = 0, last = 0;
    var look = function () {
      et = 0; all('svg.ochi').forEach(function (s) {
        var r = s.getBoundingClientRect(); if (!r.width || r.bottom < 0 || r.top > innerHeight) return;
        var a = ex - (r.left + r.width * .42), b = ey - (r.top + r.height * .4), d = Math.hypot(a, b) || 1, k = Math.min(1, d / 160);
        all('.oko', s).forEach(function (o) { o.setAttribute('transform', 'translate(' + (a / d * k * 14).toFixed(1) + ' ' + (b / d * k * 6).toFixed(1) + ')'); });
      });
    };
    var ask = function () { et = et || requestAnimationFrame(look); };
    addEventListener('pointermove', function (e) { ex = e.clientX; ey = e.clientY; ask(); }, { passive: true });
    if (!hover) addEventListener('scroll', function () { ex = innerWidth / 2 + Math.sin(scrollY / 170) * 400; ey = scrollY > last ? innerHeight * 1.4 : -200; last = scrollY; ask(); }, { passive: true });
  }

  // ПЕРСОНАЖ. Рухи малює Графдизайн: /brand/personazh/ruh.json (тут їх не міняємо). Він відповідає на дію людини й завмирає.
  var places = all('.stg, .vin');
  if (places.length) {
    var KEY = { kvytok: 2, kvitka: 3, klaniaietsia: 4, strybaie: 4, vitaietsia: 2, 'ne-znaie': 2, sumuie: 1, vkazuie: 2 };
    var data = null, load = function () { return data = data || fetch('/brand/personazh/ruh.json').then(function (r) { if (!r.ok) throw 0; return r.json(); }); };
    var hour = new Date().getHours(), night = hour > 22 || hour < 6; // уночі за годинником відвідувача він дрімає
    var actor = function (el) {
      var s = el.querySelector('svg'), run = 0;
      return {
        play: function (name, o) {
          o = o || {}; var id = ++run;
          return load().then(async function (R) {
            var f = R[name]; s.classList.remove('ochi'); if (o.back) f = f.slice().reverse();
            if (calm) { s.innerHTML = f[KEY[name] || 0][0]; return true; }
            for (var n = 0; n < (o.times || 1); n++) for (var q = 0; q < f.length; q++) { if (id !== run) return false; s.innerHTML = f[q][0]; await wait(f[q][1] * 1000 / 12); }
            return id === run;
          }).catch(function () { return false; });
        },
        still: function (name, i) { var id = ++run; return load().then(function (R) { if (id !== run) return; s.classList.remove('ochi'); s.innerHTML = R[name][i == null ? KEY[name] || 0 : i][0]; }).catch(function () {}); },
        sit: function () { run++; s.innerHTML = MARK; s.classList.add('ochi'); }
      };
    };
    var lg = document.querySelector('.nlg svg'), MARK = lg ? lg.innerHTML : '';
    var roles = {
      // «Хто ми такі»: доходиш до нього, і він сідає в логотип; торкнешся: устає, відповідає, сідає
      lohotyp: function (el, A) {
        var acts = ['vitaietsia', 'ne-znaie', 'klaniaietsia', 'obert', 'strybaie'], n = 0, busy = true;
        var rest = function () { return night ? A.still('sidaie', 10) : A.sit(); };
        A.still(night ? 'sidaie' : 'stoit', night ? 10 : 0);
        seen(el, async function () { if (!night && !calm) await A.play('sidaie'); rest(); busy = false; }, .6);
        el.addEventListener('click', async function () { if (busy) return; busy = true; if (!calm) await A.play('sidaie', { back: true }); await A.play(acts[n++ % acts.length], { times: calm ? 1 : 2 }); if (calm) await wait(1200); else await A.play('sidaie'); rest(); busy = false; });
      },
      // список вистав: сидить на лінії, схоплюється, коли дивляться на сусідні рядки
      spysok: function (el, A) {
        var sit = function () { return A.still('sidaie', night ? 10 : 12); }; sit();
        all('.nvy[data-skik]').forEach(function (v) { v.addEventListener('pointerenter', function () { A.play('strybaie', { times: 2 }).then(function (ok) { if (ok) sit(); }); }); });
      },
      // біля Павла: озирається, читає, поки людина обирає текст
      chytach: function (el, A) {
        var read = function () { return A.play('chytaie').then(function (ok) { if (ok) A.still('chytaie'); }); }; A.still('stoit');
        seen(el, async function () { if (await A.play('ozyraietsia')) read(); }, .8);
        all('.npk .nrw').forEach(function (r) { r.addEventListener('pointerenter', read); r.addEventListener('focus', read); });
      },
      kvytkar: function (el, A) { A.still('kvytok'); var g = function () { A.play('kvytok', { times: 2 }).then(function (ok) { if (ok) A.still('kvytok'); }); }; seen(el, g, .8); all('.npo').forEach(function (p) { p.addEventListener('pointerenter', g); }); },
      // підтримати: перебігає на обрану суму й дякує по-своєму
      dyakuie: function (el, A) {
        var bs = all('.ndon button'), go = $('dali'), picked = null; A.still('stoit');
        var place = function (b) { el.style.transform = 'translateX(' + Math.max(-24, Math.min(b.offsetLeft + b.offsetWidth / 2 - el.offsetWidth * .42, el.parentNode.offsetWidth - el.offsetWidth)) + 'px)'; };
        var show = function (b) { place(b); var r = b.getAttribute('data-r'); A.play(r, { times: r === 'klaniaietsia' || r === 'kvitka' ? 1 : 3 }).then(function (ok) { if (ok) A.still(r); }); };
        place(bs[0]); addEventListener('resize', function () { place(picked || bs[0]); });
        bs.forEach(function (b) {
          b.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse' && b !== picked) show(b); });
          b.addEventListener('click', function () { picked = b; bs.forEach(function (q) { q.setAttribute('aria-pressed', q === b); }); go.removeAttribute('aria-disabled'); go.href = go.getAttribute('data-h') + '?sum=' + b.getAttribute('data-v'); go.textContent = go.getAttribute('data-t') + ' ' + b.firstChild.textContent.trim(); show(b); });
        });
      },
      // сторінка внеску: вітається, а на кожну суму дякує по-своєму
      vnesok: function (el, A) {
        A.still('stoit'); var go = true;
        all('.give .amc').forEach(function (b) {
          b.addEventListener('click', function () { go = false; var r = b.getAttribute('data-r'); if (calm) return A.still(r); A.play(r, { times: r === 'klaniaietsia' || r === 'kvitka' ? 1 : 3 }).then(function (ok) { if (ok) A.still(r); }); });
        });
        if (!calm) seen(el, function () { if (go) A.play('vitaietsia', { times: 2 }).then(function (ok) { if (ok) A.still('stoit'); }); }, .5);
      },
      // підписка прийнята: біжить записувати
      bih: function (el, A) {
        document.addEventListener('bentegy:signup', async function () {
          if (calm) return; el.style.visibility = 'visible'; var on = true;
          el.animate([{ transform: 'translateX(-180px)' }, { transform: 'translateX(' + innerWidth + 'px)' }], { duration: Math.max(2600, innerWidth * 2.6) }).onfinish = function () { on = false; el.style.visibility = 'hidden'; };
          while (on) await A.play('bizhyt');
        });
      },
      menu: function (el, A) { var d = el.closest('details'); d.addEventListener('toggle', function () { if (d.open) A.still('stoit').then(function () { return wait(400); }).then(function () { return A.play('ozyraietsia'); }).then(function (ok) { if (ok) A.still('stoit'); }); }); }
    };
    places.forEach(function (el) {
      var a = el.getAttribute('data-a'), A = actor(el);
      var start = function () { if (roles[a]) return roles[a](el, A);
        A.still(a); seen(el, function () { A.play(a, { times: 3 }).then(function (ok) { if (ok) A.still(a); }); }, .5); };
      if (a === 'menu' || a === 'bih') start(); else seen(el, start, 0, '500px'); // малюнки вантажаться, коли до нього недалеко
    });
  }

  // Карусель: пальцем, стрілками, назвами; сама йде далі, доки людина не втрутилась
  var car = $('car');
  // «Про нас пишуть»: стіна назв. Миша показує публікації ліворуч, дотик розкриває картку під назвою.
  var stl = document.querySelector('.stl');
  if (stl) (function () {
    var box = document.querySelector('.stka'), lis = all('li', stl), pin = null, flt = '';
    var card = function (li) {
      var c = li.querySelector('template').content.cloneNode(true), one = false;
      all('[data-p]', c).forEach(function (x) { if (flt && x.getAttribute('data-p') !== flt) x.remove(); });
      all('.ph1', c).forEach(function (x) { if (one) x.remove(); one = true; }); return c;
    };
    var show = function (li) { lis.forEach(function (x) { x.classList.toggle('cur', x === li); }); stl.classList.add('on'); box.replaceChildren(card(li)); };
    lis.forEach(function (li) {
      var a = li.querySelector('.stn'), many = li.querySelector('template').content.querySelectorAll('a').length > 1;
      a.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse' && !tel.matches && !pin && !li.classList.contains('off')) show(li); });
      a.addEventListener('focus', function () { if (!tel.matches && !pin && !li.classList.contains('off')) show(li); });
      a.addEventListener('click', function (e) {
        if (li.classList.contains('off')) { e.preventDefault(); return; }
        if (tel.matches) {
          e.preventDefault(); var old = stl.querySelector('.krt'), same = old && old.parentNode === li; if (old) old.remove();
          lis.forEach(function (x) { x.classList.remove('cur'); }); stl.classList.toggle('on', !same); if (same) return;
          var d = document.createElement('div'); d.className = 'krt'; d.appendChild(card(li)); li.appendChild(d); li.classList.add('cur');
        } else if (many || !hover) { e.preventDefault(); pin = pin === li ? null : li; show(li); }
      });
    });
    document.addEventListener('click', function (e) { if (pin && !e.target.closest('.stn,.stka')) pin = null; });
    all('.stf button').forEach(function (b) {
      b.addEventListener('click', function () {
        var f = b.getAttribute('data-f'), first = null, k = stl.querySelector('.krt'); flt = f; if (k) k.remove(); pin = null; stl.classList.remove('on');
        all('.stf button').forEach(function (q) { q.setAttribute('aria-pressed', q === b); });
        lis.forEach(function (li) { var ok = !f || li.getAttribute('data-p').split(' ').indexOf(f) > -1; li.classList.toggle('off', !ok); li.classList.remove('cur'); if (ok && !first) first = li; });
        if (first && !tel.matches) { show(first); stl.classList.remove('on'); }
      });
    });
    if (!tel.matches) { show(lis[0]); stl.classList.remove('on'); }
    stl.addEventListener('pointerleave', function () { if (!pin && !tel.matches) stl.classList.remove('on'); });
  })();

  if (car) (function () {
    var tabs = all('.ntb [data-i]'), N = tabs.length, pz = $('pauza'), i = 0, auto = !calm, over = false, t = 0;
    var go = function (k) { i = (k + N) % N; car.scrollTo({ left: i * car.clientWidth, behavior: calm ? 'instant' : 'smooth' }); };
    var mark = function () { i = Math.round(car.scrollLeft / car.clientWidth); tabs.forEach(function (b, q) { b.setAttribute('aria-current', q === i); if (q === i && tel.matches) b.parentNode.scrollTo({ left: b.offsetLeft - 20, behavior: calm ? 'instant' : 'smooth' }); }); };
    var stop = function () { auto = false; pz.textContent = pz.getAttribute('data-on'); };
    car.addEventListener('scroll', function () { clearTimeout(t); t = setTimeout(mark, 80); }, { passive: true });
    tabs.forEach(function (b, k) { b.onclick = function () { stop(); go(k); }; }); $('nazad').onclick = function () { stop(); go(i - 1); }; $('vpered').onclick = function () { stop(); go(i + 1); };
    pz.onclick = function () { if (auto) stop(); else { auto = true; pz.textContent = pz.getAttribute('data-off'); go(i + 1); } }; if (calm) stop();
    car.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); stop(); go(i + (e.key === 'ArrowRight' ? 1 : -1)); } });
    car.addEventListener('pointerdown', stop); car.addEventListener('focusin', stop); car.addEventListener('pointerenter', function () { over = true; }); car.addEventListener('pointerleave', function () { over = false; });
    addEventListener('resize', function () { car.scrollTo({ left: i * car.clientWidth, behavior: 'instant' }); });
    addEventListener('load', function () { setTimeout(function () { all('img[loading]', car).forEach(function (m) { m.loading = 'eager'; }); }, 900); });
    setInterval(function () { if (auto && !over && !document.hidden && scrollY < innerHeight * .5) go(i + 1); }, 6500);
  })();

  // Список вистав: ліворуч стоїть кадр тієї, на яку дивляться
  var kadr = $('kadr');
  if (kadr && hover) all('.nvy').forEach(function (v) {
    var f = function () { var m = v.querySelector('.mini picture'), c = kadr.firstElementChild; if (!m || !c) return; var n = m.cloneNode(true), im = n.querySelector('img'); im.loading = 'eager'; [].forEach.call(n.querySelectorAll('[sizes]'), function (x) { x.setAttribute('sizes', '25vw'); }); kadr.replaceChildren(n); kadr.classList.add('kolir'); };
    v.addEventListener('pointerenter', f); v.addEventListener('focus', f); v.addEventListener('pointerleave', function () { kadr.classList.remove('kolir'); });
  });

  // Телефон: кольоровим стає кадр посередині екрана
  if (!hover) {
    var mid = function (q, rm) { var o = new IntersectionObserver(function (es) { es.forEach(function (e) { e.target.classList.toggle('kolir', e.isIntersecting); }); }, { rootMargin: rm }); all(q).forEach(function (e) { o.observe(e); }); };
    mid('.nsl, div.nbw, a.nbw, .ld1, .por, .rep .c, .first, .pw .w, .feat, .proc3 .pc', '-38% 0px -38% 0px'); mid('.nvy, .ni', '-46% 0px -53.5% 0px');
  }

  // Кадр, на який натиснули, розгортається у сторінку вистави
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[data-kadr]'); if (!a || calm || e.metaKey || e.ctrlKey) return;
    var h = a.closest('.nsl'), im = h ? h.querySelector('img') : a.matches('.nvy') ? (kadr && kadr.offsetWidth ? kadr.querySelector('img') : a.querySelector('img')) : a.querySelector('img');
    if (im) { im.style.filter = 'none'; im.style.viewTransitionName = 'kadr'; }
  });
  addEventListener('pageshow', function (e) { if (e.persisted) all('img').forEach(function (m) { m.style.viewTransitionName = ''; m.style.filter = ''; }); });

  // Два шоу: межу ведуть пальцем, мишею або стрілками; підписи можна поміняти місцями
  var mz = $('mezha');
  if (mz) (function () {
    var inp = mz.querySelector('input'), touched = false, s = tel.matches ? 50 : 77;
    var set = function (v) { v = Math.max(0, Math.min(100, v)); mz.style.setProperty('--x', v + '%'); inp.value = v; };
    var at = function (e) { var r = mz.getBoundingClientRect(); set((e.clientX - r.left) / r.width * 100); };
    mz.addEventListener('pointerdown', function (e) { touched = true; mz.setPointerCapture(e.pointerId); at(e); }); mz.addEventListener('pointermove', function (e) { if (mz.hasPointerCapture(e.pointerId)) at(e); });
    inp.addEventListener('input', function () { touched = true; set(+inp.value); });
    $('navpaky').onclick = function () { var a = $('livo'), b = $('pravo'), t = a.textContent; a.textContent = b.textContent; b.textContent = t; };
    set(s);
    if (!calm) seen(mz, function () { var t0 = performance.now(); (function f(t) { if (touched) return; var k = Math.max(0, Math.min(1, (t - t0) / 2600)); set(s + Math.sin(k * Math.PI * 2) * (1 - k * .4) * 14); if (k < 1) requestAnimationFrame(f); else set(s); })(t0); }, .6);
  })();

  // меню телефона: Escape закриває, сторінка під ним недоступна з клавіатури
  var bg = document.querySelector('.nbur');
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
  document.querySelectorAll('.npan a').forEach(function (a) {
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
        document.dispatchEvent(new CustomEvent('bentegy:signup')); f.querySelector('.nlr').hidden = true; f.querySelector('.nln').hidden = true; m.focus();
        if (typeof window.gtag === 'function') gtag('event', 'newsletter_signup', { language: f.getAttribute('data-lang') || '' });
      }).catch(function () { b.disabled = false; f.submit(); });
    });
  });
})();

// сторінка-загадка («Після»): рядки з'являються по одному, потім тиша, потім усе спочатку. Без руху або без JS видно всі рядки.
(function () {
  var z = document.getElementById('zahadka');
  if (!z || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
  var s = [].slice.call(z.querySelectorAll('span')), i = 0;
  z.classList.add('zh');
  (function step() {
    if (i < s.length) { s[i++].classList.add('on'); setTimeout(step, i < 4 ? 1100 : 1700); return; }
    setTimeout(function () {
      s.forEach(function (x) { x.classList.remove('on'); });
      i = 0; setTimeout(step, 3200);
    }, 9000);
  })();
})();
