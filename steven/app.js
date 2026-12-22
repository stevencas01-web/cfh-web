import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const eo = t => 1 - Math.pow(1 - t, 3);
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const TOUCH = matchMedia('(hover: none)').matches;
const M = '';
const pad = n => String(n).padStart(2, '0');

/* ---------- content ---------- */
// v: [file, 'v' vertical | 'h' horizontal, full version], i: images, cov: cover image
const P = [
  { n: 'Cocora', c: 'Cocora', r: 'Rebranding · Lanzamiento', p: 'Barranquilla', y: '2025', b: 'Rebranding integral y campaña de lanzamiento de la nueva línea corporal: posicionamiento, concepto, dirección de arte y dirección audiovisual de principio a fin.', v: [['cocora_a', 'v', 'cocora_a_full'], ['cocora_b', 'h', 'cocora_b_full']], i: ['cocora_3', 'cocora_1', 'cocora_2'], cov: 'cocora_3' },
  { n: 'Hex Fest', c: 'Hex Fest', r: 'Lanzamiento · Campaña', p: 'Barranquilla', y: '2025', b: 'Concepto y campaña de lanzamiento del festival: narrativa, dirección de arte y piezas audiovisuales para redes y pauta.', v: [['hex_a', 'v', 'hex_full']], i: ['hex_1'], cov: 'hex_1' },
  { n: 'Trading Solutions', c: 'Trading Solutions', r: 'Rebranding · Comunicación', p: 'Miami', y: '2024', b: 'Rebranding y lanzamiento del nuevo dominio: concepto narrativo, nueva identidad visual y gestión de la comunicación interna y externa de la marca.', v: [['trading', 'v', 'trading_full']], i: ['trading_1'], cov: 'trading_1' },
  { n: 'Escenario', c: 'Proyecto universitario', r: 'Concepto · Diseño de estudio', p: 'Bogotá', y: '2026', b: 'Concepto y diseño de un estudio de radio y streaming universitario: set al aire, laboratorio de clases, recorrido 3D, rider técnico, propuesta académica y dirección del proyecto.', v: [], i: ['esc_prod', 'esc_mesa', 'esc_set', 'esc_ext'], cov: 'esc_prod' },
  { n: 'Velotti', c: 'Velotti', r: 'Creación de marca · Identidad', p: '', y: '', b: 'Creación de marca: posicionamiento, identidad visual y sistema de aplicaciones digitales y físicas.', v: [], i: ['velotti_1', 'velotti_2', 'velotti_3'], cov: 'velotti_1' },
  { n: 'Mayor', c: 'Mayor', r: 'Creación de marca · Identidad', p: '', y: '', b: 'Creación de marca: concepto, identidad visual y sistema de papelería y aplicaciones.', v: [], i: ['mayor_1'], cov: 'mayor_1' },
  { n: 'Cuervo', c: 'Cuervo', r: 'Creación de marca · Packaging', p: '', y: '', b: 'Creación de marca: identidad visual, packaging y sistema de piezas de marca.', v: [], i: ['cuervo_1'], cov: 'cuervo_1' },
  { n: 'ÖZÜ Essential Beauty', c: 'ÖZÜ', r: 'Creación de marca · Identidad', p: '', y: '', b: 'Creación de marca para una línea de belleza esencial: identidad, empaque y aplicaciones en espacio.', v: [], i: ['ozu_1'], cov: 'ozu_1' },
  { n: 'Mosaic', c: 'Mosaic', r: 'Rebranding · Identidad', p: '', y: '', b: 'Rebranding de identidad: evolución del logotipo y del sistema visual de la marca. Arrastra la línea para ver el antes y el después.', ba: ['mosaic_antes', 'mosaic_despues', 'Logo anterior', 'Nueva identidad'], v: [], i: [], cov: 'mosaic_1' },
  { n: 'Cultus Coffee', c: 'Cultus', r: 'Rebranding · Packaging', p: '', y: '', b: 'Rebranding de una marca de café de especialidad: de Plántula a Cultus, con nueva identidad y packaging. Arrastra la línea para ver el antes y el después.', ba: ['cultus_antes', 'cultus_despues', 'Plántula Coffee', 'Cultus Coffee'], v: [], i: [], cov: 'cultus_1' },
  { n: 'Congreso Nacional de Seguridad Vial', c: 'Ministerio de Transporte', r: 'Lanzamiento · Evento', p: 'Bogotá', y: '2023', b: 'Concepto, identidad visual y producción del congreso nacional, desde el evento mismo hasta todas sus piezas de comunicación.', v: [], i: ['congreso_1'], cov: 'congreso_1' },
  { n: 'Premio Nacional de Periodismo', c: 'Ministerio de Transporte', r: 'Lanzamiento · Evento', p: 'Bogotá', y: '2023', b: 'Creación de la primera edición del Premio Nacional de Periodismo de Seguridad Vial, desde el formato hasta la identidad visual.', v: [], i: ['premio_1'], cov: 'premio_1' },
  { n: 'Enzo Terraza', c: 'La Villa', r: 'Brand management · Producción audiovisual', p: 'Barranquilla', y: '2026', b: 'Dirección de marca y producciones audiovisuales de campaña para la pizzería italiana del grupo: la votación de Pizza Master 2026, el Mundial en la Terraza y La Italiana, concursante oficial de Burger Master 2026.', v: [['enzo_pizza', 'v', 'enzo_pizza_full'], ['enzo_mundial', 'v', 'enzo_mundial_full'], ['enzo_italiana', 'v', 'enzo_italiana_full']], i: ['lv_40', 'lv_45', 'lv_46', 'carta_enzoH-01'], cov: 'lv_45' },
  { n: 'La Villa', c: 'Grupo gastronómico premium', r: 'Brand Manager', p: 'Barranquilla', y: '2026', b: 'Brand management de un portafolio de marcas gastronómicas y un mall, con un equipo de 25 personas: benchmark, posicionamiento, arquitectura de marca, rebranding, lanzamientos, ATL, BTL, ecosistema digital y KPIs.', v: [], i: ['lv_01', 'web_villa_1', 'web_villa_2', 'lv_12'], cov: 'web_villa_2' },
  { n: 'Marfil Steak House', c: 'La Villa', r: 'Rebranding · Go-to-market', p: 'Barranquilla', y: '2026', b: 'Rebranding integral de un steakhouse: concepto, naming, identidad y propuesta de valor, con un lanzamiento en tres fases sobre una inversión de $350M COP.', v: [], i: ['lv_21', 'lv_23', 'lv_29', 'lv_28', 'carta_marfilH-1'], cov: 'lv_21' },
  { n: 'Kizuna', c: 'La Villa', r: 'Ecosistema digital · UX/UI', p: 'Barranquilla', y: '2026', b: 'Cocina nikkei y asiática: identidad, carta de coctelería, carta física y ecosistema digital completo con carta digital, reservas, links y panel de operación.', v: [], i: ['lv_58', 'web_kizuna_1', 'web_kizuna_2', 'lv_60', 'carta_kizH-01'], cov: 'web_kizuna_1' },
  { n: 'Amalín', c: 'La Villa', r: 'Identidad · Digital · Editorial', p: 'Barranquilla', y: '2026', b: 'Dos marcas de la casa: Amalín Arte & Cocina y Amalín Coffee Boutique. Identidad, carta física, carta digital y web con sección de eventos para cotizar.', v: [], i: ['lv_50', 'lv_55', 'web_amalin_1', 'web_amalin_carta', 'lv_32', 'carta_amaH-01'], cov: 'lv_50' },
  { n: 'Revolver', c: 'Revolver', r: 'Campañas · Moda', p: 'Buenos Aires', y: '2018', b: 'Campañas de producto y moda, y dirección del área creativa de la marca, de la comunicación interna a la externa.', v: [], i: ['revolver_2', 'revolver_1', 'revolver_3', 'revolver_4'], cov: 'revolver_2' },
  { n: 'Sir Fausto', c: 'Sir Fausto', r: 'Branding · Franquicias · Producción audiovisual', p: 'Buenos Aires', y: '2018', b: 'Estrategia de branding, campañas de producto y dirección audiovisual, con sistemas de marca para franquicias que permitieron una expansión escalable.', yt: '50mdejTssxs', v: [], i: ['fausto_1', 'fausto_2', 'fausto_3'], cov: 'fausto_1' },
  { n: 'Youth x Powerhouse', c: 'Hillsong Buenos Aires', r: 'Eventos · Campañas', p: 'Buenos Aires', y: '2017', b: 'Campañas de eventos y congresos juveniles, obras teatrales y liderazgo de equipos creativos.', v: [], i: ['youth_1', 'youth_2'], cov: 'youth_1' },
  { n: 'Dale!', c: 'Dale!', r: 'Rebranding · Audiovisual', p: 'Buenos Aires', y: '2020', b: 'Rebranding de la compañía: identidad, narrativa y sistema visual para su posicionamiento nacional, con un equipo de 10 personas.', v: [], i: [], cov: '' },
  { n: 'Telefe & MTV', c: 'Telefe · MTV', r: 'Producción ejecutiva', p: 'Buenos Aires', y: '2012', b: 'Producción de entretenimiento y contenido digital de punta a punta: presupuestos, cronogramas y equipos técnicos y creativos.', v: [], i: [], cov: '' }
];
const N = P.length;

const REELS = [
  ['enzo_pizza', 'Enzo Terraza', 'Pizza Master 2026', 'enzo_pizza_full'],
  ['enzo_mundial', 'Enzo Terraza', 'El Mundial en la Terraza', 'enzo_mundial_full'],
  ['enzo_italiana', 'Enzo Terraza', 'La Italiana · Burger Master', 'enzo_italiana_full'],
  ['yt:50mdejTssxs', 'Sir Fausto', 'Campaña audiovisual', 'yt:50mdejTssxs'],
  ['cocora_a', 'Cocora', 'Lanzamiento línea corporal', 'cocora_a_full'],
  ['cocora_b', 'Cocora', 'Campaña de lanzamiento', 'cocora_b_full'],
  ['hex_a', 'Hex Fest', 'Campaña de lanzamiento', 'hex_full'],
  ['trading', 'Trading Solutions', 'Rebranding', 'trading_full']
];

const DIGI = [
  { t: 'Portal La Villa Mall', d: 'Una casa con cinco mundos en un solo recorrido: restaurantes, club, bonos, eventos y experiencias, con reserva para cualquier restaurante desde el portal.', u: 'lavillamall.com', v: 'web_live_villa', href: 'https://lavillamall.com/', mods: ['Portal', 'Reservas', 'Club', 'Eventos', 'Bonos'] },
  { t: 'Kizuna · Asian Nikkei', d: 'Web de marca, carta digital, reservas, links y un panel de operación para el host. Una web que también trabaja en el salón.', u: 'kizunaasiannikkei.com', v: 'web_live_kizuna', sv: 'carta_live_kizuna', href: 'https://kizunaasiannikkei.com/', mods: ['Web', 'Carta digital', 'Reservas', 'Links', 'Panel host'] },
  { t: 'Amalín Arte & Cocina', d: 'La web del restaurante con su carta y una sección de eventos para cotizar desde el primer clic, sobre el mismo sistema de Kizuna.', u: 'amalinarteycocina.com', v: 'web_live_amalin', sv: 'carta_live_amalin', href: 'https://amalinarteycocina.com/', mods: ['Web', 'Carta digital', 'Eventos', 'Reservas'] },
  { t: 'Carta digital Amalín', d: 'Carta digital del Coffee Boutique: buscador, secciones por momento del día y llamado al mesero desde la mesa.', u: 'amalincoffee.com/menu', live: 'https://amalincoffee.com/menu/', href: 'https://amalincoffee.com/menu/', mods: ['Carta digital', 'Buscador', 'Llamar mesero'] },
  { t: 'Sistema de gestión La Villa', d: 'La operación de toda la casa en una sola herramienta: ingreso por área y por restaurante, KPIs del día, tareas, reservas, compras e inventario. Yo definí la estructura, el flujo de trabajo y la experiencia de usuario.', u: 'gestión · la villa', os: true, mods: ['Operación', 'Marketing', 'Finanzas', 'Por restaurante', 'KPIs'] }
];
const OSHTML = `<div class="os"><aside><div class="lg">LA VILLA · OS</div><a class="on">Operación</a><a>Marketing</a><a>Finanzas</a><a>Compras</a><a>Inventarios</a><a>Reservas</a><a>Personal</a><a>Capacitaciones</a></aside><main><div class="tabs" id="osTabs"><b class="on">Toda la casa</b><b>Marfil</b><b>Enzo</b><b>Kizuna</b><b>Amalín</b></div><div class="kpis" id="osKpis"></div><div class="board"><div class="col"><h5>Por hacer</h5><div class="tk">Montaje evento corporativo · 80 pax<span>Kizuna · viernes</span></div><div class="tk b">Pedido de proteínas semana 52<span>Compras</span></div><div class="tk g">Capacitación servicio de vinos<span>Marfil · equipo de sala</span></div></div><div class="col"><h5>En curso</h5><div class="tk">Campaña Navidad en la Terraza<span>Marketing · Enzo</span></div><div class="tk b">Conteo de inventario de barra<span>Amalín</span></div></div><div class="col"><h5>Listo</h5><div class="tk g">Carta digital actualizada<span>Kizuna</span></div><div class="tk g">Horarios de diciembre aprobados<span>Personal</span></div></div></div></main><div class="note">Concepto UX · datos de ejemplo</div></div>`;
const OSK = [[['Reservas hoy', '64', '+12%'], ['Ocupación', '78%', '+6 pts'], ['Tareas abiertas', '23', '7 urgentes'], ['Stock crítico', '5', 'ítems']], [['Reservas hoy', '14', '+3'], ['Ticket prom.', '$182k', '+4%'], ['Tareas', '6', '2 urgentes'], ['Stock crítico', '1', 'ítem']], [['Reservas hoy', '18', '+5'], ['Ticket prom.', '$74k', '+2%'], ['Tareas', '5', '1 urgente'], ['Stock crítico', '2', 'ítems']], [['Reservas hoy', '21', '+4'], ['Ticket prom.', '$126k', '+7%'], ['Tareas', '7', '3 urgentes'], ['Stock crítico', '1', 'ítem']], [['Reservas hoy', '11', '+1'], ['Ticket prom.', '$96k', '+3%'], ['Tareas', '5', '1 urgente'], ['Stock crítico', '1', 'ítem']]];


