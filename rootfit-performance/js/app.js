/* =========================================================
   Rootfit Performance — interactions
   Components: Wheel carousel · Featured grid · Cart · Scroll FX · Nav · Newsletter
   ========================================================= */
(() => {
  'use strict';
  const P = window.PRODUCTS;
  const $ = (s, r = document) => r.querySelector(s);
  const TL = n => n.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' TL';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const icPlus = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>';

  /* ---------- Toast ---------- */
  const toastEl = $('#toast'); let toastT;
  let Detail = null;   // product detail dialog, created further below
  const toast = m => { toastEl.textContent = m; toastEl.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove('on'), 2000); };

  /* =======================================================
     1. WHEEL CAROUSEL
     One invisible circle; each product sits on its rim at
     rotate(i * 360/n) translateY(-r). The wheel itself rotates
     by -pos * 360/n, so product `pos mod n` swings to the top.
     ======================================================= */
  const Wheel = (() => {
    const hero = $('#hero'), wheel = $('#wheel'), stage = $('#stage');
    const halo = $('#halo'), info = $('#info'), bar = $('#bar'), progress = bar.parentElement;
    const playBtn = $('#play');
    const n = P.length, DUR = 5000;
    let pos = 0, timer = null, userPaused = reduced, hoverPaused = false, focusPaused = false, modalPaused = false;

    wheel.style.setProperty('--n', n);
    wheel.innerHTML = P.map((p, i) => `
      <li class="item${p.wide ? ' wide' : ''}" style="--i:${i}">
        <button class="item-btn" data-idx="${i}" tabindex="-1" aria-label="${p.full} ürününü öne getir">
          <span class="item-swing"><img src="img/${p.img}.webp" alt="${p.full}" width="${p.w}" height="${p.h}"${i > 2 && i < n - 2 ? ' loading="lazy"' : ''}></span>
        </button>
      </li>`).join('');
    const items = [...wheel.children];
    $('#tot').textContent = String(n).padStart(2, '0');

    const idx = () => ((pos % n) + n) % n;

    function paint(first) {
      const i = idx(), p = P[i];
      wheel.style.setProperty('--pos', pos);
      items.forEach((el, k) => {
        const on = k === i;
        el.classList.toggle('is-active', on);
        const btn = el.querySelector('.item-btn');
        btn.setAttribute('aria-current', on ? 'true' : 'false');
        btn.tabIndex = on ? 0 : -1;
        btn.setAttribute('aria-label', on ? `${P[k].full}: detayları gör` : `${P[k].full} ürününü öne getir`);
      });
      halo.style.setProperty('--halo', p.halo);
      hero.style.setProperty('--accent', p.accent);
      $('#cur').textContent = String(i + 1).padStart(2, '0');
      const fill = () => {
        $('#infoCat').textContent = p.cat + ' · ' + p.flavor;
        $('#infoName').textContent = p.name;
        $('#infoDesc').textContent = p.desc;
        $('#infoStats').innerHTML = p.stats.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('');
        $('#infoPrice').textContent = TL(p.price);
        $('#infoAdd').dataset.add = p.id;
        $('#infoMore').dataset.detail = p.id;
        $('#infoMore').setAttribute('aria-label', p.full + ' ürün detayları');
        $('#infoAdd').setAttribute('aria-label', p.full + ' sepete ekle');
      };
      if (first) { fill(); return; }
      info.classList.add('out');
      setTimeout(() => { fill(); info.classList.remove('out'); }, 300);
    }

    function go(delta) {
      if (!delta) return;
      pos += delta;
      wheel.style.setProperty('--dir', delta > 0 ? '-7deg' : '7deg');
      wheel.classList.remove('swinging'); void wheel.offsetWidth; wheel.classList.add('swinging');
      paint();
      schedule();
    }
    const goTo = k => { let d = k - idx(); if (d > n / 2) d -= n; if (d < -n / 2) d += n; go(d); };

    /* autoplay with a visible progress bar */
    const paused = () => userPaused || hoverPaused || focusPaused || modalPaused || document.hidden;
    function schedule() {
      clearTimeout(timer);
      bar.classList.remove('run'); void bar.offsetWidth;
      if (paused()) { progress.classList.add('paused'); return; }
      progress.classList.remove('paused');
      bar.style.setProperty('--dur', DUR + 'ms');
      bar.classList.add('run');
      timer = setTimeout(() => go(1), DUR);
    }
    function setUserPaused(v) {
      userPaused = v;
      playBtn.setAttribute('aria-pressed', v);
      playBtn.setAttribute('aria-label', v ? 'Otomatik dönmeyi başlat' : 'Otomatik dönmeyi durdur');
      schedule();
    }

    $('#next').onclick = () => go(1);
    $('#prev').onclick = () => go(-1);
    playBtn.onclick = () => setUserPaused(!userPaused);
    // pause only while the pointer rests on the product in the spotlight
    const setHover = v => { if (v !== hoverPaused) { hoverPaused = v; schedule(); } };
    stage.addEventListener('mouseover', e => setHover(!!e.target.closest('.item.is-active')));
    stage.addEventListener('mouseleave', () => setHover(false));
    hero.addEventListener('focusin', () => { focusPaused = true; schedule(); });
    hero.addEventListener('focusout', e => { if (!hero.contains(e.relatedTarget)) { focusPaused = false; schedule(); } });
    document.addEventListener('visibilitychange', schedule);
    hero.addEventListener('keydown', e => {
      if (e.target.closest('input,textarea') || modalPaused) return;
      if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
    });

    /* drag / swipe */
    let sx = null, sy = null, dragged = false;
    stage.addEventListener('pointerdown', e => { sx = e.clientX; sy = e.clientY; dragged = false; });
    stage.addEventListener('pointermove', e => { if (sx !== null && Math.abs(e.clientX - sx) > 10) dragged = true; });
    stage.addEventListener('pointerup', e => {
      if (sx === null) return;
      const dx = e.clientX - sx, dy = e.clientY - sy; sx = null;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1);
    });
    stage.addEventListener('pointercancel', () => { sx = null; });
    wheel.addEventListener('click', e => {
      const b = e.target.closest('.item-btn'); if (!b || dragged) return;
      const k = +b.dataset.idx;
      if (k === idx()) { if (Detail) Detail.open(P[k].id); } else goTo(k);
    });

    /* entrance: one swing in, then hand over to transitions */
    if (!reduced) {
      wheel.classList.add('intro');
      wheel.addEventListener('animationend', () => wheel.classList.remove('intro'), { once: true });
    }
    paint(true);
    setUserPaused(userPaused);
    const setModal = v => { modalPaused = v; schedule(); };
    return { goTo, setModal, current: () => P[idx()].id };
  })();

  /* =======================================================
     2. FEATURED GRID
     ======================================================= */
  (() => {
    const order = ['ezme', 'bar-nar', 'bar-uzum', 'cips', 'kraker', 'cikolatali', 'top'];
    const tags = { ezme: 'Çok satan', 'bar-nar': '15 g protein', 'bar-uzum': '15 g protein', kraker: '12 g protein', cips: '%100 meyve', cikolatali: 'Bitter', top: '6 adet' };
    const grid = $('#featGrid');
    grid.innerHTML = order.map((id, k) => {
      const p = P.find(x => x.id === id);
      const span = k === 0 ? ' hero-card' : '';
      const col = k === 0 ? '' : (k <= 2 ? 'grid-column:span 4' : 'grid-column:span 3');
      return `
      <article class="pcard${span}${p.wide ? ' wide' : ''}" data-reveal style="--halo:${p.halo};${col}">
        <div class="pcard-media">
          <button class="pcard-open" data-detail="${p.id}" aria-label="${p.full} detaylarını gör"></button>
          <span class="pcard-tag">${tags[id]}</span>
          <img src="img/${p.img}.webp" alt="${p.full}" width="${p.w}" height="${p.h}" loading="lazy">
        </div>
        <div class="pcard-body">
          <div><h3><button data-detail="${p.id}">${p.full}</button></h3><p>${p.flavor} · ${p.stats[1][0]}</p></div>
          <div class="pcard-buy"><span class="pcard-price">${TL(p.price)}</span>
          <button class="add" data-add="${p.id}" aria-label="${p.full} sepete ekle">${icPlus}</button></div>
        </div>
      </article>`;
    }).join('');
    // inline spans only apply on desktop; let CSS media queries win below 1100px
    const mq = matchMedia('(max-width:1100px)');
    const sync = () => grid.querySelectorAll('.pcard').forEach((c, k) => { if (k) c.style.gridColumn = mq.matches ? '' : (k <= 2 ? 'span 4' : 'span 3'); });
    mq.addEventListener ? mq.addEventListener('change', sync) : mq.addListener(sync); sync();
  })();

  /* =======================================================
     3. CART
     ======================================================= */
  const Cart = (() => {
    const FREE = 500, SHIP = 49.90;
    let cart = {};
    try { cart = JSON.parse(localStorage.getItem('rootfit-perf-cart') || '{}') || {}; } catch (e) { cart = {}; }
    const save = () => { try { localStorage.setItem('rootfit-perf-cart', JSON.stringify(cart)); } catch (e) {} };
    const find = id => P.find(p => p.id === id);
    const count = () => Object.values(cart).reduce((a, b) => a + b, 0);
    const sub = () => Object.entries(cart).reduce((s, [id, q]) => s + (find(id) ? find(id).price * q : 0), 0);
    const drawer = $('#drawer'), overlay = $('#overlay'), cnt = $('#cartCount'), openBtn = $('#cartOpen');
    let last = null;

    function render(bump) {
      cnt.textContent = count();
      openBtn.setAttribute('aria-label', `Sepeti aç, ${count()} ürün`);
      if (bump) { cnt.classList.remove('bump'); void cnt.offsetWidth; cnt.classList.add('bump'); }
      const ids = Object.keys(cart).filter(find), s = sub(), fee = s === 0 || s >= FREE ? 0 : SHIP;
      $('#lines').innerHTML = ids.length ? ids.map(id => { const p = find(id); return `
        <div class="cline">
          <div class="cline-img" style="background:${p.halo}"><img src="img/${p.img}.webp" alt=""></div>
          <div><h3>${p.full}</h3><div class="qty">
            <button data-q="${id}" data-d="-1" aria-label="${p.full} bir azalt">−</button><span>${cart[id]}</span>
            <button data-q="${id}" data-d="1" aria-label="${p.full} bir artır">+</button></div></div>
          <div class="cline-price">${TL(p.price * cart[id])}</div>
        </div>`; }).join('')
        : `<div class="empty"><b>Sepetin boş</b><p>Çarktan bir ürün seç, buraya gelsin.</p></div>`;
      $('#drawerFoot').innerHTML = ids.length ? `
        <div class="sum"><span>Ara toplam</span><span>${TL(s)}</span></div>
        <div class="sum"><span>Kargo ${s < FREE ? `<small>(${TL(FREE - s)} sonra ücretsiz)</small>` : ''}</span><span>${fee ? TL(fee) : 'Ücretsiz'}</span></div>
        <div class="sum total"><span>Toplam</span><span>${TL(s + fee)}</span></div>
        <button class="btn btn-ink" id="checkout">Siparişi tamamla</button>`
        : `<button class="btn btn-ink" data-close>Alışverişe dön</button>`;
    }
    function add(id, btn, qty = 1) {
      cart[id] = (cart[id] || 0) + qty; save(); render(true);
      if (!drawer.classList.contains('on')) toast(find(id).full + ' sepete eklendi');
      if (btn && btn.classList.contains('add')) { btn.style.background = 'var(--ink)'; btn.style.color = 'var(--lime)'; setTimeout(() => { btn.style.background = ''; btn.style.color = ''; }, 900); }
    }
    function open() {
      last = document.activeElement; toastEl.classList.remove('on');
      drawer.classList.add('on'); drawer.removeAttribute('inert'); drawer.setAttribute('aria-hidden', 'false');
      overlay.classList.add('on'); document.body.style.overflow = 'hidden';
      setTimeout(() => drawer.querySelector('[data-close]').focus(), 60);
    }
    function close() {
      drawer.classList.remove('on'); drawer.setAttribute('inert', ''); drawer.setAttribute('aria-hidden', 'true');
      overlay.classList.remove('on'); document.body.style.overflow = '';
      if (last) last.focus();
    }
    openBtn.onclick = open; overlay.onclick = close;
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && drawer.classList.contains('on')) close(); });
    document.addEventListener('click', e => {
      const a = e.target.closest('[data-add]'); if (a) { add(a.dataset.add, a, +(a.dataset.qty || 1)); return; }
      const q = e.target.closest('[data-q]');
      if (q) { const id = q.dataset.q, v = cart[id] + +q.dataset.d; if (v <= 0) delete cart[id]; else cart[id] = v; save(); render(); return; }
      if (e.target.closest('[data-close]')) close();
      if (e.target.closest('#checkout')) {
        cart = {}; save(); render();
        $('#lines').innerHTML = `<div class="empty"><b>Teşekkürler!</b><p>Demo sipariş oluşturuldu: RF-${Math.floor(100000 + Math.random() * 900000)}.<br>Bu bir dönem projesi, ödeme alınmaz.</p></div>`;
      }
    });
    render();
    return { add, open };
  })();

  /* =======================================================
     3b. PRODUCT DETAIL DIALOG
     Opens from the wheel's spotlight product, the
     "Ürün detayları" link and every featured card.
     ======================================================= */
  Detail = (() => {
    const pd = $('#pd'), box = $('#pdBox'), img = $('#pdImg'), body = $('#pdBody'), media = $('#pdMedia');
    let cur = 0, qty = 1, last = null;
    const chips = (arr, cls = '') => `<ul class="chips ${cls}">${arr.map(x => `<li>${x}</li>`).join('')}</ul>`;

    function fill(animate) {
      const p = P[cur];
      media.style.setProperty('--halo', p.halo);
      pd.style.setProperty('--accent', p.accent);
      img.src = `img/${p.img}.webp`; img.alt = p.full;
      if (animate && !reduced) { img.classList.remove('swap'); void img.offsetWidth; img.classList.add('swap'); }
      $('#pdCount').textContent = `${String(cur + 1).padStart(2, '0')} / ${String(P.length).padStart(2, '0')}`;
      qty = 1; box.scrollTop = 0;
      body.innerHTML = `
        <p class="pd-cat">${p.cat} · ${p.flavor}</p>
        <h2 id="pdName">${p.full}</h2>
        <p class="pd-desc">${p.desc}</p>
        <dl class="pd-stats">${p.stats.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>
        <h3>Ambalajda yazanlar</h3>${chips(p.badges)}
        <h3>Öne çıkan malzemeler</h3>${chips(p.keys, 'keys')}
        <h3>Ne zaman?</h3><p class="pd-use">${p.usage}</p>
        <p class="pd-pack"><b>Ambalaj:</b> ${p.pack} · Denizli'de üretildi</p>
        <p class="pd-note">Tam içindekiler listesi, alerjen uyarıları ve besin değerleri tablosu ambalajın arka yüzünde yer alır.</p>
        <div class="pd-buy">
          <span class="pd-price">${TL(p.price)}</span>
          <div class="stepper" role="group" aria-label="Adet">
            <button type="button" data-step="-1" aria-label="Adedi azalt">−</button><output id="pdQty" aria-live="polite">1</output><button type="button" data-step="1" aria-label="Adedi artır">+</button>
          </div>
          <button class="btn btn-ink" id="pdAdd" data-add="${p.id}" data-qty="1">Sepete ekle</button>
        </div>`;
    }
    function open(id) {
      cur = Math.max(0, P.findIndex(p => p.id === id));
      last = document.activeElement;
      fill(true);
      pd.classList.add('on'); pd.removeAttribute('inert'); pd.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden'; toastEl.classList.remove('on');
      Wheel.setModal(true);
      setTimeout(() => pd.querySelector('[data-pd-close]').focus(), 60);
    }
    function close() {
      pd.classList.remove('on'); pd.setAttribute('inert', ''); pd.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      Wheel.setModal(false);
      if (last && document.contains(last)) last.focus();
    }
    const step = d => { cur = (cur + d + P.length) % P.length; fill(true); };
    $('#pdPrev').onclick = () => step(-1);
    $('#pdNext').onclick = () => step(1);
    pd.addEventListener('click', e => {
      if (e.target === pd || e.target.closest('[data-pd-close]')) { close(); return; }
      const s = e.target.closest('[data-step]');
      if (s) { qty = Math.min(20, Math.max(1, qty + +s.dataset.step)); $('#pdQty').textContent = qty; $('#pdAdd').dataset.qty = qty; return; }
      if (e.target.closest('#pdAdd')) setTimeout(() => { toast(`${qty} × ${P[cur].full} sepete eklendi`); }, 0);
    });
    document.addEventListener('keydown', e => {
      if (!pd.classList.contains('on')) return;
      if (e.key === 'Escape') { close(); return; }
      if (e.key === 'ArrowRight' && !e.target.closest('input')) step(1);
      if (e.key === 'ArrowLeft' && !e.target.closest('input')) step(-1);
      if (e.key === 'Tab') {   // keep focus inside the dialog
        const f = [...box.querySelectorAll('button,[href],input')].filter(el => !el.disabled && el.offsetParent !== null);
        if (!f.length) return;
        if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
      }
    });
    document.addEventListener('click', e => {
      const d = e.target.closest('[data-detail]');
      if (d && !pd.contains(d)) open(d.dataset.detail);
    });
    return { open, close };
  })();

  /* =======================================================
     4. SCROLL EFFECTS
     ======================================================= */
  // reveal on enter
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in'); io.unobserve(e.target);
  }), { rootMargin: '0px 0px -10% 0px', threshold: .1 });
  document.querySelectorAll('[data-reveal]').forEach(el => io.observe(el));

  // protein meter
  const meter = $('#meter');
  new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { meter.classList.add('on'); o.disconnect(); } }), { threshold: .4 }).observe(meter);

  // count-up numbers
  const counters = document.querySelectorAll('[data-count]');
  const cio = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; cio.unobserve(e.target);
    const el = e.target, to = +el.dataset.count;
    if (reduced || to === 0) { el.textContent = to; return; }
    const t0 = performance.now(), d = 1200;
    const tick = t => { const k = Math.min(1, (t - t0) / d); el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  }), { threshold: .6 });
  counters.forEach(c => cio.observe(c));

  // manifesto: words light up as the paragraph scrolls through the viewport
  const man = $('#manifesto');
  man.innerHTML = man.textContent.trim().split(/\s+/).map(w => `<span class="w">${w}</span>`).join(' ');
  man.classList.add('split');
  const words = [...man.querySelectorAll('.w')];
  const tlFill = $('#tlFill'), timeline = $('#timeline'), header = $('.header');
  let ticking = false;
  function onScroll() {
    ticking = false;
    header.classList.toggle('solid', scrollY > 40);
    const vh = innerHeight;
    const r = man.getBoundingClientRect();
    const p = reduced ? 1 : Math.min(1, Math.max(0, (vh * .85 - r.top) / (r.height + vh * .35)));
    const lit = Math.round(p * words.length);
    words.forEach((w, i) => w.classList.toggle('on', i < lit));
    const t = timeline.getBoundingClientRect();
    const tp = reduced ? 1 : Math.min(1, Math.max(0, (vh * .7 - t.top) / t.height));
    tlFill.style.setProperty('--p', tp.toFixed(3));
    tlFill.parentElement.style.setProperty('--p', tp.toFixed(3));
  }
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  addEventListener('resize', onScroll);
  onScroll();

  /* =======================================================
     5. NAV
     ======================================================= */
  const menuBtn = $('#menuBtn'), nav = $('#nav');
  const setMenu = on => { nav.classList.toggle('on', on); menuBtn.setAttribute('aria-expanded', on); menuBtn.setAttribute('aria-label', on ? 'Menüyü kapat' : 'Menüyü aç'); document.body.style.overflow = on ? 'hidden' : ''; };
  menuBtn.onclick = () => setMenu(!nav.classList.contains('on'));
  nav.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });

  /* =======================================================
     6. NEWSLETTER (demo, nothing is sent)
     ======================================================= */
  $('#newsForm').addEventListener('submit', e => {
    e.preventDefault();
    const inp = $('#email'), msg = $('#newsMsg'), ok = /^\S+@\S+\.\S+$/.test(inp.value.trim());
    msg.classList.toggle('err', !ok);
    inp.setAttribute('aria-invalid', !ok);
    msg.textContent = ok ? 'Teşekkürler! (Demo: adres kaydedilmedi.)' : 'Geçerli bir e-posta adresi yaz.';
    if (ok) inp.value = '';
  });
})();
