/* Medición CFH: dataLayer, eventos de conversión y puente al píxel de Meta.
   Para activar el píxel, pon el ID en PIXEL (solo números). Sin ID no carga nada de Meta. */
(function () {
  var PIXEL = '';
  var w = window, d = document;
  w.dataLayer = w.dataLayer || [];

  /* UTMs de la visita, guardadas para la sesión */
  var U = {};
  try {
    var qs = new URLSearchParams(location.search);
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'].forEach(function (k) { if (qs.get(k)) U[k] = qs.get(k); });
    if (Object.keys(U).length) sessionStorage.setItem('cfh_utm', JSON.stringify(U));
    else U = JSON.parse(sessionStorage.getItem('cfh_utm') || '{}');
  } catch (e) { U = {}; }
  w.cfhUTM = U;

  /* Meta: mapa de eventos internos a eventos estándar */
  var MAP = { whatsapp_click: 'Contact', checkout_click: 'InitiateCheckout', quote_sent: 'Lead', lead: 'Lead', view_content: 'ViewContent' };
  if (/^\d{6,20}$/.test(PIXEL)) {
    !function (f, b, e, v, n, t, s) { if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments) }; if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = []; t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s) }(w, d, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    w.fbq('init', PIXEL);
    w.fbq('track', 'PageView');
  }
  var push = w.dataLayer.push.bind(w.dataLayer);
  w.dataLayer.push = function (o) {
    try { if (o && MAP[o.event] && w.fbq) w.fbq('track', MAP[o.event], o.fb || {}); } catch (e) { }
    return push(o);
  };
  var track = function (n, p) { var o = { event: n, page: location.pathname }; for (var k in U) o[k] = U[k]; for (var j in (p || {})) o[j] = p[j]; w.dataLayer.push(o); };
  w.cfhTrack = track;
  track('page_view');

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