const BOOKS = {"marfil": {"n": "Marfil Steak House", "sub": "Carta de cocina", "p": ["carta_marfilH-1", "cp_marf-1", "cp_marf-2", "cp_marf-3", "cp_marf-4"]}, "kizc": {"n": "Kizuna Asian Nikkei", "sub": "Carta de cocina", "p": ["cp_kizc-01", "cp_kizc-02", "cp_kizc-03", "cp_kizc-04", "cp_kizc-05", "cp_kizc-06", "cp_kizc-07", "cp_kizc-08", "cp_kizc-09", "cp_kizc-10"], "tall": 1}, "kizb": {"n": "Kizuna Asian Nikkei", "sub": "Barra y bodega", "p": ["cp_kizb-1", "cp_kizb-2", "cp_kizb-3", "cp_kizb-4", "cp_kizb-5", "cp_kizb-6", "cp_kizb-7"], "tall": 1}, "amac": {"n": "Amalín Arte & Cocina", "sub": "Carta de cocina", "p": ["cp_amac-01", "cp_amac-02", "cp_amac-03", "cp_amac-04", "cp_amac-05", "cp_amac-06", "cp_amac-07", "cp_amac-08", "cp_amac-09", "cp_amac-10", "cp_amac-11", "cp_amac-12", "cp_amac-13", "cp_amac-14", "cp_amac-15", "cp_amac-16", "cp_amac-17"]}, "amab": {"n": "Amalín Arte & Cocina", "sub": "Carta de barra", "p": ["cp_amab-01", "cp_amab-02", "cp_amab-03", "cp_amab-04", "cp_amab-05", "cp_amab-06", "cp_amab-07", "cp_amab-08", "cp_amab-09", "cp_amab-10", "cp_amab-11", "cp_amab-12"]}, "enzo": {"n": "Enzo Terraza", "sub": "Carta", "p": ["cp_enzo-01", "cp_enzo-02", "cp_enzo-03", "cp_enzo-04", "cp_enzo-05", "cp_enzo-06", "cp_enzo-07", "cp_enzo-08", "cp_enzo-09", "cp_enzo-10", "cp_enzo-11"]}};
const CARTAS = [['marfil', 0], ['kizc', 0], ['amac', 0], ['enzo', 0], ['enzo', 4], ['amab', 0], ['kizb', 0], ['amac', 7]];

const BRANDS = [
  { n: 'Dirección', s: 'creativa', d: 'Concepto, guion, arte y set. Del brief a la pieza final, con criterio de marca en cada plano.', bg: '#ff4a1c', ink: '#0a0a0a', im: ['fausto_1', 'revolver_2', 'cocora_2'] },
  { n: 'Brand', s: 'management', d: 'Benchmark, posicionamiento, arquitectura de marca y portafolio, gestionado con KPIs y presupuesto.', bg: '#f2b705', ink: '#0a0a0a', im: ['lv_01', 'lv_21', 'lv_58'] },
  { n: 'Estrategia', s: 'y framework', d: 'Propósito, arquetipo, propuesta de valor y tono: el sistema que ordena cada decisión de marca.', bg: '#e9e4d8', ink: '#0a0a0a', im: ['cultus_antes', 'cultus_despues', 'mosaic_despues'] },
  { n: 'Producción', s: 'audiovisual', d: 'Campañas, reels, lanzamientos y contenido en serie. Años de set en Telefe, MTV y marcas de moda.', bg: '#141414', ink: '#f1ece2', im: ['revolver_1', 'velotti_1', 'youth_1'] },
  { n: 'UX/UI', s: 'y ecosistemas', d: 'Webs, cartas digitales, reservas y paneles de operación diseñados como un solo sistema.', bg: '#1a2350', ink: '#ffffff', im: ['web_kizuna_1', 'web_amalin_1', 'web_villa_1'] },
  { n: 'Growth', s: 'y automatización con IA', d: 'Pauta, CRM y flujos con IA que convierten. Proyectos desde $20M COP con ROAS 1.8.', bg: '#0e7a52', ink: '#f3efe6', im: ['trading_1', 'hex_1', 'ozu_1'] },
  { n: 'Liderazgo', s: 'de 10 a 50+ personas', d: 'Equipos creativos y de producción en lanzamientos de hasta $4.000M COP, en Colombia, Argentina, Panamá, Costa Rica y Uruguay.', bg: '#a3191f', ink: '#fff4ec', im: ['congreso_1', 'premio_1', 'mayor_1'] }
];

const TRAY = [
  ['2026', 'La Villa', 'Brand Manager · equipo de 25', 'Barranquilla, Colombia'],
  ['2022-2026', 'Creatives FULL House', 'Fundador · Brand & Growth Lead · equipos de 50+', 'Colombia · Panamá · Costa Rica · Uruguay'],
  ['2020-2021', 'Dale!', 'Rebranding y audiovisual · equipo de 10', 'Buenos Aires, Argentina'],
  ['2018-2020', 'Sir Fausto', 'Branding y franquicias · Revolver · Levi\'s · Bullbenny · Herencia', 'Buenos Aires, Argentina'],
  ['2015-2017', 'Telefe & MTV', 'Producción de entretenimiento y contenido digital', 'Buenos Aires, Argentina'],
  ['2012-2015', 'Telefe', 'Trayectoria temprana en producción', 'Buenos Aires, Argentina']
];
const CHIPS = ['Brand management', 'Benchmark', 'Posicionamiento', 'Arquitectura de marca', 'Go-to-market', 'ATL · BTL', 'Growth y pauta', 'CRM', 'KPIs', 'UX/UI', 'Automatización', 'IA', 'Producción audiovisual', 'Liderazgo de equipos'];
const TOOLS = ['HubSpot', 'Salesforce', 'Mailchimp', 'Meta Ads', 'Google Ads', 'GA4', 'Looker Studio', 'Power BI', 'Figma', 'Adobe CC', 'Shopify', 'Webflow', 'Framer', 'Notion', 'Monday', 'Metricool'];

/* ---------- build DOM ---------- */
const YTI = id => `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`;
const ytFrame = id => `<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1&playsinline=1" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen style="width:min(92vw,1100px);aspect-ratio:16/9;border:0;border-radius:12px;background:#000"></iframe>`;
$('#track').innerHTML = REELS.map((r, i) => `<div class="reel${r[0].startsWith('yt:') ? ' wide' : ''}" data-i="${i}" data-cursor="Ver con sonido"><span class="tag mono">${pad(i + 1)}</span>${r[0].startsWith('yt:') ? `<img src="${YTI(r[0].slice(3))}" onerror="this.onerror=null;this.src=this.src.replace('maxresdefault','hqdefault')" alt="${r[1]}" loading="lazy" style="width:100%;height:100%;object-fit:cover"><span class="play">▶</span>` : `<video muted loop playsinline preload="none" poster="${M}${r[0]}_poster.jpg" src="${M}${r[0]}.mp4"></video>`}<span class="snd mono">♪ Sonido</span><div class="cap"><span class="mono">${r[1]}</span><b>${r[2]}</b></div></div>`).join('');
$('#steps').innerHTML = DIGI.map((s, i) => `<div class="step"><span class="mono">${pad(i + 1)} / ${pad(DIGI.length)}</span><b>${s.t}</b><p>${s.d}</p><div class="mods">${s.mods.map(m => `<span>${m}</span>`).join('')}</div></div>`).join('');
$('#dots').innerHTML = DIGI.map(() => '<i></i>').join('');
$('#wview').innerHTML = DIGI.map(s => s.os ? OSHTML : s.live ? `<div class="lvw"><iframe data-src="${s.live}" title="${s.t}"></iframe></div>` : `<video data-src="${M}${s.v}.mp4" poster="${M}${s.v}_poster.jpg" muted loop playsinline preload="none"></video>`).join('');
$('#sview').innerHTML = DIGI.map((s, i) => s.sv ? `<video data-i="${i}" data-src="${M}${s.sv}.mp4" poster="${M}${s.sv}_poster.jpg" muted loop playsinline preload="none"></video>` : '').join('');
function digiFit() { $$('#wview .lvw iframe').forEach(f => { const w = f.parentElement.clientWidth || 800; const k = w / 1280; f.style.transform = `scale(${k})`; f.style.height = (f.parentElement.clientHeight / k) + 'px'; }); }
addEventListener('resize', digiFit);
function digiMedia(i) {
  const vw = [...$('#wview').children];
  vw.forEach((el, j) => { const md = el.tagName === 'VIDEO' ? el : el.querySelector('iframe'); if (!md) return; if (j === i && md.dataset.src && !md.src) { md.src = md.dataset.src; if (md.tagName === 'IFRAME') digiFit(); } if (md.tagName === 'VIDEO') { j === i ? md.play().catch(() => { }) : md.pause(); } });
  $$('#sview video').forEach(v => { const on = +v.dataset.i === i; v.classList.toggle('on', on); if (on) { if (!v.src) v.src = v.dataset.src; v.play().catch(() => { }); } else v.pause(); });
}
{ const kp = $('#osKpis'), tb = [...$('#osTabs').children]; let oi = 0; const paint = () => { kp.innerHTML = OSK[oi].map(k => `<div class="kpi"><small>${k[0]}</small><strong>${k[1]}</strong><em>${k[2]}</em></div>`).join(''); tb.forEach((t, j) => t.classList.toggle('on', j === oi)); }; paint(); tb.forEach((t, j) => t.addEventListener('click', e => { e.stopPropagation(); oi = j; paint(); })); setInterval(() => { if (DIGI[digiI]?.os) { oi = (oi + 1) % OSK.length; paint(); } }, 2600); }
$('#brows').innerHTML = BRANDS.map((b, i) => `<div class="brow" data-i="${i}"><span class="mono">${pad(i + 1)}</span><b>${b.n} <span class="it" style="font-size:.45em">${b.s}</span></b><p>${b.d}</p></div>`).join('');
$('#trows').innerHTML = TRAY.map(t => `<div class="trow"><span class="mono">${t[0]}</span><b>${t[1]}</b><span>${t[2]}</span><span class="mono">${t[3]}</span></div>`).join('');
$('#chips').innerHTML = CHIPS.map(c => `<span>${c}</span>`).join('');
$('#marq').innerHTML = [...TOOLS, ...TOOLS].map(t => `<span>${t}</span>`).join('');
$('#wlist').innerHTML = P.map((p, i) => `<div class="row" data-i="${i}" data-cursor="Abrir"><span class="mono">${pad(i + 1)}</span><b>${p.n}</b><span class="mono hide">${p.r}</span><span class="mono hide">${p.c}</span><span class="mono">${p.y}</span></div>`).join('');

// manifesto words
{
  const el = $('#mtext'); const out = [];
  el.childNodes.forEach(nd => {
    if (nd.nodeType === 3) nd.textContent.split(/(\s+)/).forEach(w => out.push(w.trim() ? `<span>${w}</span>` : w));
    else out.push(`<span class="it">${nd.textContent}</span>`);
  });
  el.innerHTML = out.join('');
}

/* ---------- smooth scroll ---------- */
let lenis = null;
import('https://cdn.jsdelivr.net/npm/lenis@1.1.13/dist/lenis.mjs').then(m => {
  if (RM) return;
  lenis = new m.default({ lerp: .085, smoothWheel: true });
  if (document.body.classList.contains('locked')) lenis.stop();
}).catch(() => { });
function goTo(el) { if (lenis) lenis.scrollTo(el, { duration: 1.6 }); else el.scrollIntoView({ behavior: RM ? 'auto' : 'smooth' }); }
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]'); if (!a) return;
  const t = document.getElementById(a.getAttribute('href').slice(1)); if (!t) return;
  e.preventDefault(); goTo(t);
});

/* ---------- layout metrics ---------- */
const S = {};
function measure() { for (const id of ['hero', 'manifesto', 'reels', 'work', 'digital', 'cartas']) { const el = document.getElementById(id); S[id] = { top: el.offsetTop, h: el.offsetHeight }; } }
const prog = id => { const s = S[id]; return clamp((scrollY - s.top) / Math.max(1, s.h - innerHeight)); };
const inView = id => { const s = S[id]; return scrollY + innerHeight > s.top && scrollY < s.top + s.h; };

/* ---------- WebGL ---------- */
const canvas = $('#gl');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
const envTex = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), .04).texture;

// Scene A: supernova of cubes that becomes the name
const sA = new THREE.Scene(); sA.environment = envTex;
const camA = new THREE.PerspectiveCamera(35, 1, .1, 300); camA.position.set(0, 0, 34);
const gA = new THREE.Group(); sA.add(gA);
const key = new THREE.DirectionalLight(0xfff1e0, 1.4); key.position.set(6, 10, 12); sA.add(key);
const glow = new THREE.PointLight(0xff4a1c, 0, 40, 1.6); glow.position.set(0, 0, 8); sA.add(glow);

let NA = 0, mesh = null, Ppos, Pvel, Ptxt, Psph, Psct, Pface, Prot, Pdel, Cface, Ctxt, cubeS = .3, faceS = .3, textW = 20, colT = -1;
const cubeMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .34, metalness: .08 });
const tmpC = new THREE.Color();

