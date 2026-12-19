/* Medición CFH: dataLayer, eventos de conversión, píxel de Meta y puente a la API de Conversiones.
   PIXEL: ID del píxel (solo números). Sin ID no carga nada de Meta.
   CAPI: URL del Worker de Cloudflare que reenvía a Meta (ver /_src/capi-worker.js). Vacío = apagado.
   Cada evento lleva un event_id único que viaja igual al píxel (eventID) y al Worker, para que Meta deduplique. */
(function () {
  var PIXEL = '';
  var CAPI = '';
  var w = window, d = document;
  w.dataLayer = w.dataLayer || [];

  /* Cookies propias */
  var getC = function (n) { var m = d.cookie.match('(?:^|; )' + n + '=([^;]*)'); return m ? decodeURIComponent(m[1]) : ''; };
  var setC = function (n, v) {
    var dom = /creativesfullhouse\.com$/.test(location.hostname) ? '; domain=.creativesfullhouse.com' : '';
    d.cookie = n + '=' + encodeURIComponent(v) + '; max-age=7776000; path=/; SameSite=Lax' + dom + (location.protocol === 'https:' ? '; Secure' : '');
  };
  var rnd = function () { return Math.floor(Math.random() * 1e10); };

  /* UTMs de la visita, guardadas para la sesión */
  var U = {}, qs;
  try {
    qs = new URLSearchParams(location.search);
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'].forEach(function (k) { if (qs.get(k)) U[k] = qs.get(k); });
    if (Object.keys(U).length) sessionStorage.setItem('cfh_utm', JSON.stringify(U));
    else U = JSON.parse(sessionStorage.getItem('cfh_utm') || '{}');
  } catch (e) { U = {}; }
  w.cfhUTM = U;

  /* fbp y fbc (formato de Meta). fbc solo si la visita llega con fbclid */
  try {
    if (!getC('_fbp')) setC('_fbp', 'fb.1.' + Date.now() + '.' + rnd());
    var fbclid = qs && qs.get('fbclid');
    if (fbclid && getC('_fbc').split('.').pop() !== fbclid) setC('_fbc', 'fb.1.' + Date.now() + '.' + fbclid);
  } catch (e) { }

  var eid = function (n) { return n + '.' + Date.now().toString(36) + '.' + Math.random().toString(36).slice(2, 10); };

  /* Meta: mapa de eventos internos a eventos estándar; los de CAPI_EV también van al Worker */
  var MAP = { whatsapp_click: 'Contact', checkout_click: 'InitiateCheckout', quote_sent: 'Lead', lead: 'Lead', view_content: 'ViewContent' };
  var CAPI_EV = { Lead: 1, Contact: 1, InitiateCheckout: 1 };
  var hasPixel = /^\d{6,20}$/.test(PIXEL);
  var pvId = eid('PageView');
  if (hasPixel) {
    !function (f, b, e, v, n, t, s) { if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments) }; if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = []; t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s) }(w, d, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    w.fbq('init', PIXEL);
    w.fbq('track', 'PageView', {}, { eventID: pvId });
  }

  var toCapi = function (ev, id, data) {
    if (!CAPI) return;
    try {
      var body = JSON.stringify({ event_name: ev, event_id: id, event_time: Math.floor(Date.now() / 1000), event_source_url: location.href, fbp: getC('_fbp'), fbc: getC('_fbc'), custom_data: data || {} });
      if (!(navigator.sendBeacon && navigator.sendBeacon(CAPI, new Blob([body], { type: 'text/plain' }))))
        fetch(CAPI, { method: 'POST', body: body, keepalive: true, mode: 'no-cors' });
    } catch (e) { }
  };

  var push = w.dataLayer.push.bind(w.dataLayer);
  w.dataLayer.push = function (o) {
    try {
      var ev = o && MAP[o.event];
      if (ev) {
        o.event_id = o.event_id || eid(ev);
        if (w.fbq) w.fbq('track', ev, o.fb || {}, { eventID: o.event_id });
        if (CAPI_EV[ev]) toCapi(ev, o.event_id, o.fb);
      }
    } catch (e) { }
    return push(o);
  };
  var track = function (n, p) { var o = { event: n, page: location.pathname }; for (var k in U) o[k] = U[k]; for (var j in (p || {})) o[j] = p[j]; w.dataLayer.push(o); };
  w.cfhTrack = track;
  track('page_view', { event_id: pvId });

  /* ViewContent en landings: <body data-vc="nombre"> */
  d.addEventListener('DOMContentLoaded', function () {
    var vc = d.body && d.body.getAttribute('data-vc');
    if (vc) track('view_content', { content: vc, fb: { content_name: vc } });
  });

  /* Clics a WhatsApp y a Hotmart; envío de formularios */
  d.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]'); if (!a) return;
    var h = a.href || '';
    if (/wa\.me|api\.whatsapp\.com|whatsapp:\/\//.test(h)) track('whatsapp_click', { link: a.getAttribute('data-ev') || a.textContent.trim().slice(0, 40) });
    else if (/pay\.hotmart\.com|go\.hotmart\.com/.test(h)) track('checkout_click', { link: a.getAttribute('data-ev') || 'hotmart' });
  }, true);
  d.addEventListener('submit', function (e) { var f = e.target; track('lead', { form: f.id || f.getAttribute('name') || 'form' }); }, true);
})();
