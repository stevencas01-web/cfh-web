(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const WA = '573019388158', MAIL = 'agency@creativesfullhouse.com';
const track = (n, p) => { try { window.dataLayer && dataLayer.push({ event: n, ...p }); } catch (e) {} };

/* nav */
const bg = $('.burger'), lk = $('.nav .links');
bg && bg.addEventListener('click', () => lk.classList.toggle('on'));
lk && lk.addEventListener('click', e => { if (e.target.tagName === 'A') lk.classList.remove('on'); });

/* cursor */
const cur = $('#cur');
if (cur && matchMedia('(hover:hover)').matches) {
  addEventListener('pointermove', e => { cur.style.transform = `translate(${e.clientX}px,${e.clientY}px)`; });
  document.addEventListener('pointerover', e => cur.classList.toggle('big', !!e.target.closest('a,button,.srow,.case,label')));
}

/* reveal + split */
$$('.split').forEach(el => { el.innerHTML = el.innerHTML.split(/(<br>| )/).map(t => t === ' ' ? ' ' : t === '<br>' ? '<br>' : `<span class="w"><span>${t}</span></span>`).join(''); });
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
$$('.rv,.split,.case').forEach(el => io.observe(el));

/* hero particles: morphing words */
const cv = $('#pcv');
if (cv) {
  const cx = cv.getContext('2d'), words = (cv.dataset.words || 'FULL HOUSE').split('|');
  let W, H, D = Math.min(devicePixelRatio || 1, 2), pts = [], tgt = [], wi = 0, mx = -9999, my = -9999;
  const N = innerWidth < 700 ? 1300 : 2600;
  function sample(word) {
    const o = document.createElement('canvas'), ox = o.getContext('2d'), w = 900, h = 300;
    o.width = w; o.height = h; ox.fillStyle = '#fff'; ox.textAlign = 'center'; ox.textBaseline = 'middle';
    let fs = 260; ox.font = `700 ${fs}px Poppins, sans-serif`;
    while (ox.measureText(word).width > w * .92 && fs > 40) { fs -= 6; ox.font = `700 ${fs}px Poppins, sans-serif`; }
    ox.fillText(word, w / 2, h / 2 + 8);
    const d = ox.getImageData(0, 0, w, h).data, c = [];
    for (let y = 0; y < h; y += 3) for (let x = 0; x < w; x += 3) if (d[(y * w + x) * 4 + 3] > 128) c.push([x / w, y / h]);
    const out = []; for (let i = 0; i < N; i++) out.push(c[(Math.random() * c.length) | 0] || [.5, .5]);
    return out;
  }
  function size() { W = cv.clientWidth; H = cv.clientHeight; cv.width = W * D; cv.height = H * D; cx.setTransform(D, 0, 0, D, 0, 0); }
  function setWord(i) {
    const s = sample(words[i]), bw = Math.min(W * .9, 1200), bh = bw / 3, ox = (W - bw) / 2, oy = H * .5 - bh / 2;
    tgt = s.map(p => [ox + p[0] * bw, oy + p[1] * bh]);
    const lbl = $('#rot'); if (lbl && lbl.dataset.alt) { const a = lbl.dataset.alt.split('|'); lbl.textContent = a[i % a.length]; }
  }
  size();
  for (let i = 0; i < N; i++) pts.push({ x: Math.random() * W, y: Math.random() * H, vx: 0, vy: 0, r: Math.random() < .12 ? 1.9 : 1.1, o: Math.random() < .14 });
  document.fonts && document.fonts.ready.then(() => setWord(0)); setWord(0);
  addEventListener('resize', () => { size(); setWord(wi); });
  cv.parentElement.addEventListener('pointermove', e => { const r = cv.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; });
  cv.parentElement.addEventListener('pointerleave', () => { mx = my = -9999; });
  if (!RM) setInterval(() => { wi = (wi + 1) % words.length; setWord(wi); pts.forEach(p => { p.vx += (Math.random() - .5) * 14; p.vy += (Math.random() - .5) * 14; }); }, 3200);
  let vis = true; new IntersectionObserver(e => vis = e[0].isIntersecting).observe(cv);
  (function loop() {
    if (vis) {
      cx.clearRect(0, 0, W, H);
      for (let i = 0; i < pts.length; i++) {
        const p = pts[i], t = tgt[i] || [W / 2, H / 2];
        p.vx += (t[0] - p.x) * .012; p.vy += (t[1] - p.y) * .012;
        const dx = p.x - mx, dy = p.y - my, d2 = dx * dx + dy * dy;
        if (d2 < 16000) { const f = (16000 - d2) / 16000 * 3.2, d = Math.sqrt(d2) || 1; p.vx += dx / d * f; p.vy += dy / d * f; }
        p.vx *= .86; p.vy *= .86; p.x += p.vx; p.y += p.vy;
        cx.fillStyle = p.o ? '#ff6100' : 'rgba(244,240,232,.9)';
        cx.fillRect(p.x, p.y, p.r, p.r);
      }
    }
    requestAnimationFrame(loop);
  })();
}

/* services preview follow */
const sp = $('#sprev');
if (sp) {
  let px = 0, py = 0, tx = 0, ty = 0;
  $$('.srow').forEach((r, i) => {
    r.addEventListener('mouseenter', () => { sp.classList.add('on'); $$('#sprev>*').forEach((m, j) => m.classList.toggle('on', j === i)); const v = sp.children[i]; if (v && v.tagName === 'VIDEO') v.play().catch(() => {}); });
    r.addEventListener('mouseleave', () => sp.classList.remove('on'));
  });
  addEventListener('pointermove', e => { tx = e.clientX; ty = e.clientY; });
  (function f() { px += (tx - px) * .14; py += (ty - py) * .14; sp.style.left = px + 'px'; sp.style.top = py + 'px'; requestAnimationFrame(f); })();
}

/* method horizontal scroll */
const m = $('.method');
if (m) {
  const rail = $('.rail', m), bar = $('.prog i', m);
  const upd = () => { const r = m.getBoundingClientRect(), tot = m.offsetHeight - innerHeight, p = Math.min(1, Math.max(0, -r.top / tot)), max = rail.scrollWidth - innerWidth + 48; rail.style.transform = `translate3d(${-p * max}px,0,0)`; bar.style.width = p * 100 + '%'; };
  addEventListener('scroll', upd, { passive: true }); addEventListener('resize', upd); upd();
}

/* work filters + hover video */
$$('.filters button').forEach(b => b.addEventListener('click', () => {
  $$('.filters button').forEach(x => x.classList.toggle('on', x === b));
  const f = b.dataset.f; $$('.case').forEach(c => c.style.display = f === '*' || c.dataset.t.includes(f) ? '' : 'none');
}));
$$('.case video,.reel video').forEach(v => {
  const host = v.closest('.case,.reel');
  host.addEventListener('mouseenter', () => v.play().catch(() => {}));
  host.addEventListener('mouseleave', () => v.pause());
});
$$('.reel').forEach(r => r.addEventListener('click', () => { const v = $('video', r); v.muted = !v.muted; v.play(); $('.snd', r).textContent = v.muted ? '♪ Toca para sonido' : '♪ Sonando'; radioPause(); }));
const vio = new IntersectionObserver(es => es.forEach(e => { const v = e.target; if (!e.isIntersecting) v.pause(); else if (matchMedia('(hover:none)').matches) v.play().catch(() => {}); }), { threshold: .5 });
$$('.reel video').forEach(v => vio.observe(v));

/* counters */
const cio = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return; const el = e.target, to = +el.dataset.to, pre = el.dataset.pre || '', suf = el.dataset.suf || '', dec = +(el.dataset.dec || 0); let t0 = null;
  const step = t => { t0 ??= t; const k = Math.min(1, (t - t0) / 1600), v = to * (1 - Math.pow(1 - k, 3)); el.textContent = pre + v.toFixed(dec).replace('.', ',') + suf; if (k < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step); cio.unobserve(el);
}), { threshold: .6 });
$$('[data-to]').forEach(el => cio.observe(el));