function samplePts(d, W, H, target, test) {
  let step = 3, pts;
  for (; ;) { pts = []; for (let y = 0; y < H; y += step) for (let x = 0; x < W; x += step) { const o = (y * W + x) * 4; if (test(d, o)) pts.push([x, y, o]); } if (pts.length <= target || step > 24) break; step++; }
  return { pts, step };
}
function buildCubes() {
  const W = 1200, H = 520, c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d'); g.fillStyle = '#fff'; g.textAlign = 'center';
  g.font = '400 250px Anton, Impact, sans-serif';
  g.fillText('STEVEN', W / 2, 242); g.fillText('CASTRO', W / 2, 505);
  const d = g.getImageData(0, 0, W, H).data;
  const T = samplePts(d, W, H, innerWidth < 700 ? 1500 : 2400, (d, o) => d[o + 3] > 140), pts = T.pts, step = T.step;
  let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (const [x, y] of pts) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  const k = .03, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2; textW = (x1 - x0) * k; cubeS = step * k * .9;
  NA = pts.length;
  // face of the emoji
  let face = [], fstep = 6, fd = null, FW = 1, FH = 1;
  const em = IMG.steven_emoji;
  if (em) {
    FW = em.naturalWidth; FH = em.naturalHeight; const fc = document.createElement('canvas'); fc.width = FW; fc.height = FH;
    const fg = fc.getContext('2d'); fg.drawImage(em, 0, 0); fd = fg.getImageData(0, 0, FW, FH).data;
    const F = samplePts(fd, FW, FH, NA, (d, o) => d[o + 3] > 150); face = F.pts; fstep = F.step;
  }
  const kf = 18.5 / FH; faceS = fstep * kf * 1.02;
  Ppos = new Float32Array(NA * 3); Pvel = new Float32Array(NA * 3); Ptxt = new Float32Array(NA * 3); Psph = new Float32Array(NA * 3); Psct = new Float32Array(NA * 3); Pface = new Float32Array(NA * 3); Prot = new Float32Array(NA * 4); Pdel = new Float32Array(NA);
  Cface = new Float32Array(NA * 3); Ctxt = new Float32Array(NA * 3);
  const ga = Math.PI * (3 - Math.sqrt(5));
  const order = pts.map((_, i) => i).sort(() => Math.random() - .5);
  const fo = face.map((_, i) => i).sort(() => Math.random() - .5);
  for (let i = 0; i < NA; i++) {
    const [x, y] = pts[i], i3 = i * 3;
    Ptxt[i3] = (x - cx) * k; Ptxt[i3 + 1] = -(y - cy) * k + .8; Ptxt[i3 + 2] = (Math.random() - .5) * .35;
    const j = order[i], yy = 1 - (j / (NA - 1)) * 2, rr = Math.sqrt(1 - yy * yy), th = ga * j, R = 1 + (Math.random() - .5) * .14;
    Psph[i3] = Math.cos(th) * rr * R; Psph[i3 + 1] = yy * R; Psph[i3 + 2] = Math.sin(th) * rr * R;
    Psct[i3] = (Math.random() - .5) * 64; Psct[i3 + 1] = (Math.random() - .5) * 40; Psct[i3 + 2] = -24 + Math.random() * 34;
    Prot[i * 4] = Math.random() * 6.28; Prot[i * 4 + 1] = Math.random() * 6.28; Prot[i * 4 + 2] = Math.random() * 6.28; Prot[i * 4 + 3] = .4 + Math.random() * 1.6;
    Pdel[i] = ((x - x0) / (x1 - x0)) * .7 + Math.random() * .25;
    const r = Math.random(); tmpC.set(r < .075 ? 0xff4a1c : r < .17 ? 0x2a2826 : 0xf1ece2); Ctxt[i3] = tmpC.r; Ctxt[i3 + 1] = tmpC.g; Ctxt[i3 + 2] = tmpC.b;
    if (face.length) {
      const extra = i >= face.length, fp = face[extra ? fo[i % face.length] : (face.length > NA ? Math.floor(i * face.length / NA) : i)];
      const nx = (fp[0] - FW / 2) / (FW / 2), ny = (fp[1] - FH * .42) / (FH * .62);
      Pface[i3] = (fp[0] - FW / 2) * kf; Pface[i3 + 1] = -(fp[1] - FH / 2) * kf + .4; Pface[i3 + 2] = 2.4 * Math.sqrt(Math.max(0, 1 - nx * nx - ny * ny)) - (extra ? .6 : 0);
      tmpC.setRGB(Math.pow(fd[fp[2]] / 255, 1.25), Math.pow(fd[fp[2] + 1] / 255, 1.25), Math.pow(fd[fp[2] + 2] / 255, 1.25), THREE.SRGBColorSpace); Cface[i3] = tmpC.r; Cface[i3 + 1] = tmpC.g; Cface[i3 + 2] = tmpC.b;
    } else { Pface[i3] = Psph[i3] * 7.5; Pface[i3 + 1] = Psph[i3 + 1] * 7.5; Pface[i3 + 2] = Psph[i3 + 2] * 7.5; Cface[i3] = Ctxt[i3]; Cface[i3 + 1] = Ctxt[i3 + 1]; Cface[i3 + 2] = Ctxt[i3 + 2]; }
    Ppos[i3] = Pface[i3] + (Math.random() - .5) * 30; Ppos[i3 + 1] = Pface[i3 + 1] + (Math.random() - .5) * 30; Ppos[i3 + 2] = Pface[i3 + 2] - 10 - Math.random() * 20;
  }
  mesh = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), cubeMat, NA);
  mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage); mesh.frustumCulled = false;
  for (let i = 0; i < NA; i++) mesh.setColorAt(i, tmpC.setRGB(Cface[i * 3], Cface[i * 3 + 1], Cface[i * 3 + 2]));
  gA.add(mesh);
  fitA();
}
function fitA() {
  const vh = 2 * camA.position.z * Math.tan(THREE.MathUtils.degToRad(camA.fov / 2)), vw = vh * camA.aspect;
  gA.userData.s = Math.min(1, vw * .86 / textW);
  gA.userData.sf = Math.min(1, vh * .78 / 18.5, vw * .9 / (18.5 * .8));
}

const dummy = new THREE.Object3D();
let phase = 'gate', hold = 0, burstT = 0, tA = 0, spin = 0;
const mouse = { x: 0, y: 0, nx: 0, ny: 0, sx: 0, sy: 0 };
const mw = new THREE.Vector3(), tmpV = new THREE.Vector3();
function stepA(dt, heroP) {
  tA += dt; const f = Math.min(3, dt * 60);
  const s = gA.userData.s || 1, sf = gA.userData.sf || 1;
  gA.scale.setScalar(lerp(gA.scale.x, phase === 'gate' ? lerp(sf, Math.min(1, s * 1.1), ease(hold)) : s, .06));
  gA.rotation.y = lerp(gA.rotation.y, mouse.sx * .3, .05); gA.rotation.x = lerp(gA.rotation.x, -mouse.sy * .15, .05);
  tmpV.set(mouse.nx, mouse.ny, .5).unproject(camA).sub(camA.position).normalize();
  const tt = -camA.position.z / tmpV.z; mw.copy(camA.position).addScaledVector(tmpV, tt); gA.worldToLocal(mw);
  let k = .045, damp = .86, amt = 1, e = 0, h = 0, R = 7.5;
  if (phase === 'gate') { h = ease(hold); spin += dt * (hold * 6); R = 7.5 * (1 - .65 * h); glow.intensity = hold * 300; amt = h; }
  else if (phase === 'burst') { burstT += dt; damp = .965; k = 0; glow.intensity *= .9; if (burstT > .5) phase = 'text'; }
  else { burstT += dt; e = ease(clamp(heroP * 1.15)); amt = e; glow.intensity = lerp(glow.intensity, 40 + e * 60, .05); }
  // colors: face while waiting, brand colors once it ignites
  const cm = phase === 'gate' ? h : 1;
  if (Math.abs(cm - colT) > .002) { colT = cm; for (let i = 0; i < NA; i++) { const i3 = i * 3; mesh.setColorAt(i, tmpC.setRGB(lerp(Cface[i3], Ctxt[i3], cm), lerp(Cface[i3 + 1], Ctxt[i3 + 1], cm), lerp(Cface[i3 + 2], Ctxt[i3 + 2], cm))); } mesh.instanceColor.needsUpdate = true; }
  const cs = Math.cos(spin), sn = Math.sin(spin), mr = phase === 'gate' ? 2.2 : 3.2, mp = phase === 'gate' ? .12 : .32;
  const size = phase === 'gate' ? lerp(faceS, cubeS * .72, h) : cubeS;
  for (let i = 0; i < NA; i++) {
    const i3 = i * 3; let tx = null, ty = 0, tz = 0;
    if (phase === 'gate') {
      const sx = Psph[i3] * R, sy = Psph[i3 + 1] * R, sz = Psph[i3 + 2] * R;
      const bx = sx * cs - sz * sn, bz = sx * sn + sz * cs;
      const br = Math.sin(tA * 1.6 + Pface[i3 + 1] * .3) * .12 * (1 - h);
      tx = lerp(Pface[i3], bx, h); ty = lerp(Pface[i3 + 1] + br, sy, h); tz = lerp(Pface[i3 + 2], bz, h);
    }
    else if (phase === 'text' && burstT - .5 > Pdel[i] * .9) {
      tx = lerp(Ptxt[i3], Psct[i3], e); ty = lerp(Ptxt[i3 + 1], Psct[i3 + 1], e) + Math.sin(tA * 1.3 + i) * .03 * (1 - e) + e * Math.sin(tA * .3 + i) * 1.5; tz = lerp(Ptxt[i3 + 2], Psct[i3 + 2], e);
    }
    if (tx !== null) {
      const kk = phase === 'gate' ? .06 : k;
      Pvel[i3] += (tx - Ppos[i3]) * kk * f; Pvel[i3 + 1] += (ty - Ppos[i3 + 1]) * kk * f; Pvel[i3 + 2] += (tz - Ppos[i3 + 2]) * kk * f;
    }
    const dx = Ppos[i3] - mw.x, dy = Ppos[i3 + 1] - mw.y, d2 = dx * dx + dy * dy;
    if (d2 < mr * mr && phase !== 'burst' && !TOUCH) { const d = Math.sqrt(d2) + 1e-4, p = (1 - d / mr) * mp * f; Pvel[i3] += dx / d * p; Pvel[i3 + 1] += dy / d * p; Pvel[i3 + 2] += p * .8; }
    const dm = Math.pow(damp, f);
    Pvel[i3] *= dm; Pvel[i3 + 1] *= dm; Pvel[i3 + 2] *= dm;
    Ppos[i3] += Pvel[i3] * f; Ppos[i3 + 1] += Pvel[i3 + 1] * f; Ppos[i3 + 2] += Pvel[i3 + 2] * f;
    const sp = Math.abs(Pvel[i3]) + Math.abs(Pvel[i3 + 1]);
    const ra = clamp(amt + sp * 2, 0, 1);
    const rt = tA * Prot[i * 4 + 3] * (phase === 'text' ? e : phase === 'gate' ? h : 1);
    dummy.position.set(Ppos[i3], Ppos[i3 + 1], Ppos[i3 + 2]);
    dummy.rotation.set((Prot[i * 4] + rt) * ra, (Prot[i * 4 + 1] + rt) * ra, Prot[i * 4 + 2] * ra);
    dummy.scale.setScalar(size * (1 + e * .6));
    dummy.updateMatrix();
    mesh.setMatrixAt(i, dummy.matrix);
  }
  mesh.instanceMatrix.needsUpdate = true;
  glow.position.set(mw.x * .5, mw.y * .5, 9);
}
function burst() {
  phase = 'burst'; burstT = 0;
  for (let i = 0; i < NA; i++) { const i3 = i * 3, l = Math.hypot(Ppos[i3], Ppos[i3 + 1], Ppos[i3 + 2]) + .01, f = .9 + Math.random() * 1.4; Pvel[i3] = Ppos[i3] / l * f; Pvel[i3 + 1] = Ppos[i3 + 1] / l * f; Pvel[i3 + 2] = Ppos[i3 + 2] / l * f + Math.random() * .4; }
}

