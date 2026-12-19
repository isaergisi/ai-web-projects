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
  let HeroDetail = null, GridDetail = null;   // in-page detail panels, created further below

  /* Shared markup for a product's details (used in the hero panel and in the grid panel) */
  const chips = (arr, cls = '') => `<ul class="chips ${cls}">${arr.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const detailHTML = (p, idp) => `
    <p class="pd-cat">${p.cat} · ${p.flavor}</p>
    <h3 class="d-name" id="${idp}-name">${p.full}</h3>
    <p class="pd-desc">${p.desc}</p>
    <dl class="pd-stats">${p.stats.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>
    <h4>Ambalajda yazanlar</h4>${chips(p.badges)}
    <h4>Öne çıkan malzemeler</h4>${chips(p.keys, 'keys')}
    <h4>Ne zaman?</h4><p class="pd-use">${p.usage}</p>
    <p class="pd-pack"><b>Ambalaj:</b> ${p.pack} · Denizli'de üretildi</p>
    <p class="pd-note">Tam içindekiler listesi, alerjen uyarıları ve besin değerleri tablosu ambalajın arka yüzünde yer alır.</p>
    <div class="pd-buy">
      <span class="pd-price">${TL(p.price)}</span>
      <div class="stepper" role="group" aria-label="Adet">
        <button type="button" data-step="-1" aria-label="Adedi azalt">−</button><output aria-live="polite">1</output><button type="button" data-step="1" aria-label="Adedi artır">+</button>
      </div>
      <button class="btn btn-ink d-add" data-add="${p.id}" data-qty="1">Sepete ekle</button>
    </div>`;
  // quantity steppers inside any detail panel
  document.addEventListener('click', e => {
    const st = e.target.closest('[data-step]'); if (!st) return;
    const box = st.closest('.pd-buy'), out = box.querySelector('output'), add = box.querySelector('.d-add');
    const q = Math.min(20, Math.max(1, +out.textContent + +st.dataset.step));
    out.textContent = q; add.dataset.qty = q;
  });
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
      if (HeroDetail && !first) HeroDetail.refresh(p);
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
    // pause for keyboard focus only; a mouse click on a control must not stop the flow
    const isKeyboardFocus = el => { try { return el.matches(':focus-visible'); } catch (e) { return false; } };
    hero.addEventListener('focusin', e => { focusPaused = isKeyboardFocus(e.target); schedule(); });
    hero.addEventListener('pointerdown', () => { if (focusPaused) { focusPaused = false; schedule(); } });
    hero.addEventListener('focusout', e => { if (!hero.contains(e.relatedTarget)) { focusPaused = false; schedule(); } });
    document.addEventListener('visibilitychange', schedule);
    hero.addEventListener('keydown', e => {
      if (e.target.closest('input,textarea,.hero-detail')) return;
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
      // any product click opens its details inside the hero; side products swing in first
      if (k !== idx()) goTo(k);
      if (HeroDetail) HeroDetail.open();
    });

    /* entrance: one swing in, then hand over to transitions */
    if (!reduced) {
      wheel.classList.add('intro');
      wheel.addEventListener('animationend', () => wheel.classList.remove('intro'), { once: true });
    }
    paint(true);
    setUserPaused(userPaused);
    const setModal = v => { modalPaused = v; schedule(); };
    return { goTo, setModal, current: () => P[idx()] };
  })();

  /* =======================================================
     2. FEATURED GRID + INLINE DETAIL
     Clicking a card unfolds a detail panel right under its row.
     ======================================================= */
  GridDetail = (() => {
    const order = ['ezme', 'bar-nar', 'smoothie', 'glow', 'kraker', 'bar-uzum', 'cips', 'top', 'cikolatali'];
    const grid = $('#featGrid');
    grid.innerHTML = order.map(id => {
      const p = P.find(x => x.id === id);
      return `
      <article class="pcard${p.wide ? ' wide' : ''}" data-reveal data-card="${p.id}" style="--halo:${p.halo}">
        <div class="pcard-media">
          <button class="pcard-open" data-card-toggle aria-expanded="false" aria-controls="gridDetail" aria-label="${p.full}: özellikleri göster"></button>
          <span class="pcard-tag">${p.tag}</span>
          <img src="img/${p.img}.webp" alt="${p.full}" width="${p.w}" height="${p.h}" loading="lazy">
          <span class="pcard-hint" aria-hidden="true">Özellikleri gör</span>
        </div>
        <div class="pcard-body">
          <div><h3><button data-card-toggle aria-expanded="false" aria-controls="gridDetail">${p.full}</button></h3><p>${p.flavor} · ${p.pack}</p></div>
          <div class="pcard-buy"><span class="pcard-price">${TL(p.price)}</span>
          <button class="add" data-add="${p.id}" aria-label="${p.full} sepete ekle">${icPlus}</button></div>
        </div>
      </article>`;
    }).join('');

    const panel = document.createElement('div');
    panel.className = 'grid-detail'; panel.id = 'gridDetail';
    panel.setAttribute('role', 'region');
    panel.innerHTML = `<div class="gd-clip"><div class="gd-inner">
        <div class="gd-media"><img alt=""></div>
        <div class="gd-body"></div>
        <button class="round gd-x" aria-label="Özellikleri kapat"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
      </div></div>`;
    let openId = null;
    const cards = () => [...grid.querySelectorAll('.pcard')];

    function place(card) {
      const top = card.offsetTop;
      const row = cards().filter(c => Math.abs(c.offsetTop - top) < 4);
      row[row.length - 1].after(panel);
      panel.style.setProperty('--nx', (card.offsetLeft + card.offsetWidth / 2) + 'px');
    }
    function setExpanded(id) {
      cards().forEach(c => {
        const on = c.dataset.card === id;
        c.classList.toggle('is-open', on);
        c.querySelectorAll('[data-card-toggle]').forEach(b => b.setAttribute('aria-expanded', on));
      });
    }
    function open(id) {
      const p = P.find(x => x.id === id), card = grid.querySelector(`[data-card="${id}"]`);
      const wasOpen = openId !== null;
      panel.classList.remove('on');
      place(card);
      panel.style.setProperty('--halo', p.halo); panel.style.setProperty('--accent', p.accent);
      const img = panel.querySelector('.gd-media img'); img.src = `img/${p.img}.webp`; img.alt = p.full;
      panel.querySelector('.gd-media').classList.toggle('wide', !!p.wide);
      panel.querySelector('.gd-body').innerHTML = detailHTML(p, 'gd');
      panel.setAttribute('aria-labelledby', 'gd-name');
      openId = id; setExpanded(id);
      requestAnimationFrame(() => requestAnimationFrame(() => panel.classList.add('on')));
      // keep the clicked card's lower edge in view above the panel, so the link between them stays visible
      setTimeout(() => {
        const r = panel.getBoundingClientRect();
        if (r.bottom > innerHeight - 16 || r.top < 90) {
          const target = scrollY + r.top - Math.min(220, innerHeight * .28);
          scrollTo({ top: Math.max(0, target), behavior: reduced ? 'auto' : 'smooth' });
        }
      }, wasOpen ? 80 : 420);
    }
    function close() {
      if (openId === null) return;
      const card = grid.querySelector(`[data-card="${openId}"]`);
      panel.classList.remove('on'); openId = null; setExpanded(null);
      setTimeout(() => { if (openId === null) panel.remove(); }, 600);
      if (card) card.querySelector('h3 button').focus({ preventScroll: true });
    }
    grid.addEventListener('click', e => {
      if (e.target.closest('[data-add]') || e.target.closest('.grid-detail')) return;
      const card = e.target.closest('.pcard'); if (!card) return;
      if (openId === card.dataset.card) close(); else open(card.dataset.card);
    });
    panel.querySelector('.gd-x').addEventListener('click', close);
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && openId && panel.contains(document.activeElement)) close(); });
    addEventListener('resize', () => { if (openId) { const c = grid.querySelector(`[data-card="${openId}"]`); place(c); } });
    return { open, close };
  })();

  /* =======================================================
     3. CART
     ======================================================= */
  const Cart = (() => {
    const FREE = 500, SHIP = 49.90;
    let cart = {};
    try { cart = JSON.parse(localStorage.getItem('rootfit-perf-cart') || '{}') || {}; } catch (e) { cart = {}; }
    const coupon = () => { try { return localStorage.getItem('rootfit-coupon') === 'ROOTFIT25'; } catch (e) { return !!window.__rootfitCoupon; } };
    const couponUsed = () => { try { return localStorage.getItem('rootfit-coupon-used') === '1'; } catch (e) { return false; } };
    function claimCoupon() {
      if (couponUsed()) return 'used';
      try { localStorage.setItem('rootfit-coupon', 'ROOTFIT25'); } catch (e) { window.__rootfitCoupon = true; }
      render(); return 'ok';
    }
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
      const disc = coupon() ? Math.round(s * 0.25 * 100) / 100 : 0;   // first-order Christmas coupon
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
        ${disc ? `<div class="sum disc"><span>İlk alışveriş indirimi <b>ROOTFIT25</b></span><span>−${TL(disc)}</span></div>` : ''}
        <div class="sum total"><span>Toplam</span><span>${TL(s - disc + fee)}</span></div>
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
        if (coupon()) { try { localStorage.removeItem('rootfit-coupon'); localStorage.setItem('rootfit-coupon-used', '1'); } catch (e) { window.__rootfitCoupon = false; } }
        cart = {}; save(); render();
        $('#lines').innerHTML = `<div class="empty"><b>Teşekkürler!</b><p>Demo sipariş oluşturuldu: RF-${Math.floor(100000 + Math.random() * 900000)}.<br>Bu bir dönem projesi, ödeme alınmaz.</p></div>`;
      }
    });
    render();
    return { add, open, claimCoupon, hasCoupon: coupon };
  })();

  /* =======================================================
     3b. HERO DETAIL
     Clicking a product on the wheel slides the wheel aside and
     unfolds its details inside the hero itself.
     ======================================================= */
  HeroDetail = (() => {
    const hero = $('#hero'), panel = $('#heroDetail'), body = $('#hdBody');
    let isOpen = false, last = null;
    const fill = p => { body.innerHTML = detailHTML(p, 'hd'); panel.style.setProperty('--accent', p.accent); };
    function open() {
      fill(Wheel.current());
      if (isOpen) return;
      isOpen = true; last = document.activeElement;
      hero.classList.add('is-detail');
      panel.removeAttribute('inert'); panel.setAttribute('aria-hidden', 'false');
      Wheel.setModal(true);
      setTimeout(() => {
        panel.querySelector('.hd-back').focus({ preventScroll: true });
        if (matchMedia('(max-width:860px)').matches) panel.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
      }, 420);
    }
    function close() {
      if (!isOpen) return;
      isOpen = false;
      hero.classList.remove('is-detail');
      panel.setAttribute('inert', ''); panel.setAttribute('aria-hidden', 'true');
      Wheel.setModal(false);
      if (last && document.contains(last) && !panel.contains(last)) last.focus({ preventScroll: true });
    }
    // while open, prev/next/swipe update the panel with a short cross-fade
    function refresh(p) {
      if (!isOpen) return;
      body.classList.add('out');
      setTimeout(() => { fill(p); body.classList.remove('out'); }, 260);
    }
    panel.querySelector('.hd-back').addEventListener('click', close);
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && isOpen) close(); });
    document.addEventListener('click', e => { if (e.target.closest('[data-detail]')) open(); });
    return { open, close, refresh };
  })();

  /* =======================================================
     4. SCROLL EFFECTS
     ======================================================= */
  // reveal on enter
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in'); io.unobserve(e.target);
  }), { rootMargin: '0px 0px -10% 0px', threshold: .1 });
  document.querySelectorAll('[data-reveal],[data-photo]').forEach(el => io.observe(el));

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
  // shared with the Christmas tree component (js/xmas.js)
  window.Rootfit = { P, Wheel, Cart, openHeroDetail: () => HeroDetail.open() };
})();
