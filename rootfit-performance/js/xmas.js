/* =========================================================
   Rootfit — Christmas intro
   · SVG tree with twinkling lights and a velvet bow
   · products hung as clickable ornaments (popover → details / cart)
   · candy canes falling like snow (canvas)
   · now and then a tiny gift falls: "İLK ALIŞVERİŞTE %25 İNDİRİM"
   ========================================================= */
(() => {
  'use strict';
  const R = window.Rootfit; if (!R) return;
  const P = R.P;
  const $ = (s, r = document) => r.querySelector(s);
  const section = $('#yilbasi'), box = $('#treeBox'), svg = $('#treeSvg');
  if (!section) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const TL = n => n.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' TL';

  /* ---------- seeded random so the tree looks the same on every visit ---------- */
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  /* =======================================================
     1. TREE (viewBox 600 × 800)
     ======================================================= */
  const AX = 300, TOP = 96, BASE = 688, TIERS = 6;
  const halfAt = y => 18 + ((y - TOP) / (BASE - TOP)) * 250;      // silhouette half-width
  function tierPath(i) {
    const step = (BASE - TOP) / TIERS;
    const b = TOP + step * (i + 1), t = i === 0 ? TOP : TOP + step * i - step * 0.6;
    const hw = halfAt(b) + 14, tw = i === 0 ? 0 : halfAt(t) * 0.5;
    const tips = 5 + i * 2, w = hw * 2 / tips;
    let d = `M${AX - tw},${t} L${AX - hw},${b + 6}`;
    for (let j = 0; j < tips; j++) {
      const x1 = AX - hw + w * (j + 1), notch = b - 16 - rnd() * 8, mid = AX - hw + w * (j + .5);
      d += ` Q${mid},${notch} ${x1},${b + 4 + rnd() * 8}`;
    }
    return d + ` L${AX + tw},${t} Z`;
  }
  function needles(i) {
    const step = (BASE - TOP) / TIERS;
    const b = TOP + step * (i + 1), t = i === 0 ? TOP + 10 : TOP + step * i - step * 0.5;
    let out = '';
    const n = 26 + i * 14;
    for (let k = 0; k < n; k++) {
      const y = t + (b - t) * Math.sqrt(rnd());
      const hw = halfAt(y) * 0.96, x = AX + (rnd() * 2 - 1) * hw;
      const side = x < AX ? -1 : 1, len = 10 + rnd() * 16;
      const x2 = x + side * len * .8, y2 = y + len * .55;
      out += `<path d="M${x.toFixed(1)},${y.toFixed(1)} L${x2.toFixed(1)},${y2.toFixed(1)}" />`;
    }
    return out;
  }
  function lights() {
    let out = '';
    for (let k = 0; k < 64; k++) {
      const y = TOP + 40 + (BASE - TOP - 60) * Math.sqrt(rnd());
      const x = AX + (rnd() * 2 - 1) * halfAt(y) * 0.92;
      out += `<g class="tw" style="animation-delay:${(rnd() * 3).toFixed(2)}s;animation-duration:${(1.8 + rnd() * 2.2).toFixed(2)}s">
        <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="12" fill="url(#lg)"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.4" fill="#FFF6D6"/></g>`;
    }
    return out;
  }
  const bow = `
    <g class="bow" transform="translate(300 92)">
      <path d="M-6,4 C-40,40 -52,92 -66,126 L-44,116 L-34,140 C-26,98 -12,52 4,12 Z" fill="url(#vel2)"/>
      <path d="M6,4 C40,40 52,92 66,126 L44,116 L34,140 C26,98 12,52 -4,12 Z" fill="url(#vel2)"/>
      <path d="M-10,0 C-60,-58 -128,-58 -122,-6 C-118,34 -56,26 -10,6 Z" fill="url(#vel)"/>
      <path d="M10,0 C60,-58 128,-58 122,-6 C118,34 56,26 10,6 Z" fill="url(#vel)"/>
      <path d="M-18,-4 C-58,-36 -98,-34 -104,-8" stroke="#6E0F1A" stroke-width="3" fill="none" opacity=".45"/>
      <path d="M18,-4 C58,-36 98,-34 104,-8" stroke="#6E0F1A" stroke-width="3" fill="none" opacity=".45"/>
      <rect x="-17" y="-16" width="34" height="34" rx="11" fill="url(#vel)"/>
      <rect x="-17" y="-16" width="34" height="34" rx="11" fill="none" stroke="#6E0F1A" stroke-opacity=".35" stroke-width="2"/>
    </g>`;
  let tiersSvg = '';
  for (let i = TIERS - 1; i >= 0; i--) tiersSvg += `<path d="${tierPath(i)}" fill="url(#fir${i % 2})"/>`;
  let needleSvg = '', needleDark = ''; for (let i = 0; i < TIERS; i++) { needleDark += needles(i); needleSvg += needles(i); }
  svg.innerHTML = `
    <defs>
      <linearGradient id="fir0" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2F7040"/><stop offset=".55" stop-color="#1F5430"/><stop offset="1" stop-color="#163F24"/></linearGradient>
      <linearGradient id="fir1" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#357A45"/><stop offset=".5" stop-color="#235B34"/><stop offset="1" stop-color="#174426"/></linearGradient>
      <radialGradient id="lg"><stop offset="0" stop-color="#FFE7A6" stop-opacity=".95"/><stop offset=".35" stop-color="#FFC95C" stop-opacity=".55"/><stop offset="1" stop-color="#FFC95C" stop-opacity="0"/></radialGradient>
      <radialGradient id="vel" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#D83A4E"/><stop offset=".6" stop-color="#A51F31"/><stop offset="1" stop-color="#7A1220"/></radialGradient>
      <linearGradient id="vel2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#A51F31"/><stop offset="1" stop-color="#7A1220"/></linearGradient>
      <radialGradient id="ground"><stop offset="0" stop-color="#16271B" stop-opacity=".22"/><stop offset="1" stop-color="#16271B" stop-opacity="0"/></radialGradient>
    </defs>
    <ellipse cx="300" cy="736" rx="210" ry="22" fill="url(#ground)"/>
    <rect x="282" y="670" width="36" height="66" rx="6" fill="#5A3A24"/>
    ${tiersSvg}
    <g stroke="#123A20" stroke-width="2.6" stroke-linecap="round" opacity=".45">${needleDark}</g>
    <g stroke="#6BAA62" stroke-width="2" stroke-linecap="round" opacity=".6">${needleSvg}</g>
    <g class="lights">${lights()}</g>
    ${bow}`;

  /* =======================================================
     2. ORNAMENTS: products hung on the tree
     x, y = centre in % of the tree box; w = width in %; r = tilt
     ======================================================= */
  const place = {
    ezme:       { x: 41, y: 36, w: 16,   r: -6 },
    smoothie:   { x: 60, y: 34, w: 7.6,  r: 8 },
    'bar-nar':  { x: 29, y: 53, w: 22,   r: -10 },
    glow:       { x: 56, y: 51, w: 25,   r: 4 },
    kraker:     { x: 77, y: 56, w: 13.5, r: 9 },
    cips:       { x: 21, y: 73, w: 13.5, r: -7 },
    top:        { x: 40, y: 75, w: 13.5, r: 5 },
    'bar-uzum': { x: 61, y: 72, w: 21,   r: -4 },
    cikolatali: { x: 81, y: 74, w: 13.5, r: 8 }
  };
  const orn = Object.keys(place).map((id, k) => {
    const p = P.find(x => x.id === id), o = place[id];
    if (!p) return '';
    return `<button class="orn" data-orn="${id}" style="left:${o.x}%;top:${o.y}%;width:${o.w}%;--r:${o.r}deg;--d:${(k * .37).toFixed(2)}s"
      aria-label="${p.full}, ${TL(p.price)}: ürünü göster" aria-haspopup="dialog" aria-controls="ornPop">
      <img src="img/${p.img}.webp" alt="" width="${p.w}" height="${p.h}"></button>`;
  }).join('');
  box.insertAdjacentHTML('beforeend', orn);

  const pop = $('#ornPop');
  let popFor = null;
  function showPop(id, btn) {
    const p = P.find(x => x.id === id);
    popFor = id;
    pop.style.setProperty('--halo', p.halo); pop.style.setProperty('--accent', p.accent);
    pop.innerHTML = `
      <button class="pop-x" aria-label="Kapat"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
      <div class="pop-img"><img src="img/${p.img}.webp" alt=""></div>
      <div class="pop-body">
        <p class="pop-cat">${p.cat} · ${p.flavor}</p>
        <h3 id="popName">${p.full}</h3>
        <p class="pop-desc">${p.desc}</p>
        <div class="pop-buy"><span class="pop-price">${TL(p.price)}</span>
          <button class="btn btn-ink pop-add" data-add="${p.id}">Sepete ekle</button></div>
        <button class="pop-more" data-more="${p.id}">Tüm özellikleri gör <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button>
      </div>`;
    // anchor next to the ornament (desktop); a bottom sheet inside the box on small screens
    const bw = box.clientWidth, bh = box.clientHeight;
    const bx = btn.offsetLeft, by = btn.offsetTop;
    pop.classList.remove('left', 'right');
    pop.classList.add(bx > bw / 2 ? 'left' : 'right');
    pop.style.setProperty('--py', Math.min(Math.max(by / bh * 100, 22), 70) + '%');
    pop.hidden = false; section.classList.add('pop-open');
    requestAnimationFrame(() => pop.classList.add('on'));
    box.querySelectorAll('.orn').forEach(o => o.classList.toggle('is-picked', o === btn));
    setTimeout(() => pop.querySelector('.pop-x').focus({ preventScroll: true }), 80);
  }
  function hidePop(refocus) {
    if (pop.hidden) return;
    pop.classList.remove('on');
    const btn = box.querySelector(`[data-orn="${popFor}"]`);
    box.querySelectorAll('.orn').forEach(o => o.classList.remove('is-picked'));
    setTimeout(() => { pop.hidden = true; section.classList.remove('pop-open'); }, 250);
    if (refocus && btn) btn.focus({ preventScroll: true });
    popFor = null;
  }
  box.addEventListener('click', e => {
    const o = e.target.closest('.orn');
    if (o) { if (popFor === o.dataset.orn) hidePop(); else showPop(o.dataset.orn, o); return; }
    if (e.target.closest('.pop-x')) { hidePop(true); return; }
    const more = e.target.closest('[data-more]');
    if (more) {
      const k = P.findIndex(p => p.id === more.dataset.more);
      hidePop();
      R.Wheel.goTo(k);
      document.getElementById('hero').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
      setTimeout(() => R.openHeroDetail(), reduced ? 0 : 900);
    }
  });
  document.addEventListener('click', e => { if (!pop.hidden && !e.target.closest('#ornPop,.orn')) hidePop(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { hidePop(true); hideCoupon(); } });

  /* =======================================================
     3. FALLING CANDY CANES (canvas)
     ======================================================= */
  const cv = $('#snow'), ctx = cv.getContext('2d');
  let W = 0, H = 0, dpr = 1, canes = [], flakes = [], running = false, last = 0, inView = true;
  function caneSprite(px) {
    const c = document.createElement('canvas'), s = Math.ceil(px * 1.1);
    c.width = s * dpr; c.height = s * 2.1 * dpr;
    const g = c.getContext('2d'); g.scale(dpr, dpr);
    const lw = px * .2, r = px * .3, x = s * .38;
    const path = () => { g.beginPath(); g.moveTo(x, s * 2); g.lineTo(x, r + lw); g.arc(x + r, r + lw, r, Math.PI, 0); g.lineTo(x + r * 2, r * 1.9 + lw); };
    g.lineCap = 'round'; g.lineJoin = 'round';
    g.shadowColor = 'rgba(22,39,27,.25)'; g.shadowBlur = 4; g.shadowOffsetY = 2;
    path(); g.strokeStyle = '#FFFDF8'; g.lineWidth = lw; g.stroke();
    g.shadowColor = 'transparent';
    path(); g.setLineDash([lw * .85, lw * .85]); g.strokeStyle = '#C8283B'; g.lineWidth = lw; g.stroke();
    path(); g.setLineDash([lw * .25, lw * 1.45]); g.lineDashOffset = -lw * .95; g.strokeStyle = '#6FA35A'; g.lineWidth = lw * .9; g.stroke();
    return c;
  }
  let sprites = [];
  function resize() {
    dpr = Math.min(2, devicePixelRatio || 1);
    W = section.clientWidth; H = section.clientHeight;
    cv.width = W * dpr; cv.height = H * dpr; cv.style.width = W + 'px'; cv.style.height = H + 'px';
    sprites = [caneSprite(20), caneSprite(28), caneSprite(36)];
    const n = Math.round(Math.min(34, Math.max(14, W / 42)));
    canes = Array.from({ length: n }, (_, i) => newCane(true, i));
    flakes = Array.from({ length: Math.round(n * 2.2) }, () => ({ x: Math.random() * W, y: Math.random() * H, r: .8 + Math.random() * 2, v: 14 + Math.random() * 26, ph: Math.random() * 6 }));
    if (reduced) drawStatic();
  }
  function newCane(scatter, i = 0) {
    const sz = Math.random();
    return { x: Math.random() * W, y: scatter ? Math.random() * H - H * .2 : -60 - Math.random() * 120,
      s: sz < .45 ? 0 : sz < .85 ? 1 : 2, v: 38 + Math.random() * 46, sw: 10 + Math.random() * 22,
      ph: Math.random() * 6.28, rot: Math.random() * 6.28, vr: (Math.random() - .5) * 1.4, a: .78 + Math.random() * .22 };
  }
  function frame(t) {
    if (!running) return;
    const dt = Math.min(.05, (t - last) / 1000 || 0); last = t;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(255,255,255,.9)';
    for (const f of flakes) {
      f.y += f.v * dt; f.ph += dt; if (f.y > H + 4) { f.y = -4; f.x = Math.random() * W; }
      ctx.globalAlpha = .55; ctx.beginPath(); ctx.arc(f.x + Math.sin(f.ph) * 6, f.y, f.r, 0, 6.28); ctx.fill();
    }
    for (const c of canes) {
      c.y += c.v * dt; c.ph += dt * 1.3; c.rot += c.vr * dt;
      if (c.y > H + 60) Object.assign(c, newCane(false));
      const sp = sprites[c.s], x = c.x + Math.sin(c.ph) * c.sw;
      ctx.globalAlpha = c.a;
      ctx.save(); ctx.translate(x, c.y); ctx.rotate(c.rot);
      ctx.drawImage(sp, -sp.width / dpr / 2, -sp.height / dpr / 2, sp.width / dpr, sp.height / dpr); ctx.restore();
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(frame);
  }
  function drawStatic() {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
    for (const c of canes.slice(0, 10)) { const sp = sprites[c.s]; ctx.save(); ctx.translate(c.x, Math.abs(c.y) % H); ctx.rotate(c.rot); ctx.globalAlpha = .7; ctx.drawImage(sp, -sp.width / dpr / 2, -sp.height / dpr / 2, sp.width / dpr, sp.height / dpr); ctx.restore(); }
  }
  const start = () => { if (reduced || running || !inView || document.hidden) return; running = true; last = performance.now(); requestAnimationFrame(frame); };
  const stop = () => { running = false; };

  /* =======================================================
     4. THE FALLING GIFT + COUPON BALLOON
     ======================================================= */
  const layer = $('#giftLayer'), coupon = $('#coupon');
  const giftHTML = `
    <span class="gift-tag">İLK ALIŞVERİŞTE<b>%25 İNDİRİM</b></span>
    <span class="gift-string" aria-hidden="true"></span>
    <svg class="gift-box" viewBox="0 0 64 64" aria-hidden="true">
      <rect x="6" y="24" width="52" height="36" rx="5" fill="#C8283B"/><rect x="3" y="16" width="58" height="12" rx="4" fill="#DE3A4D"/>
      <rect x="27" y="16" width="10" height="44" fill="#F6D27A"/><path d="M32 16 C22 2 8 6 14 14 C18 19 28 17 32 16 Z M32 16 C42 2 56 6 50 14 C46 19 36 17 32 16 Z" fill="#F6D27A"/>
      <rect x="6" y="24" width="52" height="4" fill="#000" opacity=".12"/></svg>`;
  let giftTimer = null;
  function dropGift() {
    if (!inView || document.hidden) return;
    const g = document.createElement('button');
    g.className = 'gift'; g.type = 'button';
    g.setAttribute('aria-label', 'Hediye paketi: ilk alışverişte yüzde 25 indirim kazanmak için tıkla');
    g.innerHTML = giftHTML;
    const sw = section.clientWidth;                       // keep the whole gift + tag on screen
    g.style.left = Math.round(12 + Math.random() * Math.max(10, sw - 190)) + 'px';
    g.style.setProperty('--dur', (9 + Math.random() * 3).toFixed(1) + 's');
    g.style.setProperty('--fall', (section.clientHeight + 140) + 'px');
    layer.appendChild(g);
    g.addEventListener('animationend', e => { if (e.animationName === 'giftFall') g.remove(); });
  }
  function scheduleGifts() {
    clearInterval(giftTimer);
    if (reduced) { staticGift(); return; }
    setTimeout(dropGift, 1800);
    giftTimer = setInterval(dropGift, 11000);
  }
  function staticGift() {
    if (layer.querySelector('.gift')) return;
    const g = document.createElement('button');
    g.className = 'gift still'; g.type = 'button'; g.innerHTML = giftHTML;
    g.setAttribute('aria-label', 'Hediye paketi: ilk alışverişte yüzde 25 indirim kazanmak için tıkla');
    layer.appendChild(g);
  }
  layer.addEventListener('click', e => {
    const g = e.target.closest('.gift'); if (!g) return;
    const r = g.getBoundingClientRect(), sr = section.getBoundingClientRect();
    burst(r.left - sr.left + r.width / 2, r.top - sr.top + r.height / 2);
    g.classList.add('caught'); setTimeout(() => g.remove(), 400);
    showCoupon();
  });
  let lastFocus = null;
  function showCoupon() {
    const res = R.Cart.claimCoupon();
    lastFocus = document.activeElement;
    coupon.innerHTML = res === 'used' ? `
      <button class="pop-x" data-coupon-x aria-label="Kapat"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
      <p class="cp-kicker">Hediye paketi</p>
      <h3 id="cpTitle">Bu hediyeyi zaten kullandın</h3>
      <p class="cp-text">İlk alışveriş indirimi ilk siparişinde uygulandı. Mutlu yıllar!</p>
      <a href="#urunler" class="btn btn-ink" data-coupon-go>Alışverişe devam et</a>` : `
      <button class="pop-x" data-coupon-x aria-label="Kapat"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
      <p class="cp-kicker">Yakaladın! 🎁</p>
      <h3 id="cpTitle">İlk alışverişte <span>%25</span> indirim</h3>
      <div class="cp-code"><span>Kod</span><b>ROOTFIT25</b></div>
      <p class="cp-text">Kod sepetine eklendi; ilk siparişinde indirim otomatik düşülür.</p>
      <a href="#urunler" class="btn btn-ink" data-coupon-go>Alışverişe başla</a>`;
    coupon.hidden = false;
    requestAnimationFrame(() => coupon.classList.add('on'));
    setTimeout(() => coupon.querySelector('[data-coupon-x]').focus({ preventScroll: true }), 80);
  }
  function hideCoupon() {
    if (coupon.hidden) return;
    coupon.classList.remove('on'); setTimeout(() => { coupon.hidden = true; }, 300);
    if (lastFocus && document.contains(lastFocus)) lastFocus.focus({ preventScroll: true });
  }
  coupon.addEventListener('click', e => {
    if (e.target.closest('[data-coupon-x]')) hideCoupon();
    if (e.target.closest('[data-coupon-go]')) { hideCoupon(); }
  });

  // a short candy-coloured burst where the gift was caught
  function burst(x, y) {
    if (reduced) return;
    const parts = Array.from({ length: 36 }, () => ({ x, y, vx: (Math.random() - .5) * 420, vy: -120 - Math.random() * 320, r: 3 + Math.random() * 4, c: ['#C8283B', '#FFFDF8', '#F6D27A', '#6FA35A'][Math.floor(Math.random() * 4)], life: 1 }));
    const bc = document.createElement('canvas'); bc.className = 'burst';
    bc.width = W * dpr; bc.height = H * dpr; bc.style.width = W + 'px'; bc.style.height = H + 'px';
    section.appendChild(bc); const g = bc.getContext('2d'); g.scale(dpr, dpr);
    let t0 = performance.now();
    (function step(t) {
      const dt = Math.min(.05, (t - t0) / 1000); t0 = t; g.clearRect(0, 0, W, H);
      let alive = false;
      for (const p of parts) { p.vy += 640 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.life -= dt * .9;
        if (p.life > 0) { alive = true; g.globalAlpha = p.life; g.fillStyle = p.c; g.beginPath(); g.arc(p.x, p.y, p.r, 0, 6.28); g.fill(); } }
      if (alive) requestAnimationFrame(step); else bc.remove();
    })(t0);
  }

  /* ---------- run only while the section is on screen ---------- */
  new IntersectionObserver(es => es.forEach(e => {
    inView = e.isIntersecting;
    if (inView) start(); else stop();
  }), { threshold: 0.05 }).observe(section);
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); else start(); });
  let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(resize, 150); });
  resize(); start(); scheduleGifts();
})();