// Scene B: helix tower of projects
const sB = new THREE.Scene();
const camB = new THREE.PerspectiveCamera(32, 1, .1, 300); camB.position.set(0, 1.6, 25);
const helix = new THREE.Group(); sB.add(helix);
const HR = 7.4, PER = 8, STEP = Math.PI * 2 / PER, PITCH = .66;
const PW = 2 * Math.PI * HR / PER * .9, PH = PW * .64;
const planes = [];
const vsh = `varying vec2 vUv;uniform float uVel,uHover,uTime;void main(){vUv=uv;vec3 p=position;p.y+=sin(uv.x*3.14159)*uVel*.9;vec3 n=normalize(vec3(p.x,0.,p.z));p+=n*uHover*.45;p.y+=sin(uv.x*6.28+uTime*2.)*uHover*.06;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`;
const fsh = `uniform sampler2D uTex;uniform float uHover,uFocus,uVel;uniform vec2 uScale;varying vec2 vUv;void main(){vec2 uv=(vUv-.5)*uScale+.5;float s=clamp(abs(uVel)*.035,0.,.05);vec3 c;c.r=texture2D(uTex,uv+vec2(s,0.)).r;c.g=texture2D(uTex,uv).g;c.b=texture2D(uTex,uv-vec2(s,0.)).b;float g=dot(c,vec3(.299,.587,.114));float k=clamp(uFocus*.55+uHover,0.,1.);vec3 col=mix(vec3(g),c,k);col*=mix(.28,1.,clamp(uFocus*.8+uHover,0.,1.));if(!gl_FrontFacing)col*=.22;float e=smoothstep(0.,.012,vUv.x)*smoothstep(0.,.012,1.-vUv.x)*smoothstep(0.,.02,vUv.y)*smoothstep(0.,.02,1.-vUv.y);gl_FragColor=vec4(col*e,1.);
#include <colorspace_fragment>
}`;
function coverScale(ia) { const pa = PW / PH; return ia > pa ? new THREE.Vector2(pa / ia, 1) : new THREE.Vector2(1, ia / pa); }
function typeTex(p) {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 655; const g = c.getContext('2d');
  g.fillStyle = '#ff4a1c'; g.fillRect(0, 0, 1024, 655); g.fillStyle = '#0a0a0a';
  g.font = '400 190px Anton, Impact, sans-serif'; g.fillText(p.n.toUpperCase(), 40, 610);
  g.font = '28px Mono, monospace'; g.fillText((p.r + ' · ' + p.p + ' ' + p.y).toUpperCase(), 44, 70);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
const IMG = {};
function buildHelix() {
  const geo = new THREE.PlaneGeometry(PW, PH, 40, 1), pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) { const x = pos.getX(i), ph = x / HR; pos.setXYZ(i, HR * Math.sin(ph), pos.getY(i), HR * Math.cos(ph)); }
  P.forEach((p, i) => {
    let tex, ia;
    if (p.cov && IMG[p.cov]) { tex = new THREE.Texture(IMG[p.cov]); tex.colorSpace = THREE.SRGBColorSpace; tex.needsUpdate = true; ia = IMG[p.cov].naturalWidth / IMG[p.cov].naturalHeight; }
    else { tex = typeTex(p); ia = 1024 / 655; }
    tex.anisotropy = 4;
    const mat = new THREE.ShaderMaterial({ vertexShader: vsh, fragmentShader: fsh, side: THREE.DoubleSide, uniforms: { uTex: { value: tex }, uHover: { value: 0 }, uFocus: { value: 0 }, uVel: { value: 0 }, uTime: { value: 0 }, uScale: { value: coverScale(ia) } } });
    const m = new THREE.Mesh(geo, mat); m.rotation.y = i * STEP; m.position.y = -i * PITCH; m.userData = { i, tex, ia };
    helix.add(m); planes.push(m);
  });
}
let fiS = 0, fiV = 0, hovered = -1, hv = null;
const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), v1 = new THREE.Vector3(), v2 = new THREE.Vector3();
function setHoverVideo(i) {
  if (hv) { hv.el.pause(); hv.el.removeAttribute('src'); const pm = planes[hv.i]; pm.material.uniforms.uTex.value = pm.userData.tex; pm.material.uniforms.uScale.value = coverScale(pm.userData.ia); hv.t.dispose(); hv = null; }
  if (i < 0 || !P[i].v.length) return;
  const el = document.createElement('video'); el.src = M + P[i].v[0][0] + '.mp4'; el.muted = true; el.loop = true; el.playsInline = true;
  const t = new THREE.VideoTexture(el); t.colorSpace = THREE.SRGBColorSpace; hv = { i, el, t };
  el.addEventListener('loadeddata', () => { if (!hv || hv.i !== i) return; const pm = planes[i]; pm.material.uniforms.uTex.value = t; pm.material.uniforms.uScale.value = coverScale(el.videoWidth / el.videoHeight); });
  el.play().catch(() => { });
}
let wlistOn = false, hudI = -1;
function stepB(dt, wp, t) {
  const fi = wp * (N - 1), prev = fiS; fiS = lerp(fiS, fi, .08); fiV = lerp(fiV, (fiS - prev) / Math.max(dt, .001), .1);
  helix.rotation.y = -fiS * STEP + mouse.sx * .08;
  const cy = -fiS * PITCH; camB.position.y = lerp(camB.position.y, cy + 1.7 - mouse.sy * .6, .1); camB.position.x = lerp(camB.position.x, mouse.sx * 1.2, .05);
  camB.lookAt(0, cy, 0);
  let h = -1;
  if (!TOUCH && !wlistOn) {
    ndc.set(mouse.nx, mouse.ny); ray.setFromCamera(ndc, camB);
    const hits = ray.intersectObjects(planes, false);
    for (const hit of hits) { v1.set(hit.point.x, 0, hit.point.z); v2.subVectors(camB.position, hit.point); v2.y = 0; if (v1.dot(v2) > 0) { h = hit.object.userData.i; break; } }
  }
  if (h !== hovered) { hovered = h; setHoverVideo(h); cursorHint(h >= 0 ? 'Ver' : ''); }
  for (const m of planes) {
    const u = m.material.uniforms, i = m.userData.i;
    let a = (i - fiS) * STEP; a = Math.atan2(Math.sin(a), Math.cos(a));
    const vy = Math.abs(i - fiS) / PER;
    u.uFocus.value = clamp(1 - Math.abs(a) / (STEP * 1.3)) * clamp(1 - vy * .6);
    u.uHover.value = lerp(u.uHover.value, i === hovered ? 1 : 0, .1);
    u.uVel.value = clamp(fiV * .12, -1, 1); u.uTime.value = t;
  }
  const ci = clamp(Math.round(fiS), 0, N - 1);
  if (ci !== hudI) setHud(ci);
}
function setHud(i) {
  hudI = i; const p = P[i];
  $('#hnum').textContent = `${pad(i + 1)} / ${pad(N)}`; $('#hnm').textContent = p.n;
  $('#hmeta').textContent = [p.r, p.c, p.p, p.y].filter(Boolean).join(' · ');
  $('#wt').textContent = p.n;
}

function resize() {
  const w = innerWidth, h = innerHeight; renderer.setSize(w, h, false);
  camA.aspect = camB.aspect = w / h; camA.updateProjectionMatrix(); camB.updateProjectionMatrix();
  camB.position.z = w < 700 ? 50 : 22.5; camB.fov = w < 700 ? 38 : 32; camB.updateProjectionMatrix();
  if (NA) fitA(); measure();
}
addEventListener('resize', resize);

/* ---------- loader ---------- */
let loaded = 0, total = 0, shown = 0, ready = false;
function loadImg(k, ext = '.jpg') { total++; return new Promise(r => { const i = new Image(); i.decoding = 'async'; i.onload = () => { IMG[k] = i; loaded++; r(); }; i.onerror = () => { loaded++; r(); }; i.src = M + k + ext; }); }
const pre = [...new Set(P.map(p => p.cov).filter(Boolean))].map(k => loadImg(k)); pre.push(loadImg('steven_emoji', '.png'));
const fontsP = Promise.all(['400 100px Anton', '400 20px Mono', 'italic 30px Serif', '500 20px "Inter Tight"'].map(f => document.fonts.load(f).catch(() => { })));
Promise.all([...pre, fontsP, new Promise(r => setTimeout(r, 900))]).then(() => { ready = true; });

/* ---------- gate ---------- */
const gate = $('#gate'), gp = $('#gp');
let holding = false, entered = false, gateOn = false;
gate.addEventListener('pointerdown', e => { if (e.target.closest('#skip')) return; holding = true; try { gate.setPointerCapture(e.pointerId); } catch (x) { } });
for (const ev of ['pointerup', 'pointercancel', 'lostpointercapture']) gate.addEventListener(ev, () => holding = false);
addEventListener('keydown', e => { if (e.code === 'Space' && gateOn && !entered) { e.preventDefault(); holding = true; } if (e.key === 'Escape') { closeLb(); closeCase(); } });
addEventListener('keyup', e => { if (e.code === 'Space') holding = false; });
$('#skip').addEventListener('click', () => enter());
function enter() {
  if (entered || !built) return; entered = true; holding = false;
  burst(); document.body.classList.add('in');
  const fl = document.createElement('div'); fl.style.cssText = 'position:fixed;inset:0;z-index:45;background:#fff8ef;pointer-events:none;transition:opacity 1.1s ease-out';
  document.body.appendChild(fl); requestAnimationFrame(() => requestAnimationFrame(() => { fl.style.opacity = 0; }));
  setTimeout(() => fl.remove(), 1300);
  gate.classList.add('gone'); document.body.classList.remove('locked'); lenis?.start();
  setTimeout(() => { $('#top').classList.add('on'); }, 700);
  measure();
}
$('#heroBot').style.opacity = 0;

/* ---------- reels ---------- */
const reelEls = $$('.reel');
const vio = new IntersectionObserver(es => es.forEach(e => { const v = e.target.querySelector('video'); if (!v) return; if (e.isIntersecting) v.play().catch(() => { }); else v.pause(); }), { threshold: .3 });
reelEls.forEach(r => { vio.observe(r); r.addEventListener('click', () => { const R = REELS[+r.dataset.i]; radioPause(); openLb(R[3].startsWith('yt:') ? ytFrame(R[3].slice(3)) : `<video src="${M}${R[3]}.mp4" autoplay playsinline controls></video>`, `${R[1]} · ${R[2]}`); }); });
let rx = 0, rv = 0;

/* ---------- work list toggle ---------- */
$$('.tog button').forEach(b => b.addEventListener('click', () => {
  wlistOn = b.dataset.v === 'list'; $$('.tog button').forEach(x => x.classList.toggle('on', x === b));
  $('#wlist').classList.toggle('on', wlistOn); if (wlistOn) lenis?.stop(); else lenis?.start();
}));
const peek = $('#peek');
$$('#wlist .row').forEach(r => {
  const i = +r.dataset.i;
  r.addEventListener('mouseenter', () => { const p = P[i]; peek.style.backgroundImage = p.cov ? `url(${M}${p.cov}.jpg)` : 'none'; peek.style.backgroundColor = p.cov ? '#222' : '#ff4a1c'; peek.style.opacity = 1; });
  r.addEventListener('mouseleave', () => peek.style.opacity = 0);
  r.addEventListener('click', () => openCase(i));
});
$('#hopen').addEventListener('click', () => openCase(hudI < 0 ? 0 : hudI));
addEventListener('click', e => {
  if (!entered || active !== 'B' || hovered < 0) return;
  if (e.target.closest('button,a,#wlist,.whead,#hud,#case,#lb')) return;
  openCase(hovered);
});

$('#win').addEventListener('click', e => { const d = DIGI[Math.max(0, digiI)]; if (d.os || d.live) return; openLb(`<div style="display:grid;gap:16px;justify-items:center;width:min(94vw,1300px)"><video src="${M}${d.v}.mp4" autoplay muted loop playsinline controls style="width:100%;max-height:78vh;border-radius:10px;background:#000"></video><a href="${d.href}" target="_blank" rel="noopener" class="mono" style="color:#f1ece2;border:1px solid rgba(241,236,226,.4);border-radius:99px;padding:12px 20px;text-decoration:none">Abrir sitio real ↗</a></div>`, d.t + ' · recorrido real'); });
/* ---------- cartas: libro ---------- */
let bk = null;
function openBook(id, start) {
  const B = BOOKS[id], two = innerWidth > 900, step = two ? 2 : 1;
  let i = two ? Math.max(0, start - (start % 2)) : start;
  openLb(`<div class="book${B.tall ? ' tall' : ''}"><div class="bhead"><div><span class="mono">${B.sub}</span><b>${B.n}</b></div><span class="mono" id="bnum"></span></div><div class="bstage" id="bstage"></div><div class="bnav"><button class="mono" id="bprev">← Anterior</button><div class="bthumbs" id="bthumbs">${B.p.map((p, j) => `<img data-j="${j}" src="${M}${p}.jpg" alt="">`).join('')}</div><button class="mono" id="bnext">Siguiente →</button></div></div>`, 'Carta física · ' + B.n);
  const st = $('#bstage'), th = [...$('#bthumbs').children];
  const draw = (dir) => {
    const pages = B.p.slice(i, i + step);
    st.innerHTML = `<div class="spread ${dir > 0 ? 'fwd' : dir < 0 ? 'back' : ''}">${pages.map(p => `<img src="${M}${p}.jpg" alt="Página">`).join('')}</div>`;
    $('#bnum').textContent = `${String(i + 1).padStart(2, '0')}${pages.length > 1 ? '-' + String(i + 2).padStart(2, '0') : ''} / ${String(B.p.length).padStart(2, '0')}`;
    th.forEach((t, j) => t.classList.toggle('on', j >= i && j < i + step));
    th[i]?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
    if (B.p[i + step]) new Image().src = M + B.p[i + step] + '.jpg';
  };
  const go = d => { const n = i + d * step; if (n < 0 || n >= B.p.length) return; i = n; draw(d); };
  $('#bprev').onclick = e => { e.stopPropagation(); go(-1); };
  $('#bnext').onclick = e => { e.stopPropagation(); go(1); };
  st.onclick = e => { e.stopPropagation(); const r = st.getBoundingClientRect(); go(e.clientX > r.left + r.width / 2 ? 1 : -1); };
  th.forEach(t => t.onclick = e => { e.stopPropagation(); const j = +t.dataset.j; i = two ? j - (j % 2) : j; draw(0); });
  let sx = null; st.ontouchstart = e => sx = e.touches[0].clientX; st.ontouchend = e => { if (sx == null) return; const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1); sx = null; };
  bk = go; draw(0);
}
addEventListener('keydown', e => { if (!bk || !lb.classList.contains('on') || !$('#bstage')) return; if (e.key === 'ArrowRight') bk(1); if (e.key === 'ArrowLeft') bk(-1); });
/* ---------- cartas digitales ---------- */
const LIVE = [
  { n: 'Kizuna', s: 'Asian Nikkei', c: '#c0392b', u: 'https://kizunaasiannikkei.com/menu/', v: 'carta_live_kizuna' },
  { n: 'Amalín', s: 'Arte & Cocina', c: '#5f8f74', u: 'https://amalinarteycocina.com/menu/', v: 'carta_live_amalin' },
  { n: 'Amalín', s: 'Coffee Boutique · en vivo', c: '#17553a', u: 'https://amalincoffee.com/menu/', live: 1 },
  { n: 'Enzo', s: 'Terraza · pizzería', c: '#ff6a00', u: 'https://enzoterraza.com/menu/', v: 'carta_live_enzo' },
  { n: 'Marfil', s: 'Steak House', c: '#b98a5a', u: 'https://marfilsteakhouse.com/menu/', v: 'carta_live_marfil' }
];
const cards = [], cardL = [];
{
  const list = $('#clist'), scr = $('#cscr'), open = $('#copen'), live = $('#clive'); let ci = -1, io = null;
  list.innerHTML = LIVE.map((c, i) => `<button data-i="${i}" style="--c:${c.c}" data-cursor="Ver carta"><i></i><span><b>${c.n}</b><small>${c.s}</small></span><em>${c.live ? 'En vivo' : 'Recorrido'}</em></button>`).join('');
  const btns = [...list.children];
  const fit = () => { const f = scr.querySelector('iframe'); if (f) { const k = scr.clientWidth / 390; f.style.transform = `scale(${k})`; f.style.height = (scr.clientHeight / k) + 'px'; } };
  const show = i => {
    if (i === ci) return; ci = i; const c = LIVE[i];
    btns.forEach((b, j) => b.classList.toggle('on', j === i));
    open.href = c.u;
    scr.parentElement.classList.add('sw');
    setTimeout(() => {
      scr.querySelectorAll('video,iframe').forEach(e => e.remove());
      if (c.live) { scr.insertAdjacentHTML('afterbegin', `<iframe src="${c.u}" title="Carta digital ${c.n}" loading="lazy"></iframe>`); fit(); live.innerHTML = '<b>●</b> Carta en vivo, puedes tocarla'; }
      else { scr.insertAdjacentHTML('afterbegin', `<video src="${M}${c.v}.mp4" poster="${M}${c.v}_poster.jpg" muted loop playsinline autoplay preload="metadata"></video>`); const v = scr.querySelector('video'); v.play().catch(() => { }); live.textContent = 'Recorrido real de la carta · ' + c.n + ' ' + c.s.split(' ·')[0]; }
      scr.parentElement.classList.remove('sw');
    }, 300);
  };
  btns.forEach(b => b.addEventListener('click', () => show(+b.dataset.i)));
  addEventListener('resize', fit);
  io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting && ci < 0) show(0); const v = scr.querySelector('video'); if (v) e.isIntersecting ? v.play().catch(() => { }) : v.pause(); }), { threshold: .2 });
  io.observe($('#cartas'));
}

