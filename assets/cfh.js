(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const WA = '573046140934', MAIL = 'agency@creativesfullhouse.com';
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
$$('.split').forEach(el => { const out = []; const W = (h) => `<span class="w"><span>${h}</span></span>`; el.childNodes.forEach(nd => { if (nd.nodeType === 3) nd.textContent.split(/(\s+)/).forEach(t => { if (t) out.push(/^\s+$/.test(t) ? ' ' : W(t)); }); else if (nd.nodeName === 'BR') out.push('<br>'); else if (nd.nodeType === 1) nd.textContent.split(/(\s+)/).forEach(t => { if (!t) return; if (/^\s+$/.test(t)) { out.push(' '); return; } const c = nd.cloneNode(false); c.textContent = t; out.push(W(c.outerHTML)); }); }); el.innerHTML = out.join(''); });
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
if (m && !matchMedia('(max-width:760px)').matches) {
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
})();

/* diagnóstico de marca en 60 segundos */
(() => {
  const g = document.getElementById('dgame'); if (!g) return;
  const track = (n, p) => { try { window.dataLayer && dataLayer.push({ event: n, ...p }); } catch (e) { } };
  const PIL = { e: ['Estrategia', 'consultoria-de-marca', 'Consultoría de marca y negocio'], i: ['Identidad', 'branding', 'Branding y framework de marca'], w: ['Web', 'paginas-web', 'Páginas web y UX/UI'], a: ['Automatización', 'automatizaciones', 'Respuesta y seguimiento por WhatsApp'], c: ['Contenido', 'produccion-audiovisual', 'Producción audiovisual'], g: ['Growth', 'growth-y-pauta', 'Growth, pauta y redes'] };
  const Q = [
    ['e', '¿Puedes explicar en una frase por qué te eligen a ti y no a la competencia?'],
    ['i', '¿Tu logo, colores y tipografías se ven iguales en todos lados?'],
    ['w', '¿Tu web carga rápido en el celular y lleva a WhatsApp o a comprar en un toque?'],
    ['a', '¿Respondes a un cliente nuevo en menos de cinco minutos, incluso de noche?'],
    ['c', '¿Publicas contenido propio, con buena calidad, al menos cada semana?'],
    ['g', '¿Sabes cuánto te cuesta conseguir un cliente y cuánto te deja?'],
    ['a', '¿Tienes una base de datos de clientes que usas para que vuelvan?'],
    ['i', '¿Tu marca se ve al nivel de lo que cobras?']
  ];
  const body = document.getElementById('dbody'), prog = document.getElementById('dprog'), ring = document.getElementById('dring'), secEl = document.getElementById('dsec'), ptsEl = document.getElementById('dpts');
  let i = 0, ans = [], pts = 0, left = 60, tm = null, done = false, lock = false;
  const C = 119.4;
  prog.innerHTML = Q.map(() => '<i></i>').join('');
  const tick = () => { left--; secEl.textContent = left; ring.style.strokeDashoffset = C * (1 - left / 60); g.classList.toggle('hurry', left <= 10); if (left <= 0) end(true); };
  function start() { i = 0; ans = []; pts = 0; left = 60; done = false; ptsEl.textContent = 0; secEl.textContent = 60; ring.style.strokeDashoffset = 0; g.classList.remove('hurry'); [...prog.children].forEach(x => x.className = ''); clearInterval(tm); tm = setInterval(tick, 1000); ask(); track('diag_start', {}); }
  function ask() {
    const [p, t] = Q[i]; lock = false;
    body.innerHTML = `<div class="dq"><span class="k">${String(i + 1).padStart(2, '0')} / ${String(Q.length).padStart(2, '0')} · ${PIL[p][0]}</span><h3>${t}</h3><div class="dans"><button data-v="2">Sí, totalmente <small>1</small></button><button data-v="1">A medias <small>2</small></button><button data-v="0">Todavía no <small>3</small></button></div></div>`;
    body.querySelectorAll('.dans button').forEach(b => b.addEventListener('click', () => pick(+b.dataset.v, b)));
  }
  function pick(v, b) {
    if (lock || done) return; lock = true; b?.classList.add('pick');
    ans.push(v); const bonus = v === 2 ? (left > 40 ? 15 : 10) : v === 1 ? 5 : 0; pts += bonus; ptsEl.textContent = pts;
    prog.children[i].className = v === 2 ? 'y' : v === 1 ? 'm' : 'n';
    if (bonus) { const s = document.createElement('span'); s.className = 'dpop'; s.textContent = '+' + bonus; body.appendChild(s); }
    setTimeout(() => { i++; if (i >= Q.length) end(false); else ask(); }, 380);
  }
  function end(timeout) {
    if (done) return; done = true; clearInterval(tm);
    while (ans.length < Q.length) ans.push(0);
    const per = {}; Q.forEach(([p], k) => { per[p] = per[p] || [0, 0]; per[p][0] += ans[k]; per[p][1] += 2; });
    const score = Math.round(ans.reduce((a, b) => a + b, 0) / (Q.length * 2) * 100);
    const rows = Object.keys(per).map(k => [k, Math.round(per[k][0] / per[k][1] * 100)]).sort((a, b) => a[1] - b[1]);
    const weak = rows.filter(r => r[1] < 100).slice(0, 2).map(r => r[0]);
    const lvl = score < 40 ? ['Marca en obra negra', 'Hay buen material, pero hoy tu marca está dejando ventas sobre la mesa. La buena noticia: lo primero que se arregla es lo que más se nota.'] : score < 75 ? ['Marca en construcción', 'Tienes bases sólidas y algunos huecos que cuestan clientes todos los días. Con dos o tres ajustes bien elegidos, el salto se siente rápido.'] : ['Marca lista para escalar', 'Tu marca está en forma. El siguiente paso es acelerar: más alcance, más automatización y contenido que trabaje por ti.'];
    const first = PIL[weak[0] || 'g'];
    body.innerHTML = `<div class="dres"><span class="k" style="font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:var(--mute)">${timeout ? 'Se acabó el tiempo · ' : ''}Salud de tu marca</span><div class="sc"><b>${score}</b><span>/ 100 · ${pts} puntos</span></div><h3>${lvl[0]}</h3><p>${lvl[1]}</p><div class="dbars">${rows.slice().sort((a, b) => b[1] - a[1]).map(([k, v]) => `<div><span>${PIL[k][0]}</span><i><em style="--v:${v / 100}"></em></i><span>${v}%</span></div>`).join('')}</div>${weak.length ? `<div class="drec">${weak.map(k => `<a href="/servicios/${PIL[k][1]}">Mejorar ${PIL[k][0].toLowerCase()} →</a>`).join('')}</div>` : ''}<div class="dcta"><a class="btn" href="#cotizar" id="dq">Cotizar con mi diagnóstico</a><button class="btn ghost" id="dagain">Jugar otra vez</button></div></div>`;
    requestAnimationFrame(() => setTimeout(() => body.querySelectorAll('.dbars em').forEach(e => e.style.transform = `scaleX(${e.style.getPropertyValue('--v')})`), 60));
    document.getElementById('dq').addEventListener('click', e => { e.preventDefault(); track('diag_quote', { score }); if (window.openQuote) { openQuote(first[2]); const ta = document.querySelector('#q textarea[name=msg]'); if (ta && !ta.value) ta.value = `Hice el diagnóstico de marca: ${score}/100 (${lvl[0]}). Lo más débil: ${weak.map(k => PIL[k][0].toLowerCase()).join(' y ') || 'nada, quiero escalar'}.`; } else location.href = `https://wa.me/573046140934?text=${encodeURIComponent('Hola Creatives FULL House, hice el diagnóstico de marca: ' + score + '/100. Quiero ayuda con ' + first[2] + '.')}`; });
    document.getElementById('dagain').addEventListener('click', start);
    track('diag_end', { score, timeout });
  }
  document.getElementById('dgo').addEventListener('click', start);
  addEventListener('keydown', e => { if (done || !tm || lock || !body.querySelector('.dans')) return; const r = g.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return; const m = { '1': 2, '2': 1, '3': 0 }[e.key]; if (m != null) pick(m, body.querySelector(`.dans button[data-v="${m}"]`)); });
})();

/* Botón flotante de WhatsApp: en celular se oculta mientras hay otro botón de WhatsApp o cotizador a la vista */
(function () {
  var wa = document.querySelector('a.wa'); if (!wa || !('IntersectionObserver' in window)) return;
  var mq = matchMedia('(max-width:760px)'), seen = new Set();
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { e.isIntersecting ? seen.add(e.target) : seen.delete(e.target); });
    wa.classList.toggle('off', mq.matches && seen.size > 0);
  }, { rootMargin: '0px 0px -10px 0px' });
  document.querySelectorAll('a[href*="wa.me"]:not(.wa), [data-quote]').forEach(function (el) { if (!el.closest('#q, nav, header, .nav, .menu, .mnav, footer')) io.observe(el); });
  mq.addEventListener && mq.addEventListener('change', function () { wa.classList.toggle('off', mq.matches && seen.size > 0); });
})();
