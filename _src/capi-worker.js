/* BORRADOR (no desplegado). Worker de Cloudflare (capa gratis) que reenvía a la API de Conversiones de Meta
   los eventos Lead, Contact e InitiateCheckout que manda /assets/medicion.js, con el mismo event_id del píxel.

   Para activarlo:
   1. Cloudflare > Workers y Pages > Crear Worker > pegar este archivo.
   2. Variables del Worker: PIXEL_ID (ID del píxel) y, como secreto, META_TOKEN (token de la API de Conversiones,
      Administrador de eventos > Configuración > Generar token). Opcional: TEST_CODE para ver eventos en Test Events.
   3. Copiar la URL del Worker en la constante CAPI de /assets/medicion.js y poner el ID en PIXEL.
   No guarda datos ni cookies: solo reenvía. Acepta peticiones únicamente desde creativesfullhouse.com. */

const EVENTOS = new Set(['Lead', 'Contact', 'InitiateCheckout']);
const ORIGEN = /^https:\/\/(www\.)?creativesfullhouse\.com$/;

export default {
  async fetch(req, env) {
    const origin = req.headers.get('Origin') || '';
    const cors = { 'Access-Control-Allow-Origin': ORIGEN.test(origin) ? origin : 'https://creativesfullhouse.com', 'Vary': 'Origin' };
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: { ...cors, 'Access-Control-Allow-Methods': 'POST', 'Access-Control-Allow-Headers': 'Content-Type' } });
    if (req.method !== 'POST' || (origin && !ORIGEN.test(origin))) return new Response('no', { status: 403, headers: cors });
    if (!env.PIXEL_ID || !env.META_TOKEN) return new Response('sin configurar', { status: 503, headers: cors });

    let b;
    try { b = JSON.parse(await req.text()); } catch { return new Response('json', { status: 400, headers: cors }); }
    if (!EVENTOS.has(b.event_name) || !b.event_id) return new Response('evento', { status: 400, headers: cors });
    let url;
    try { url = new URL(b.event_source_url); } catch { return new Response('url', { status: 400, headers: cors }); }
    if (!/(^|\.)creativesfullhouse\.com$/.test(url.hostname)) return new Response('url', { status: 400, headers: cors });

    const ahora = Math.floor(Date.now() / 1000);
    const user_data = {
      client_ip_address: req.headers.get('CF-Connecting-IP') || undefined,
      client_user_agent: req.headers.get('User-Agent') || undefined,
      fbp: /^fb\.1\.\d+\.\d+$/.test(b.fbp || '') ? b.fbp : undefined,
      fbc: /^fb\.1\.\d+\.[\w-]+$/.test(b.fbc || '') ? b.fbc : undefined,
    };
    const custom = {};
    for (const [k, v] of Object.entries(b.custom_data || {})) if (typeof v === 'string' && v.length < 120) custom[k] = v;

    const payload = {
      data: [{
        event_name: b.event_name,
        event_id: String(b.event_id).slice(0, 80),
        event_time: Math.min(ahora, Math.max(ahora - 3600, Number(b.event_time) || ahora)),
        action_source: 'website',
        event_source_url: url.href.slice(0, 500),
        user_data,
        custom_data: custom,
      }],
    };
    if (env.TEST_CODE) payload.test_event_code = env.TEST_CODE;

    const r = await fetch(`https://graph.facebook.com/v21.0/${env.PIXEL_ID}/events?access_token=${env.META_TOKEN}`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload),
    });
    return new Response(r.ok ? 'ok' : 'meta ' + r.status, { status: r.ok ? 200 : 502, headers: cors });
  },
};