/* ---------- reveals ---------- */
const rio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); rio.unobserve(e.target); } }), { threshold: .06 });
$$('.trow').forEach(el => rio.observe(el));
const gio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.querySelectorAll('.rv').forEach((r, k) => setTimeout(() => r.classList.add('in'), k * 180)); gio.unobserve(e.target); } }), { threshold: .05 });
if ($('.rgrid')) gio.observe($('.rgrid'));
const nio = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return; nio.unobserve(e.target);
  const b = e.target, n = +b.dataset.n, pf = b.dataset.pre || '', suf = b.dataset.suf || '', sm = b.querySelector('small')?.outerHTML || '', t0 = performance.now();
  const tick = now => { const p = clamp((now - t0) / 1600), v = Math.round(eo(p) * n); b.innerHTML = pf + v.toLocaleString('es-CO') + suf + sm; if (p < 1) requestAnimationFrame(tick); };
  requestAnimationFrame(tick);
}), { threshold: .5 });
$$('#nums b').forEach(b => nio.observe(b));

/* ---------- brands ---------- */
const mar = $('#marcas'), bpeek = $('#bpeek'); let bTimer = null, bIdx = 0;
$$('.brow').forEach(r => {
  const b = BRANDS[+r.dataset.i];
  r.addEventListener('mouseenter', () => {
    mar.style.setProperty('--bb', b.bg); mar.style.setProperty('--bi', b.ink);
    bpeek.innerHTML = b.im.map((k, j) => `<img src="${M}${k}.jpg" alt="" style="opacity:${j ? 0 : 1};transition:opacity .4s">`).join(''); bpeek.style.opacity = TOUCH ? 0 : 1; bIdx = 0;
    clearInterval(bTimer); bTimer = setInterval(() => { const ims = bpeek.querySelectorAll('img'); if (!ims.length) return; ims[bIdx].style.opacity = 0; bIdx = (bIdx + 1) % ims.length; ims[bIdx].style.opacity = 1; }, 750);
  });
});
mar.addEventListener('mouseleave', () => { mar.style.removeProperty('--bb'); mar.style.removeProperty('--bi'); bpeek.style.opacity = 0; clearInterval(bTimer); });
let bpx = 0, bpy = 0;

/* ---------- case ---------- */
const caseEl = $('#case'), cw = $('#cw');
function openCase(i) {
  const p = P[i];
  const vv = p.v.filter(v => v[1] === 'v'), hvv = p.v.filter(v => v[1] === 'h');
  const vid = (f, full) => full && full !== f ? `<video src="${M}${full}.mp4" poster="${M}${f}_poster.jpg" preload="metadata" playsinline controls></video>` : `<video src="${M}${f}.mp4" poster="${M}${f}_poster.jpg" autoplay muted loop playsinline></video>`;
  const nx = (i + 1) % N;
  cw.innerHTML = `<h3>${p.n}</h3>
  <div class="meta mono"><div><span>Cliente</span>${p.c}</div><div><span>Rol</span>${p.r}</div>${p.p ? `<div><span>Lugar</span>${p.p}</div>` : ''}${p.y ? `<div><span>Año</span>${p.y}</div>` : ''}</div>
  <p class="body">${p.b}</p>
  ${p.yt ? `<div class="ytw" data-yt="${p.yt}" data-cursor="Reproducir"><img src="${YTI(p.yt)}" onerror="this.onerror=null;this.src=this.src.replace('maxresdefault','hqdefault')" alt="${p.n}"><span class="mono">▶ Ver campaña con sonido</span></div>` : ''}
  ${p.ba ? `<div class="ba" data-cursor="Arrastra"><img src="${M}${p.ba[1]}.jpg" alt="${p.ba[3]}"><div class="bef"><img src="${M}${p.ba[0]}.jpg" alt="${p.ba[2]}"></div><div class="hdl"><i>⟷</i></div><span class="mono l">Antes · ${p.ba[2]}</span><span class="mono r">Después · ${p.ba[3]}</span></div><div class="bagrid"><figure><img src="${M}${p.ba[0]}.jpg" alt=""><figcaption class="mono">Antes</figcaption></figure><figure><img src="${M}${p.ba[1]}.jpg" alt=""><figcaption class="mono">Después</figcaption></figure></div>` : ''}
  ${vv.length ? `<div class="vg">${vv.map(v => vid(v[0], v[2])).join('')}</div>` : ''}
  <div class="hg">${hvv.map(v => `<div class="full">${vid(v[0])}</div>`).join('')}${p.i.map((k, j) => `<img src="${M}${k}.jpg" alt="${p.n}" loading="lazy" class="${(j === 0 && !vv.length) || (p.i.length % 2 === 0 && !vv.length && j === p.i.length - 1) || (p.i.length % 2 === 1 && vv.length && j === p.i.length - 1) ? 'full' : ''}">`).join('')}</div>
  ${!p.v.length && !p.i.length && !p.yt ? '<p class="mono" style="color:var(--mute)">Material visual del proyecto en preparación.</p>' : ''}
  <div class="next" id="cnext" data-cursor="Siguiente"><div><span class="mono" style="color:var(--mute)">Siguiente proyecto</span><br><b>${P[nx].n}</b></div><span class="mono">${pad(nx + 1)} / ${pad(N)} →</span></div>`;
  cw.querySelectorAll('.hg .full video').forEach(v => v.style.cssText = 'width:100%;border-radius:10px');
  $('#cnum').textContent = `${pad(i + 1)} / ${pad(N)} · ${p.n}`;
  cw.querySelectorAll('.ytw').forEach(w => w.addEventListener('click', () => { radioPause(); w.outerHTML = ytFrame(w.dataset.yt).replace('width:min(92vw,1100px)', 'width:100%'); }));
  cw.querySelectorAll('video[controls]').forEach(v => v.addEventListener('play', () => { radioPause(); cw.querySelectorAll('video[controls]').forEach(o => { if (o !== v) o.pause(); }); }));
  cw.querySelectorAll('.ba').forEach(b => { const bef = b.querySelector('.bef'), h = b.querySelector('.hdl'); let drag = false, auto = true; const set = x => { const r = b.getBoundingClientRect(), k = Math.min(1, Math.max(0, (x - r.left) / r.width)); bef.style.clipPath = `inset(0 ${100 - k * 100}% 0 0)`; h.style.left = k * 100 + '%'; }; const go = e => { auto = false; set(e.touches ? e.touches[0].clientX : e.clientX); }; b.addEventListener('pointerdown', e => { drag = true; go(e); }); addEventListener('pointerup', () => drag = false); b.addEventListener('pointermove', e => { if (drag || e.pointerType === 'mouse') go(e); }); b.addEventListener('touchmove', go, { passive: true }); let t0 = null; const sweep = t => { if (!auto) return; t0 ??= t; const k = (t - t0) / 1000, r = b.getBoundingClientRect(); set(r.left + r.width * (.5 + Math.sin(k * 1.3) * .38)); if (k < 4.8) requestAnimationFrame(sweep); else set(r.left + r.width * .5); }; requestAnimationFrame(sweep); });
  $('#cnext').addEventListener('click', () => { caseEl.scrollTo({ top: 0 }); openCase(nx); });
  caseEl.classList.add('on'); caseEl.setAttribute('aria-hidden', 'false'); caseEl.scrollTop = 0;
  lenis?.stop(); document.body.classList.add('locked'); peek.style.opacity = 0;
}
function closeCase() {
  if (!caseEl.classList.contains('on')) return;
  caseEl.classList.remove('on'); caseEl.setAttribute('aria-hidden', 'true'); document.body.classList.remove('locked');
  cw.querySelectorAll('video').forEach(v => v.pause());
  if (!wlistOn) lenis?.start();
  setTimeout(() => { if (!caseEl.classList.contains('on')) cw.innerHTML = ''; }, 900);
}
$('#cclose').addEventListener('click', closeCase);

/* ---------- lightbox ---------- */
const lb = $('#lb');
function openLb(html, cap) { $('#lbin').innerHTML = html; $('#lbc').textContent = cap || ''; lb.classList.add('on'); lb.setAttribute('aria-hidden', 'false'); lenis?.stop(); }
function closeLb() { if (!lb.classList.contains('on')) return; lb.classList.remove('on'); lb.setAttribute('aria-hidden', 'true'); $('#lbin').innerHTML = ''; if (!caseEl.classList.contains('on') && !wlistOn) lenis?.start(); }
$('#lbx').addEventListener('click', closeLb);
lb.addEventListener('click', e => { if (e.target === lb) closeLb(); });

/* ---------- cursor + magnetic ---------- */
const cur = $('#cur'), cur2 = $('#cur2'), curL = cur2.querySelector('span'); let cx = innerWidth / 2, cy = innerHeight / 2, c2x = cx, c2y = cy, hint = '';
function cursorHint(t) { hint = t; curL.textContent = t; cur2.classList.toggle('big', !!t); }
const mags = $$('.mag');
addEventListener('pointermove', e => {
  cx = e.clientX; cy = e.clientY; mouse.x = e.clientX; mouse.y = e.clientY;
  mouse.nx = e.clientX / innerWidth * 2 - 1; mouse.ny = -(e.clientY / innerHeight * 2 - 1);
  const el = e.target.closest?.('[data-cursor]'); const t = el ? el.dataset.cursor : hint;
  curL.textContent = t; cur2.classList.toggle('big', !!t);
  if (active === 'B') $('#xy').textContent = `X ${String(Math.round(e.clientX)).padStart(4, '0')} · Y ${String(Math.round(e.clientY)).padStart(4, '0')}`;
  for (const m of mags) { const r = m.getBoundingClientRect(), mx = r.left + r.width / 2, my = r.top + r.height / 2, dx = e.clientX - mx, dy = e.clientY - my; if (Math.abs(dx) < r.width / 2 + 50 && Math.abs(dy) < r.height / 2 + 50) m.style.transform = `translate(${dx * .25}px,${dy * .3}px)`; else m.style.transform = ''; }
});