/* quote */
const q = $('#q');
if (q) {
  const pages = $$('.pg', q), dots = $$('.steps i', q); let k = 0;
  const show = i => { k = i; pages.forEach((p, j) => p.classList.toggle('on', j === i)); dots.forEach((d, j) => d.classList.toggle('on', j <= i)); $('#qback').style.visibility = i ? 'visible' : 'hidden'; $('#qnext').textContent = i === pages.length - 2 ? 'Enviar por WhatsApp' : 'Siguiente →'; $('#qnext').style.display = i === pages.length - 1 ? 'none' : ''; $('#qerr').textContent = ''; };
  window.openQuote = svc => { q.classList.add('on'); document.body.style.overflow = 'hidden'; if (svc) $$('input[name=s]', q).forEach(c => { if (c.value === svc) c.checked = true; }); show(0); track('quote_open', { svc }); };
  const close = () => { q.classList.remove('on'); document.body.style.overflow = ''; };
  $('#qx').addEventListener('click', close); q.addEventListener('click', e => { if (e.target === q) close(); });
  addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  $$('[data-quote]').forEach(b => b.addEventListener('click', e => { e.preventDefault(); openQuote(b.dataset.quote); }));
  $('#qback').addEventListener('click', () => show(Math.max(0, k - 1)));
  const val = n => $$(`[name=${n}]:checked`, q).map(i => i.value);
  $('#qnext').addEventListener('click', () => {
    if (k === 0 && !val('s').length) return $('#qerr').textContent = 'Elige al menos un servicio.';
    if (k === pages.length - 2) {
      const f = n => ($(`[name=${n}]`, q).value || '').trim();
      if (!f('nombre') || (!f('wa') && !f('email'))) return $('#qerr').textContent = 'Déjanos tu nombre y un WhatsApp o correo.';
      const msg = `Hola Creatives FULL House, quiero una cotización.%0A%0A*Servicios:* ${val('s').join(', ')}%0A*Etapa:* ${val('etapa').join(', ') || '-'}%0A*Inversión estimada:* ${val('pres').join(', ') || '-'}%0A*Para cuándo:* ${val('plazo').join(', ') || '-'}%0A%0A*Nombre:* ${f('nombre')}%0A*Empresa:* ${f('empresa') || '-'}%0A*País:* ${f('pais') || '-'}%0A*Correo:* ${f('email') || '-'}%0A*WhatsApp:* ${f('wa') || '-'}%0A%0A${encodeURIComponent(f('msg'))}`;
      $('#qmail').href = `mailto:${MAIL}?subject=${encodeURIComponent('Cotización · ' + val('s').join(', '))}&body=${msg.replace(/\*/g, '')}`;
      window.open(`https://wa.me/${WA}?text=${msg}`, '_blank');
      track('quote_sent', { services: val('s').join(',') });
    }
    show(k + 1);
  });
}

