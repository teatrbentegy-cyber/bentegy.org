/* Персонаж Бентег. Без бібліотек. Приклад: priklad.html
   <div class="personazh" data-ruh="vitaietsia"></div>   рух у циклі
   <div class="personazh" data-ruh="sidaie" data-raz></div>   один раз, лишається останній малюнок
   data-dzerkalo: дивиться ліворуч | data-nazad: рух навпаки (логотип устає)
   Керування: el.personazh.hrai('klaniaietsia', {raz:true}).then(...), el.personazh.stop() */
(() => {
  const src = document.currentScript.src, base = src.slice(0, src.lastIndexOf('/') + 1);
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const KEY = {sidaie:18, vkazuie:2, 'ne-znaie':2, klaniaietsia:4, strybaie:4, kvytok:2, kvitka:3, vitaietsia:2, sumuie:1};
  const data = fetch(base + 'ruh.json').then(r => r.json());
  const NS = 'http://www.w3.org/2000/svg';
  function mount(el) {
    if (el.personazh) return;
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '-160 -60 960 890'); svg.setAttribute('aria-hidden', 'true');
    svg.style.cssText = 'display:block;width:100%;height:auto';
    if ('dzerkalo' in el.dataset) svg.style.transform = 'scaleX(-1)';
    el.append(svg);
    let timer = 0, run = 0, visible = true, wake = null;
    new IntersectionObserver(e => { visible = e[e.length - 1].isIntersecting; if (visible && wake) { const w = wake; wake = null; w(); } }).observe(el);
    const stop = () => { run++; clearTimeout(timer); wake = null; };
    const hrai = async (name, {raz = false, nazad = false} = {}) => {
      stop(); const id = run, all = await data; if (id !== run) return;
      let f = all[name]; if (!f) throw Error('Немає руху: ' + name);
      if (still.matches) { svg.innerHTML = f[nazad ? 0 : KEY[name] || 0][0]; return; }
      if (nazad) f = [...f].reverse();
      return new Promise(done => {
        const step = i => {
          if (id !== run) return;
          if (!visible) { wake = () => step(i); return; }
          svg.innerHTML = f[i][0];
          if (raz && i === f.length - 1) return done();
          timer = setTimeout(step, f[i][1] * 1000 / 12, (i + 1) % f.length);
        }; step(0);
      });
    };
    el.personazh = {hrai, stop};
    if (el.dataset.ruh) hrai(el.dataset.ruh, {raz: 'raz' in el.dataset, nazad: 'nazad' in el.dataset});
  }
  const init = () => document.querySelectorAll('.personazh').forEach(mount);
  document.readyState === 'loading' ? addEventListener('DOMContentLoaded', init) : init();
  window.Personazh = {mount};
})();