/* ---------- clock + copy ---------- */
const fmt = new Intl.DateTimeFormat('es-CO', { timeZone: 'America/Bogota', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
setInterval(() => { $('#clock').textContent = fmt.format(new Date()); }, 1000);
const copyBtn = $('#copy');
copyBtn.addEventListener('click', async () => { const addr = $('#contact .mail').textContent.trim(); try { await navigator.clipboard.writeText(addr); copyBtn.textContent = 'Copiado ✓'; } catch (x) { copyBtn.textContent = addr; } setTimeout(() => copyBtn.textContent = 'Copiar correo', 2200); });

/* ---------- main loop ---------- */
let active = 'A', last = performance.now(), T = 0, built = false;
const digiSteps = $$('.step'), digiDots = $$('#dots i'), winViews = [...$('#wview').children], win = $('#win'), side = $('#side'), heroBot = $('#heroBot'), mtext = $('#mtext'), track = $('#track');
let digiI = -1;
function frame(now) {
  const dt = Math.min(.05, (now - last) / 1000); last = now; T += dt;
  lenis?.raf(now);
  if (!built) {
    const lt = ready ? 100 : Math.round(loaded / Math.max(1, total) * 92);
    shown = lerp(shown, lt, .08); $('#lnum').textContent = String(Math.round(shown)).padStart(3, '0'); $('#lbar').style.width = shown + '%';
    if (ready && shown > 99.2) {
      built = true; buildCubes(); buildHelix(); resize();
      $('#lnum').textContent = '100'; $('#loader').classList.add('out'); gateOn = true;
      if (RM) setTimeout(enter, 400);
    }
  }
  mouse.sx = lerp(mouse.sx, mouse.nx, .06); mouse.sy = lerp(mouse.sy, mouse.ny, .06);
  c2x = lerp(c2x, cx, .16); c2y = lerp(c2y, cy, .16);
  cur.style.transform = `translate(${cx}px,${cy}px)`; cur2.style.transform = `translate(${c2x}px,${c2y}px)`;
  peek.style.left = c2x + 'px'; peek.style.top = c2y + 'px';
  bpx = lerp(bpx, cx, .1); bpy = lerp(bpy, cy, .1); bpeek.style.left = bpx + 'px'; bpeek.style.top = bpy + 'px';
  if (built) {
    if (!entered) { hold = clamp(hold + (holding ? dt / 1.5 : -dt * 1.4)); gp.style.strokeDashoffset = 502.7 * (1 - hold); if (hold >= 1) enter(); }
    const heroP = entered ? prog('hero') : 0;
    if (entered) { heroBot.style.opacity = clamp(burstT - .6) * (1 - clamp((heroP - .35) / .3)); heroBot.style.transform = `translateY(${-heroP * 120}px)`; }
    let next = 'none';
    if (!entered || scrollY < S.hero.top + S.hero.h - innerHeight * .2) next = 'A';
    else if (inView('work') && scrollY > S.work.top - innerHeight * .5) next = 'B';
    active = next;
    let op = 0;
    if (active === 'A') op = 1 - clamp((heroP - .78) / .22);
    if (active === 'B') { const a0 = (scrollY - S.work.top) / innerHeight, a1 = (S.work.top + S.work.h - innerHeight - scrollY) / innerHeight; op = clamp(Math.min(a0 + .5, a1 + .4) * 1.6) * (wlistOn ? 0 : 1); }
    canvas.style.opacity = op;
    if (active === 'A' && op > 0) { stepA(dt, heroP); renderer.render(sA, camA); }
    else if (active === 'B' && op > 0) { stepB(dt, prog('work'), T); renderer.render(sB, camB); }
    if (active !== 'B' && (hovered >= 0 || hv)) { hovered = -1; setHoverVideo(-1); cursorHint(''); }
    // manifesto words
    { const r = mtext.getBoundingClientRect(); if (r.top < innerHeight && r.bottom > 0) { const ws = mtext.children, p = clamp((innerHeight * .8 - r.top) / (r.height + innerHeight * .25)), n = Math.round(p * ws.length * 1.05); for (let i = 0; i < ws.length; i++) ws[i].classList.toggle('on', i < n); } }
    // reels
    if (inView('reels')) {
      const p = prog('reels'), max = track.scrollWidth - innerWidth;
      const tx = -max * p, prev = rx; rx = lerp(rx, tx, .12); rv = lerp(rv, rx - prev, .15);
      track.style.transform = `translate3d(${rx}px,0,0)`;
      const sk = clamp(rv * .06, -8, 8); reelEls.forEach((r, i) => r.style.transform = `skewX(${sk}deg) translateY(${Math.sin(T * .8 + i) * 8}px)`);
      $('#reelsBg').style.transform = `translate(${-p * 60}vw,-50%)`; $('#reelsProg').style.width = (p * 100) + '%';
    }
    // digital
    if (inView('digital')) {
      const p = prog('digital'), e = ease(clamp(p / .12)), i = Math.min(DIGI.length - 1, Math.floor(clamp((p - .06) / .92) * DIGI.length));
      win.style.transform = `translate3d(${mouse.sx * -8}px,${(1 - e) * 80 + mouse.sy * -6}px,0) scale(${.9 + .1 * e})`;
      win.style.opacity = e;
      const so = DIGI[Math.max(0, digiI)]?.sv ? e : 0;
      side.style.transform = `translate3d(${mouse.sx * 14 + (1 - e) * 60}px,${(1 - e) * 140 + Math.sin(T * .9) * 6}px,0)`;
      side.style.opacity = so;
      if (i !== digiI) { digiI = i; const d = DIGI[i]; digiSteps.forEach((s, j) => s.classList.toggle('on', j === i)); digiDots.forEach((s, j) => s.classList.toggle('on', j === i)); winViews.forEach((s, j) => s.classList.toggle('on', j === i)); digiMedia(i); $('#wurl').textContent = d.u; win.classList.toggle('os-on', !!d.os); win.classList.toggle('live-on', !!d.live); }
    }
  }
  requestAnimationFrame(frame);
}
resize();
requestAnimationFrame(frame);

/* ---------- radio (YouTube, canciones completas) ---------- */
const RADIO = [["vBy7FaapGRo", "Best Part", "Daniel Caesar, H.E.R."], ["xyUQKDE57Ag", "Get You", "Daniel Caesar, Kali Uchis"], ["cbBSTPjOMOA", "Japanese Denim", "Daniel Caesar"], ["9RyyTNuGQkQ", "Please Do Not Lean", "Daniel Caesar, BADBADNOTGOOD"], ["yNNMKN9BUmU", "Like I Want You", "GIVEON"], ["6JHu3b-pbh8", "Thinkin Bout You", "Frank Ocean"], ["V7Sy2AywSkw", "Nobody But You", "Sonder, Jorja Smith"], ["Ol0-9Ob-QNk", "Infrunami", "Steve Lacy"], ["vNBNIce9XDM", "One Night Only", "Sonder"], ["xBJ4YkQq1i8", "Hold Me Down", "Daniel Caesar"], ["KQuIZzgDkfg", "Who Hurt You?", "Daniel Caesar"], ["BME88lS6aVY", "Self Control", "Frank Ocean"], ["P18g4rKns6Q", "Godspeed", "Frank Ocean"], ["F4_eZI--8Vk", "Honesty", "Pink Sweat$"], ["-cy_tDQPXHk", "After Last Night", "Silk Sonic, Thundercat, Bootsy Collins"], ["O8CKxlmkZtw", "Poison", "Brent Faiyaz"], ["uzS3WG6__G4", "Pink + White", "Frank Ocean"], ["mXiFHDfvn4A", "Moon River", "Frank Ocean"], ["0BdlKkvjEgA", "Good Days", "SZA"], ["wVzvXW9bo5U", "Can't Take My Eyes Off of You", "Ms. Lauryn Hill"], ["1aJq2yoO6GQ", "Remember the Time", "Michael Jackson"], ["cE-bnWqLqxE", "Ex-Factor", "Ms. Lauryn Hill"], ["mr2v1s79Tig", "Too Close", "Next"], ["zTvjPfY2sUs", "Doo Wop (That Thing)", "Ms. Lauryn Hill"], ["Y27l81cgOI8", "Still Not a Player", "Big Pun, Joe"], ["5aDIqM0n0Eg", "Nothing Even Matters", "Ms. Lauryn Hill, D'Angelo"], ["_i92fOWfHTA", "To Zion", "Ms. Lauryn Hill, Carlos Santana"], ["3KL9mRus19o", "No Diggity", "Blackstreet, Dr. Dre, Queen Pen"], ["JguQIUGoE3E", "Say My Name", "Destiny's Child"], ["ocrfVSeR-z4", "La Ducha", "ELENA ROSE"], ["O8BLUzAxNmQ", "BUENOS AIRES", "NATHY PELUSO"], ["MD8IZJjKiuM", "Tu Te Imaginas", "De La Ghetto"], ["mhTiOYFF0wg", "Messy", "Lola Young"], ["u2ah9tWTkmk", "Ordinary", "Alex Warren"], ["XWlddgsP1Ck", "Coolo", "Illya Kuryaki & The Valderramas"], ["7KIQznPY8TY", "Abarajame", "Illya Kuryaki & The Valderramas"], ["_ClEVvHvcwc", "Jazz Funk", "Militantes del Climax"], ["w5UFJu74-qU", "Rock the House", "Gorillaz"], ["04mfKJWDSzI", "On Melancholy Hill", "Gorillaz"], ["hN5X4kGhAtU", "We Are The People", "Empire Of The Sun"], ["mkGT1c98soU", "The Spins", "Mac Miller"], ["kNCMxxYVYYY", "Walking On A Dream", "Empire Of The Sun"], ["Y3ywicffOj4", "Dreams", "Fleetwood Mac"], ["dhAR_VnEAZ8", "Tieduprightnow", "Parcels"], ["_mVJJvx04_w", "Something About You", "Hayden James"], ["em0MknB6wFo", "Something About Us", "Daft Punk"], ["jxKjOOR9sPU", "Sweet Disposition", "The Temper Trap"], ["sFrNsSnk8GM", "The Look", "Metronomy"], ["wKRRW25kXAY", "Pyro", "Kings of Leon"], ["fDsdUoRRXTE", "Just Friends", "Hayden James, Boy Matthews"], ["kf1pVxHqSdI", "Just A Lover", "Hayden James"], ["jt8W33OV8nA", "Wonderwall", "TEEMID"], ["13EifDb4GYs", "Porcelain", "Moby"], ["6A2V9Bu80J4", "Flower", "Moby"], ["JJS5ywEIsA4", "The Fall", "Rhye"], ["J_8xCOSekog", "My Favorite Part", "Mac Miller, Ariana Grande"], ["HbDOdFRLV0U", "Dang!", "Mac Miller, Anderson .Paak"], ["wqCz3-v3PHA", "Good Morning", "Kanye West"], ["ila-hAUXR5U", "Flashing Lights", "Kanye West, Dwele"], ["Gb_-rZB2Foc", "It Was A Good Day", "Ice Cube"], ["PH3KD2bb_yc", "Follow God", "Kanye West"], ["tDwRroPayIk", "CTRL + V", "Dinos"], ["U8F5G5wR1mk", "tv off", "Kendrick Lamar"], ["d5gf9dXbPi0", "BIRDS OF A FEATHER", "Billie Eilish"], ["uaLV003llhY", "Pink Matter", "Frank Ocean, André 3000"], ["r58GQYFZeLE", "Fantasy", "Earth, Wind & Fire"], ["LsmJWp92Qxw", "Ghetto", "Mustard, Young Thug, Lil Durk"], ["eYSbUOoq4Vg", "My Baby Just Cares for Me", "Nina Simone"], ["sCQfTNOC5aE", "In A Sentimental Mood", "Duke Ellington, John Coltrane"], ["CBEJo18auXE", "Seven Nation Army", "The White Stripes"], ["N4bFqW_eu2I", "House of the Rising Sun", "The Animals"], ["6L0LIo35sF4", "Californication", "Red Hot Chili Peppers"], ["FVdjZYfDuLE", "Wonderwall", "Oasis"], ["oplra1FJxWI", "Don't Look Back in Anger", "Oasis"], ["tI-5uv4wryI", "Champagne Supernova", "Oasis"], ["5-rbSNzU_b8", "Sunsetz", "Cigarettes After Sex"], ["sElE_BfQ67s", "Apocalypse", "Cigarettes After Sex"], ["3XqqkrJENB4", "Cry", "Cigarettes After Sex"], ["w31GDDH_enM", "The Logical Song", "Supertramp"], ["ngzQTxXEcxQ", "In My Life", "The Beatles"], ["YuKfiH0Scao", "Ain't No Sunshine", "Bill Withers"], ["QI8VrXkffcg", "Nothing's Gonna Hurt You Baby", "Cigarettes After Sex"], ["fd02pGJx0s0", "Sunrise", "Norah Jones"], ["kwUtA8bUS30", "Turn Me On", "Norah Jones"], ["oG6fayQBm9w", "Walk On the Wild Side", "Lou Reed"], ["jRqhGC5vgC0", "White Flag", "Dido"], ["YrkPp-TwQk4", "Evergreen", "Richy Mitch & The Coal Miners"], ["wN5MQBRv8oc", "Where You're At", "Allen Stone"], ["IQEIfAGjdaE", "Fruto", "Bizarrap, Milo j"], ["BOyO8sZOaOQ", "this is what falling in love feels like", "JVKE"], ["Rip0bX2qrIs", "Catch & Release Deepend Remix", "Matt Simons"], ["4vaN01VLYSQ", "Shoop", "Salt-N-Pepa"], ["XOcyKObnwg4", "Insane in the Brain", "Cypress Hill"], ["MaaEVFNDQLo", "FEEL ME??", "Trueno"], ["7DXlY8LhWnI", "Gangsta's Paradise", "Coolio, L.V."], ["2UOY1JeFvAw", "Kingston Town", "UB40"], ["8jQ7Jyb-j8A", "If You're Too Shy (Let Me Know)", "The 1975"], ["jSJUb9C58yM", "Chocolate", "The 1975"], ["44FId4BpMx0", "Heroes", "David Bowie"], ["gGdGFtwCNBE", "Mr. Brightside", "The Killers"], ["TOOr1HfrjsA", "Cold Cold Man", "Saint Motel"], ["_XC2mqcMMGQ", "A-Punk", "Vampire Weekend"], ["dX3k_QDnzHE", "Midnight City", "M83"], ["0XCQNpjWmRE", "Super Rich Kids", "Frank Ocean, Earl Sweatshirt"], ["Ic5vxw3eijY", "American Boy", "Estelle, Kanye West"], ["COz9lDCFHjw", "Passionfruit", "Drake"], ["NkMTKGM-efw", "BEST INTEREST", "Tyler, The Creator"], ["v2E3ATcEGM4", "Small Worlds", "Mac Miller"], ["jx96Twg-Aew", "Sober", "Childish Gambino"], ["XXx6RDzR6eM", "Let's Stay Together", "Al Green"], ["5S6az6odzPI", "Ghost Town", "Kanye West, PARTYNEXTDOOR"], ["QfZHEJ5HwZ8", "Slow Dancing in a Burning Room", "John Mayer"], ["_iGOWk-r614", "Gravity", "John Mayer"], ["7ESO6SHEwGk", "Highs & Lows", "Hillsong Young & Free"], ["j_oqP6OM1i4", "Hell N Back", "Bakar"], ["AE005nZeF-A", "Ivy", "Frank Ocean"], ["E5WJ5p3Fu_s", "BBY ROMEO", "rusowsky, Ralphie Choo"], ["_om0W6xzQd8", "Canopée", "Polo & Pan"]];
let yp = null, yOn = false, yWant = false, shuf = true;
const radio = document.getElementById('radio'), rpanel = document.getElementById('rpanel'), rfab = document.getElementById('rfab');
const ids = RADIO.map(r => r[0]);
function radioPause() { if (yp && yOn) yp.pauseVideo(); }
window.radioPause = radioPause;
function setNow() {
  if (!yp || !yp.getPlaylistIndex) return; const v = yp.getVideoData?.().video_id, k = ids.indexOf(v), r = RADIO[k];
  if (r) { $('#rtit').textContent = r[1]; $('#rart').textContent = r[2]; $('#rfabt').textContent = r[1] + ' · ' + r[2]; }
}
function setPlay(on) { yOn = on; radio.classList.toggle('play', on); rfab.classList.toggle('play', on); $('#rplay').textContent = on ? '❚❚' : '▶'; }
function loadYT() {
  if (window.__ytLoaded) return; window.__ytLoaded = true;
  window.onYouTubeIframeAPIReady = () => {
    yp = new YT.Player('ytRadio', { width: '100%', height: '100%', playerVars: { playsinline: 1, rel: 0, modestbranding: 1, controls: 0 }, events: {
      onReady: () => { const st = Math.floor(Math.random() * ids.length); yp.cuePlaylist(ids, st); setTimeout(() => { yp.setShuffle(shuf); yp.setLoop(true); if (yWant) { yp.playVideo(); yWant = false; } }, 400); },
      onStateChange: e => { if (e.data === 1) { setPlay(true); setNow(); } else if (e.data === 2 || e.data === 0) setPlay(false); },
      onError: () => yp.nextVideo()
    } });
  };
  const s = document.createElement('script'); s.src = 'https://www.youtube.com/iframe_api'; s.async = true; document.body.appendChild(s);
}
function openRadio(play) { loadYT(); rpanel.classList.add('on'); if (play) { if (yp && yp.playVideo) yp.playVideo(); else yWant = true; } }
radio.addEventListener('click', e => { e.preventDefault(); const open = !rpanel.classList.contains('on'); if (open) openRadio(true); else rpanel.classList.remove('on'); });
rfab.addEventListener('click', e => { e.preventDefault(); if (!rpanel.classList.contains('on')) openRadio(true); else if (yp) (yOn ? yp.pauseVideo() : yp.playVideo()); });
$('#rplay').addEventListener('click', () => { if (!yp) return openRadio(true); yOn ? yp.pauseVideo() : yp.playVideo(); });
$('#rnext').addEventListener('click', () => yp && yp.nextVideo());
$('#rprev').addEventListener('click', () => yp && yp.previousVideo());
$('#rshuf').classList.add('on');
$('#rshuf').addEventListener('click', () => { shuf = !shuf; $('#rshuf').classList.toggle('on', shuf); yp && yp.setShuffle(shuf); });
document.getElementById('rclose').addEventListener('click', () => rpanel.classList.remove('on'));

/* ---------- escenario: recorrido 3D del estudio ---------- */
{
  const cv = document.getElementById('esc3d');
  if (cv) {
    const R = new THREE.WebGLRenderer({ canvas: cv, antialias: true, powerPreference: 'low-power' });
    R.setPixelRatio(Math.min(devicePixelRatio, 1.6)); R.outputColorSpace = THREE.SRGBColorSpace; R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.1;
    const sc = new THREE.Scene(); sc.background = new THREE.Color('#0d1220'); sc.fog = new THREE.Fog('#0d1220', 14, 30);
    const cam = new THREE.PerspectiveCamera(42, 16 / 9, .05, 80);
    const W = 5.14, D = 6.95, H = 3;
    const mat = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: .6, metalness: .05, ...o });
    const box = (w, h, d, m, x, y, z, p = sc) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z); p.add(b); return b; };
    const ctex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
    // piso de madera
    const floorT = ctex(512, 512, (g, w, h) => { const cs = ['#7a4524', '#8b5230', '#6d3c1f', '#94603a', '#7f4a2a']; for (let y = 0; y < h; y += 32) for (let x = -(y % 96); x < w; x += 128) { g.fillStyle = cs[(x * 7 + y * 3 & 255) % cs.length]; g.fillRect(x, y, 127, 31); } g.fillStyle = 'rgba(0,0,0,.25)'; for (let y = 0; y < h; y += 32) g.fillRect(0, y, w, 1.5); });
    floorT.wrapS = floorT.wrapT = THREE.RepeatWrapping; floorT.repeat.set(2, 2.8);
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(W, D), mat('#ffffff', { map: floorT, roughness: .45 })); fl.rotation.x = -Math.PI / 2; sc.add(fl);
    // muros (fondo y lateral izquierdo, cortes abiertos)
    const wallT = ctex(256, 128, (g, w, h) => { g.fillStyle = '#1a2350'; g.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 8) { g.fillStyle = `rgba(255,255,255,${x % 16 ? .03 : .07})`; g.fillRect(x, 0, 3, h); } });
    wallT.wrapS = THREE.RepeatWrapping; wallT.repeat.set(4, 1);
    const wm = mat('#ffffff', { map: wallT, roughness: .9 });
    box(W, H, .08, wm, 0, H / 2, -D / 2); box(.08, H, D, wm, -W / 2, H / 2, 0);
    const glassM = new THREE.MeshStandardMaterial({ color: '#8fb0ff', transparent: true, opacity: .07, roughness: .1 });
    box(.04, H, D, glassM, W / 2, H / 2, 0);
    // cartel ESCENARIO y círculos
    const signT = ctex(1024, 256, (g, w, h) => { g.clearRect(0, 0, w, h); g.font = '600 150px "Inter Tight", Helvetica, Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.shadowColor = '#ffffff'; g.shadowBlur = 30; g.fillStyle = '#fff'; g.fillText('ESCENARIO', w / 2, h / 2 - 20); g.shadowBlur = 0; g.font = '400 44px "Inter Tight", Helvetica, Arial, sans-serif'; g.fillStyle = 'rgba(255,255,255,.85)'; g.fillText('radio · streaming · contenidos', w / 2, h - 34); });
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(2.6, .65), new THREE.MeshBasicMaterial({ map: signT, transparent: true, toneMapped: false })); sign.position.set(0, 1.75, -D / 2 + .06); sc.add(sign);
    const disc = (c, r, x, y) => { const m = new THREE.Mesh(new THREE.CircleGeometry(r, 48), new THREE.MeshBasicMaterial({ color: c, toneMapped: false })); m.position.set(x, y, -D / 2 + .05); sc.add(m); };
    disc('#ff5a4e', .32, -1.85, 1.9); disc('#6f8dff', .36, 1.85, 2.05); disc('#ff5a4e', .18, 1.75, 1.35); disc('#5fd3b0', .16, -1.6, 1.3);
    const neon = (w, x, y, z, c, ry = 0) => { const n = box(w, .025, .025, new THREE.MeshBasicMaterial({ color: c, toneMapped: false }), x, y, z); n.rotation.y = ry; return n; };
    neon(3.4, 0, 1.18, -D / 2 + .07, '#ffb36b');
    // mesa curva del set
    const deskM = mat('#f4f2ee', { roughness: .35 });
    const desk = new THREE.Mesh(new THREE.CylinderGeometry(1.35, 1.35, .74, 48, 1, true, -Math.PI * .42, Math.PI * .84), new THREE.MeshStandardMaterial({ color: '#f4f2ee', side: THREE.DoubleSide, roughness: .35 }));
    desk.position.set(0, .37, -1.55); desk.rotation.y = Math.PI; sc.add(desk);
    const top = new THREE.Mesh(new THREE.RingGeometry(.95, 1.42, 48, 1, Math.PI * .08, Math.PI * .84), deskM); top.rotation.x = -Math.PI / 2; top.position.set(0, .75, -1.55); sc.add(top);
    const lblT = ctex(256, 48, (g, w, h) => { g.fillStyle = '#f4f2ee'; g.fillRect(0, 0, w, h); g.font = '500 26px Helvetica, Arial'; g.fillStyle = '#555'; g.textAlign = 'center'; g.fillText('ESCENARIO', w / 2, 32); });
    const lbl = new THREE.Mesh(new THREE.PlaneGeometry(.5, .095), new THREE.MeshBasicMaterial({ map: lblT })); lbl.position.set(0, .45, -1.55 + 1.36); sc.add(lbl);
    // sillas
    const chairM = mat('#eceae6', { roughness: .4 }), darkM = mat('#222', { roughness: .5, metalness: .4 });
    const chair = (x, z, ry) => { const g = new THREE.Group(); box(.48, .08, .46, chairM, 0, .5, 0, g); box(.46, .62, .07, chairM, 0, .86, -.2, g); box(.24, .12, .05, chairM, 0, 1.25, -.2, g); box(.06, .45, .06, darkM, 0, .25, 0, g); box(.5, .03, .06, darkM, 0, .03, 0, g); box(.06, .03, .5, darkM, 0, .03, 0, g); g.position.set(x, 0, z); g.rotation.y = ry; sc.add(g); return g; };
    [-.62, -.21, .21, .62].forEach(a => { const r = 1.75, x = Math.sin(a) * r, z = -1.55 - Math.cos(a) * r; chair(x, z, a); });
    // micrófonos en brazo
    [-.62, -.21, .21, .62].forEach(a => { const r = 1.18, x = Math.sin(a) * r, z = -1.55 - Math.cos(a) * r; box(.03, .35, .03, darkM, x, .93, z); const m = box(.07, .16, .07, darkM, x, 1.12, z + .08); m.rotation.x = .9; });
    // cámaras en trípode
    const tripod = (x, z, ry) => { const g = new THREE.Group(); [0, 2.1, 4.2].forEach(a => { const l = box(.025, 1.35, .025, darkM, Math.sin(a) * .18, .62, Math.cos(a) * .18, g); l.rotation.set(Math.cos(a) * .25, 0, -Math.sin(a) * .25); }); box(.18, .16, .34, mat('#111', { metalness: .6, roughness: .3 }), 0, 1.34, 0, g); const lens = new THREE.Mesh(new THREE.CylinderGeometry(.06, .07, .14, 20), mat('#050505', { metalness: .8, roughness: .2 })); lens.rotation.x = Math.PI / 2; lens.position.set(0, 1.34, -.23); g.add(lens); g.position.set(x, 0, z); g.rotation.y = ry; sc.add(g); };
    tripod(-.75, .45, -.15); tripod(.75, .45, .15); tripod(-1.6, -.1, -.5);
    // truss con luces
    const trM = mat('#9aa0a8', { metalness: .7, roughness: .35 });
    const tz = -1.6; [[-1.9, tz - 1.3], [1.9, tz - 1.3], [-1.9, tz + 1.3], [1.9, tz + 1.3]].forEach(([x, z]) => box(.06, .06, .06, trM, x, 2.65, z));
    box(3.86, .09, .09, trM, 0, 2.65, tz - 1.3); box(3.86, .09, .09, trM, 0, 2.65, tz + 1.3); box(.09, .09, 2.66, trM, -1.9, 2.65, tz); box(.09, .09, 2.66, trM, 1.9, 2.65, tz);
    for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; neon(1.1, Math.cos(a) * .55, 2.72, tz + Math.sin(a) * .55, '#ff4d6d', -a); }
    const spotM = mat('#1a1a1a', { metalness: .5 }); [-1.4, -.5, .5, 1.4].forEach(x => { const s = new THREE.Mesh(new THREE.CylinderGeometry(.09, .12, .26, 16), spotM); s.position.set(x, 2.48, tz + 1.3); s.rotation.x = -.7; sc.add(s); const g = new THREE.Mesh(new THREE.CircleGeometry(.085, 16), new THREE.MeshBasicMaterial({ color: '#fff6e0', toneMapped: false })); g.position.set(x, 2.39, tz + 1.21); g.rotation.x = Math.PI - .7; sc.add(g); });
    // softboxes
    [-1.7, 1.7].forEach(x => { box(.03, 1.9, .03, darkM, x, .95, -.3); const sb = box(.55, .4, .06, new THREE.MeshBasicMaterial({ color: '#fffaf0', toneMapped: false }), x, 1.95, -.3); sb.rotation.y = x < 0 ? -.5 : .5; });
    // producción: mesa larga, monitores y sillas
    const prodM = mat('#5b3a26', { roughness: .5 });
    box(.9, .05, 3.2, prodM, -1.9, .76, 1.9); box(.06, .74, 3.1, darkM, -2.28, .37, 1.9);
    const scr = (c, z, w = .55) => { box(.04, .36, w, mat('#111'), -2.2, 1.0, z); const s = new THREE.Mesh(new THREE.PlaneGeometry(w - .05, .31), new THREE.MeshBasicMaterial({ color: c, toneMapped: false })); s.position.set(-2.175, 1.0, z); s.rotation.y = Math.PI / 2; sc.add(s); };
    scr('#4fb3ff', .8); scr('#ff6fb1', 1.45); scr('#57e389', 2.1); scr('#ffd166', 2.75);
    box(.4, .04, .9, mat('#1b1b1b', { metalness: .3 }), -1.85, .8, 1.9);
    [1, 1.7, 2.4, 3.1].forEach(z => chair(-1.2, z, -Math.PI / 2));
    // luces
    sc.add(new THREE.HemisphereLight('#c9d4ff', '#2a1a10', .7));
    const key = new THREE.SpotLight('#fff1dc', 28, 12, .6, .5); key.position.set(0, 2.6, .6); key.target.position.set(0, .8, -1.8); sc.add(key, key.target);
    const p1 = new THREE.PointLight('#ff6b8a', 6, 6); p1.position.set(0, 2.5, -1.6); sc.add(p1);
    const p2 = new THREE.PointLight('#6f8dff', 5, 7); p2.position.set(1.5, 1.8, -3); sc.add(p2);
    const p3 = new THREE.PointLight('#fff', 4, 6); p3.position.set(-1.6, 2.2, 2); sc.add(p3);
    // recorrido
    const V = (x, y, z) => new THREE.Vector3(x, y, z);
    const STOPS = [
      { n: 'Maqueta', d: 'Lab. 501 · 5,14 × 6,95 m', p: V(6.2, 5.4, 6.6), t: V(0, .6, -.4) },
      { n: 'Producción', d: 'Switcher, monitoreo y realización', p: V(.35, 1.75, 3.35), t: V(-1.45, .95, .2) },
      { n: 'Desde la mesa', d: 'Lo que ve el invitado', p: V(.35, 1.25, -2.75), t: V(-.6, 1.0, 1.6) },
      { n: 'Set al aire', d: 'Plano de cámara principal', p: V(0, 1.38, 1.5), t: V(0, 1.12, -2.4) },
      { n: 'Vista cenital', d: 'Distribución del estudio', p: V(.01, 8.4, 1.2), t: V(0, 0, -.2) }
    ];
    const tabs = document.getElementById('escTabs'), zn = document.getElementById('escZone'), zd = document.getElementById('escDesc'), bar = document.getElementById('escBar');
    tabs.innerHTML = STOPS.map((s, i) => `<button data-i="${i}" class="mono">${String(i + 1).padStart(2, '0')} ${s.n}</button>`).join('');
    const tb = [...tabs.children];
    let si = 0, from = { p: STOPS[0].p.clone(), t: STOPS[0].t.clone() }, tt = 1, hold = 0, auto = true, yaw = 0, pitch = 0, drag = null;
    const cur = { p: STOPS[0].p.clone(), t: STOPS[0].t.clone() };
    const go = i => { from = { p: cur.p.clone(), t: cur.t.clone() }; si = (i + STOPS.length) % STOPS.length; tt = 0; hold = 0; yaw = pitch = 0; tb.forEach((b, j) => b.classList.toggle('on', j === si)); zn.textContent = STOPS[si].n; zd.textContent = STOPS[si].d; };
    tb.forEach(b => b.addEventListener('click', () => { auto = false; go(+b.dataset.i); }));
    document.getElementById('escPlay').addEventListener('click', e => { auto = !auto; e.currentTarget.textContent = auto ? 'Pausa' : 'Reproducir'; if (auto) go(si + 1); });
    cv.addEventListener('pointerdown', e => { drag = [e.clientX, e.clientY, yaw, pitch]; auto = false; document.getElementById('escPlay').textContent = 'Reproducir'; cv.setPointerCapture(e.pointerId); });
    cv.addEventListener('pointermove', e => { if (!drag) return; yaw = drag[2] - (e.clientX - drag[0]) * .006; pitch = clamp(drag[3] + (e.clientY - drag[1]) * .004, -.5, .5); });
    cv.addEventListener('pointerup', () => drag = null); cv.addEventListener('pointercancel', () => drag = null);
    go(0);
    const size = () => { const w = cv.clientWidth, h = cv.clientHeight; if (!w || !h) return; R.setSize(w, h, false); cam.aspect = w / h; cam.fov = w / h < 1 ? 62 : 42; cam.updateProjectionMatrix(); };
    addEventListener('resize', size); size();
    let vis = false, last = performance.now();
    new IntersectionObserver(es => es.forEach(e => { vis = e.isIntersecting; if (vis) { size(); last = performance.now(); requestAnimationFrame(loop); } }), { threshold: .05 }).observe(cv);
    const dir = new THREE.Vector3(), q = new THREE.Vector3();
    function loop(now) {
      if (!vis) return;
      const dt = Math.min(.05, (now - last) / 1000); last = now;
      if (tt < 1) { tt = Math.min(1, tt + dt / (RM ? .01 : 2.4)); const k = ease(tt); const lift = Math.sin(k * Math.PI) * .9; cur.p.lerpVectors(from.p, STOPS[si].p, k).y += lift * (si === 0 || from.p.y > 4 ? 0 : 1); cur.t.lerpVectors(from.t, STOPS[si].t, k); }
      else if (auto) { hold += dt; if (hold > 3.2) go(si + 1); }
      bar.style.transform = `scaleX(${auto ? (tt < 1 ? 0 : hold / 3.2) : 0})`;
      const drift = Math.sin(now / 2600) * .06;
      cam.position.copy(cur.p);
      dir.subVectors(cur.t, cur.p); const r = dir.length(); const a0 = Math.atan2(dir.x, dir.z) + yaw + drift * (tt >= 1 ? 1 : 0), e0 = Math.asin(clamp(dir.y / r, -.99, .99)) - pitch;
      q.set(Math.sin(a0) * Math.cos(e0), Math.sin(e0), Math.cos(a0) * Math.cos(e0)).multiplyScalar(r).add(cur.p);
      cam.lookAt(q);
      R.render(sc, cam);
      requestAnimationFrame(loop);
    }
  }
}