/* radio: FULL House FM */
const R = window.CFH_RADIO || [];
let yp = null, on = false, want = false;
const fm = $('#fm'), fb = $$('.fm');
function radioPause() { if (yp && on) yp.pauseVideo(); }
window.radioPause = radioPause;
function setPlay(v) { on = v; fb.forEach(b => b.classList.toggle('play', v)); const pp = $('#fm .pp'); if (pp) pp.textContent = v ? '❚❚' : '▶'; }
function now() { const id = yp.getVideoData?.().video_id, r = R.find(x => x[0] === id); if (r) { $('#fmt').textContent = r[1]; $('#fma').textContent = r[2]; } }
function loadYT() {
  if (window.__yt) return; window.__yt = 1;
  window.onYouTubeIframeAPIReady = () => { yp = new YT.Player('fmv', { width: '100%', height: '100%', playerVars: { playsinline: 1, controls: 0, rel: 0 }, events: {
    onReady: () => { yp.cuePlaylist(R.map(r => r[0]), (Math.random() * R.length) | 0); setTimeout(() => { yp.setShuffle(true); yp.setLoop(true); if (want) { yp.playVideo(); want = false; } }, 400); },
    onStateChange: e => { if (e.data === 1) { setPlay(true); now(); } else if (e.data === 2 || e.data === 0) setPlay(false); }, onError: () => yp.nextVideo() } }); };
  const s = document.createElement('script'); s.src = 'https://www.youtube.com/iframe_api'; document.body.appendChild(s);
}
fb.forEach(b => b.addEventListener('click', e => { e.preventDefault(); loadYT(); const o = !fm.classList.contains('on'); fm.classList.toggle('on', o); if (o) { if (yp && yp.playVideo) yp.playVideo(); else want = true; track('radio_open'); } }));
if (fm) {
  $('#fmx').addEventListener('click', () => fm.classList.remove('on'));
  $('#fm .pp').addEventListener('click', () => yp && (on ? yp.pauseVideo() : yp.playVideo()));
  $('#fmn').addEventListener('click', () => yp && yp.nextVideo());
  $('#fmp').addEventListener('click', () => yp && yp.previousVideo());
}
$$('a[href^="https://wa.me"]').forEach(a => a.addEventListener('click', () => track('whatsapp_click')));
})();