/* ---------- juego: arma la marca ---------- */
{
  const AR = [
    { k: 'Rebelde', d: 'Rompe reglas', tg: 'Hecha para incomodar', sh: 'M-70 -70 L70 -70 L20 0 L70 70 L-70 70 L-20 0 Z', w: 'irreverente' },
    { k: 'Creador', d: 'Inventa mundos', tg: 'Ideas que se pueden tocar', sh: 'M-80 0 A80 80 0 1 1 80 0 A80 80 0 1 1 -80 0 M-45 -45 L45 -45 L45 45 L-45 45 Z', w: 'imaginativa' },
    { k: 'Sabio', d: 'Sabe y enseña', tg: 'Claridad antes que ruido', sh: 'M0 -85 L74 -42 L74 42 L0 85 L-74 42 L-74 -42 Z', w: 'confiable' },
    { k: 'Explorador', d: 'Va más lejos', tg: 'Siempre un paso más allá', sh: 'M-90 70 L-20 -60 L20 10 L45 -25 L90 70 Z M30 -70 A14 14 0 1 1 30.1 -70', w: 'aventurera' },
    { k: 'Amante', d: 'Enamora', tg: 'Para quedarse un rato más', sh: 'M-30 0 A45 45 0 1 1 -29.9 0 M30 0 A45 45 0 1 1 30.1 0', w: 'magnética' },
    { k: 'Bufón', d: 'Hace reír', tg: 'La vida es mejor con chiste', sh: 'M0 -90 L22 -28 L88 -28 L35 10 L55 75 L0 36 L-55 75 L-35 10 L-88 -28 L-22 -28 Z', w: 'divertida' }
  ];
  const PA = [
    { k: 'Brasa', c: ['#ff4a1c', '#0a0a0a', '#f1ece2'] },
    { k: 'Bosque', c: ['#f3efe6', '#17553a', '#d9b26f'] },
    { k: 'Medianoche', c: ['#9fb0ff', '#1a2350', '#ffffff'] },
    { k: 'Neón', c: ['#c6ff3d', '#111111', '#ff4fd8'] }
  ];
  const TY = [
    { k: 'Condensada', d: 'Grita fuerte', f: 'Anton, Impact, sans-serif', tt: 'uppercase', ls: '0' },
    { k: 'Serif itálica', d: 'Elegante', f: 'Serif, Georgia, serif', st: 'italic', tt: 'none', ls: '0' },
    { k: 'Mono', d: 'Técnica', f: 'Mono, ui-monospace, monospace', tt: 'uppercase', ls: '.04em' },
    { k: 'Grotesca', d: 'Moderna', f: '"Inter Tight", system-ui, sans-serif', tt: 'none', ls: '-.04em', fw: 700 }
  ];
  const ops = $('#jops'), title = $('#jtitle'), stage = $('#jstage'), logo = $('#jlogo'), bn = $('#jbn'), tg = $('#jtg'), res = $('#jres'), nm = $('#jname');
  let st = 0, pick = {};
  const name = () => (nm.value.trim() || 'Tu marca');
  const paintName = () => { bn.textContent = name(); };
  nm.addEventListener('input', () => { paintName(); if (pick.a != null) drawLogo(false); if (st === 3) finish(false); });
  function drawLogo(anim = true) {
    const a = AR[pick.a ?? 0], p = PA[pick.p ?? 0], t = TY[pick.t ?? 3];
    const ink = pick.p != null ? p.c[0] : '#f1ece2', bg = pick.p != null ? p.c[1] : '#0a0a0a';
    const L = name()[0].toUpperCase();
    logo.innerHTML = `<path d="${a.sh}" fill="none" stroke="${ink}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round" class="${anim ? 'draw' : ''}"/>${pick.t != null || pick.p != null ? `<text x="0" y="${t.f.startsWith('Anton') ? 26 : 20}" text-anchor="middle" font-size="${t.f.startsWith('Anton') ? 72 : 60}" fill="${ink}" style="font-family:${t.f};font-style:${t.st || 'normal'};font-weight:${t.fw || 400}">${L}</text>` : ''}`;
    stage.style.background = bg; stage.style.color = pick.p != null ? p.c[2] : '#f1ece2';
    bn.style.fontFamily = t.f; bn.style.fontStyle = t.st || 'normal'; bn.style.textTransform = t.tt; bn.style.letterSpacing = t.ls; bn.style.fontWeight = t.fw || 400;
    tg.textContent = a.tg;
  }
  function burst() {
    const c = PA[pick.p ?? 0].c, b = $('#jburst');
    b.innerHTML = Array.from({ length: 26 }, (_, i) => { const an = i / 26 * Math.PI * 2, r = 120 + Math.random() * 140; return `<i style="background:${c[i % 3]};--x:${Math.cos(an) * r}px;--y:${Math.sin(an) * r}px;animation-delay:${Math.random() * .12}s"></i>`; }).join('');
    stage.classList.remove('pop'); void stage.offsetWidth; stage.classList.add('pop');
  }
  function render() {
    $('#jsn').textContent = st < 3 ? `${String(st + 1).padStart(2, '0')} / 03` : '¡Lista!';
    $('#jsb').style.transform = `scaleX(${Math.min(1, st / 3)})`;
    res.classList.toggle('on', st === 3); ops.style.display = st === 3 ? 'none' : ''; title.style.display = st === 3 ? 'none' : '';
    if (st === 0) { title.textContent = '¿Qué personalidad tiene?'; ops.innerHTML = AR.map((a, i) => `<button data-i="${i}"><b>${a.k}</b><small>${a.d}</small></button>`).join(''); }
    if (st === 1) { title.textContent = '¿Con qué colores se viste?'; ops.innerHTML = PA.map((p, i) => `<button data-i="${i}"><span class="sw">${p.c.map(c => `<i style="background:${c}"></i>`).join('')}</span><b>${p.k}</b></button>`).join(''); }
    if (st === 2) { title.textContent = '¿Cómo habla?'; ops.innerHTML = TY.map((t, i) => `<button data-i="${i}"><span class="ty" style="font-family:${t.f};font-style:${t.st || 'normal'};font-weight:${t.fw || 400}">Aa</span><b>${t.k}</b><small>${t.d}</small></button>`).join(''); }
    [...ops.children].forEach(b => {
      b.addEventListener('click', () => { const i = +b.dataset.i; if (st === 0) pick.a = i; else if (st === 1) pick.p = i; else pick.t = i; st++; drawLogo(st === 1); if (st === 3) { burst(); finish(true); } render(); if (innerWidth < 861 && st < 3) stage.scrollIntoView({ block: 'nearest' }); });
      b.addEventListener('mouseenter', () => { if (TOUCH) return; const i = +b.dataset.i, keep = { ...pick }; if (st === 0) pick.a = i; else if (st === 1) pick.p = i; else pick.t = i; drawLogo(false); pick = keep; });
    });
    ops.onmouseleave = () => { if (pick.a != null) drawLogo(false); };
  }
  function finish() {
    const a = AR[pick.a], p = PA[pick.p], t = TY[pick.t];
    $('#jsc').innerHTML = [a.k, p.k, t.k].map(x => `<span>${x}</span>`).join('');
    $('#jtxt').textContent = `${name()} nació ${a.w}, con paleta ${p.k.toLowerCase()} y voz ${t.d.toLowerCase()}. Así arranca un primer taller de marca: ahora falta la estrategia que la haga vender.`;
    const msg = `Hola Steven, jugué "Arma la marca" en tu portafolio. Mi marca: ${name()} (arquetipo ${a.k}, paleta ${p.k}, tipografía ${t.k}). Quiero hacerla real, ¿hablamos?`;
    $('#jwa').href = 'https://wa.me/573019388158?text=' + encodeURIComponent(msg);
  }
  $('#jagain').addEventListener('click', () => { st = 0; pick = {}; stage.style.background = ''; stage.style.color = ''; logo.innerHTML = ''; tg.textContent = 'Elige un arquetipo para empezar'; bn.removeAttribute('style'); paintName(); render(); });
  render();
}
