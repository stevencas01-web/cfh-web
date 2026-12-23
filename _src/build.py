import json, os, shutil, html, datetime
OUT = '/home/claude/cfhsite/out'
SITE = 'https://creativesfullhouse.com'
WA = '573046140934'
TODAY = datetime.date.today().isoformat()
RADIO = json.load(open('/home/claude/radio.json'))
V = '20261219e'
M = '/steven/'

COUNTRIES = ['Colombia', 'México', 'España', 'Argentina', 'Chile', 'Perú', 'Ecuador', 'Venezuela', 'Uruguay', 'Paraguay', 'Bolivia', 'Panamá', 'Costa Rica', 'Guatemala', 'Honduras', 'El Salvador', 'Nicaragua', 'República Dominicana', 'Puerto Rico', 'Estados Unidos']

SV = [
 dict(slug='consultoria-de-marca', short='Consultoría', name='Consultoría de marca y negocio', kw='consultoría de marketing, consultoría de marca, estrategia de marca, consultor de marketing, plan de crecimiento',
  title='Consultoría de marca y marketing para empresas | Creatives FULL House',
  desc='Consultoría de marca, marketing y crecimiento para empresas en Colombia, LATAM y Estados Unidos: diagnóstico, posicionamiento, plan de crecimiento y KPIs. Cotiza tu proyecto.',
  h1='Consultoría que convierte tu marca en <span class="it acc">decisiones.</span>',
  lead='Entramos a tu negocio, lo medimos y te decimos sin rodeos qué está frenando tus ventas. Salimos con un plan de marca y crecimiento que tu equipo puede ejecutar el lunes.',
  img='mayor_1.jpg', tags=['Diagnóstico', 'Posicionamiento', 'Benchmark', 'Go-to-market', 'KPIs'],
  inc=['Diagnóstico de marca y negocio con entrevistas y datos reales', 'Benchmark de competidores y referentes del sector', 'Posicionamiento, propuesta de valor y mensajes clave', 'Plan de crecimiento de 90 días con responsables y KPIs', 'Tablero de indicadores para seguir resultados', 'Acompañamiento mensual opcional como director de marca externo'],
  forwho=['Empresas que crecieron rápido y perdieron coherencia de marca', 'Negocios que invierten en pauta y no ven ventas', 'Equipos de marketing que necesitan dirección senior sin contratarla de planta', 'Fundadores que van a lanzar un producto o entrar a un nuevo país'],
  steps=[('Escuchar', 'Entrevistas con dueños, equipo y clientes, más revisión de cifras.'), ('Diagnosticar', 'Mapa de problemas y oportunidades, priorizados por impacto en ventas.'), ('Decidir', 'Posicionamiento, mensajes y plan de acción con metas claras.'), ('Acompañar', 'Seguimiento por KPIs y ajustes cada mes.')],
  faq=[('¿Qué incluye una consultoría de marca?', 'Un diagnóstico de tu marca y tu negocio, un benchmark de tu sector, la definición de posicionamiento y mensajes, y un plan de crecimiento con indicadores. Al final tienes un documento de decisiones y un tablero para medir.'), ('¿Cuánto dura?', 'Un diagnóstico completo toma entre 3 y 6 semanas según el tamaño de la empresa. El acompañamiento posterior es mensual.'), ('¿Trabajan con empresas fuera de Colombia?', 'Sí. Acompañamos marcas en países de habla hispana y en Estados Unidos.'), ('¿Cuánto cuesta?', 'Depende del alcance y del tamaño del equipo. Cuéntanos tu caso en el cotizador y te enviamos una propuesta a la medida.')]),
 dict(slug='branding', short='Branding', name='Branding y framework de marca', kw='branding, agencia de branding, creación de marca, identidad visual, manual de marca, rebranding, naming',
  title='Agencia de branding: creación de marca, identidad y rebranding | Creatives FULL House',
  desc='Agencia de branding en Bogotá para LATAM y Estados Unidos. Creación de marca, naming, identidad visual, manual de marca, packaging y rebranding con un método propio de 6 fases.',
  h1='Marcas que la gente <span class="it acc">recuerda</span> y elige.',
  lead='Construimos marcas con un método propio de 6 fases: desde descubrir qué te hace distinto hasta gestionar la marca mes a mes. Estrategia, identidad y sistema completo, listos para vender.',
  img='velotti_1.jpg', tags=['Naming', 'Identidad visual', 'Manual de marca', 'Packaging', 'Rebranding'],
  inc=['Investigación, benchmark y plataforma de marca', 'Naming y verificación inicial de disponibilidad', 'Identidad visual: logotipo, paleta, tipografías y sistema gráfico', 'Manual de marca y kit de aplicaciones', 'Packaging, papelería y piezas para redes', 'Brand management mensual para mantener la coherencia'],
  forwho=['Emprendimientos que van a lanzar y quieren verse grandes desde el día uno', 'Empresas con una marca vieja que ya no las representa', 'Marcas que crecieron y necesitan un sistema para no perder coherencia', 'Productos de consumo que necesitan destacar en el punto de venta'],
  steps=[('Descubrir y definir', 'Investigamos el mercado y definimos la plataforma: propósito, posicionamiento, personalidad.'), ('Expresar', 'Naming, identidad visual y tono de voz.'), ('Codificar', 'Manual y sistema de aplicaciones para que cualquiera use bien la marca.'), ('Activar y gestionar', 'Lanzamiento y brand management mensual.')],
  faq=[('¿Qué es el framework de marca de Creatives FULL House?', 'Es nuestro método de 6 fases: Descubrir, Definir, Expresar, Codificar, Activar y Gestionar. Ordena la creación de una marca desde la estrategia hasta el día a día, para que no sea solo un logo.'), ('¿Hacen rebranding de marcas existentes?', 'Sí. Hemos hecho rebrandings de marcas de café, gastronomía, tecnología y servicios financieros, cuidando lo que la gente ya reconoce.'), ('¿Qué entregan al final?', 'La plataforma de marca, la identidad visual completa, el manual de marca y los archivos editables de todas las aplicaciones acordadas.'), ('¿Cuánto cuesta un branding?', 'Depende del alcance: no es lo mismo un logo que una marca completa con packaging. Cotiza y te mandamos opciones por etapas.')]),
 dict(slug='paginas-web', short='Páginas web', name='Páginas web y UX/UI', kw='páginas web, diseño web, desarrollo web, landing page, UX UI, e-commerce, página web para empresas',
  title='Diseño de páginas web, UX/UI y e-commerce | Creatives FULL House',
  desc='Diseño y desarrollo de páginas web con identidad propia: webs de marca, landing pages, e-commerce, UX/UI y SEO técnico, con botones a WhatsApp y reservas. Para LATAM y Estados Unidos.',
  h1='Páginas web que se ven <span class="it acc">increíbles</span> y venden.',
  lead='Nada de plantillas que hacen ver a todos iguales. Diseñamos la experiencia completa con tu identidad: rápida, pensada para el celular, lista para Google y conectada a WhatsApp, reservas o tu tienda.',
  img='web_amalin_1.jpg', tags=['Web de marca', 'Landing page', 'E-commerce', 'UX/UI', 'SEO técnico'],
  inc=['Arquitectura de información y UX pensada en conversión', 'Diseño UI con la identidad de tu marca, no una plantilla', 'Desarrollo rápido y adaptable a celular', 'Botones a WhatsApp, reservas, catálogo o tienda en línea', 'SEO técnico: velocidad, datos estructurados y metaetiquetas', 'Analítica y medición de conversiones'],
  forwho=['Negocios que todavía venden solo por Instagram o WhatsApp', 'Empresas con una web vieja que no trae clientes', 'Lanzamientos que necesitan una landing de alto impacto', 'Marcas que quieren vender en línea con su propia tienda'],
  steps=[('Estrategia', 'Objetivos, públicos y recorrido del usuario.'), ('Diseño', 'Prototipo y UI con tu identidad.'), ('Desarrollo', 'Construcción, integraciones y pruebas en celular.'), ('Lanzamiento', 'Publicación, SEO técnico y medición.')],
  faq=[('¿Cuánto tarda una página web?', 'Una landing puede estar en una o dos semanas; una web de marca completa o un e-commerce, entre 4 y 8 semanas.'), ('¿La página queda a mi nombre?', 'Sí. El dominio y el hosting quedan a nombre del cliente.'), ('¿Hacen tiendas en línea?', 'Sí, con catálogo, carrito y pagos, o con pedidos directos por WhatsApp según tu operación.'), ('¿Incluye SEO?', 'Incluye SEO técnico de base. El posicionamiento continuo con contenidos se cotiza como servicio mensual.')]),
 dict(slug='automatizaciones', short='Automatizaciones', name='Respuesta y seguimiento por WhatsApp', kw='automatización de marketing, automatización WhatsApp, CRM, email marketing, chatbot, inteligencia artificial para empresas',
  title='Automatización de marketing, WhatsApp, CRM e IA | Creatives FULL House',
  desc='Automatizamos ventas y marketing: WhatsApp automatizado, CRM, email marketing, recordatorios, fidelización con tarjeta digital e IA aplicada a tu negocio. Cotiza tu automatización.',
  h1='Tu negocio vendiendo <span class="it acc">mientras duermes.</span>',
  lead='Conectamos WhatsApp, tu CRM, el correo y tu web para que ningún cliente se quede sin respuesta, los que no han vuelto reciban un recordatorio y tu equipo deje de copiar y pegar.',
  img='web_kizuna_2.jpg', tags=['WhatsApp', 'CRM', 'Email marketing', 'Fidelización', 'IA'],
  inc=['Mapa de procesos comerciales y de atención', 'Respuestas y flujos automáticos por WhatsApp', 'CRM con etapas de venta y seguimiento (HubSpot u otros)', 'Email marketing y secuencias de bienvenida y recompra', 'Fidelización con tarjeta digital y recordatorios a clientes inactivos', 'IA aplicada: respuestas, clasificación de leads y reportes'],
  forwho=['Negocios que pierden clientes por responder tarde', 'Equipos comerciales sin un CRM ordenado', 'Marcas con base de datos que nunca usan', 'Restaurantes, tiendas y servicios que quieren más clientes que vuelvan'],
  steps=[('Mapear', 'Cómo llegan, compran y vuelven tus clientes hoy.'), ('Diseñar', 'Flujos, mensajes y reglas de automatización.'), ('Conectar', 'Integración de WhatsApp, CRM, correo y web.'), ('Optimizar', 'Medición y mejoras cada mes.')],
  faq=[('¿Qué se puede automatizar?', 'Respuestas en WhatsApp, captura de datos, seguimiento de ventas, correos de bienvenida y recompra, recordatorios, reseñas y reportes, entre otros.'), ('¿Necesito un CRM?', 'Si vendes con un equipo o tienes más de unos pocos clientes por semana, sí. Te ayudamos a elegir y configurar el adecuado.'), ('¿Usan inteligencia artificial?', 'Sí, donde aporta: respuestas iniciales, clasificación de contactos y resúmenes. Siempre con control humano en lo importante.'), ('¿Cuánto cuesta?', 'Depende de cuántos canales y flujos conectemos. Cotiza y te proponemos por etapas.')]),
 dict(slug='ecosistemas-digitales', short='Ecosistemas', name='Ecosistemas digitales', kw='ecosistema digital, transformación digital, menú digital, reservas en línea, página web para restaurantes, presencia digital',
  title='Ecosistemas digitales para marcas, restaurantes y servicios | Creatives FULL House',
  desc='Web, menú o catálogo digital, reservas, links, WhatsApp, CRM y panel de operación conectados y con tu identidad. Ecosistemas digitales para restaurantes, retail y servicios.',
  h1='Todo tu negocio digital, <span class="it acc">conectado.</span>',
  lead='Web, menú o catálogo digital, reservas, links, WhatsApp y un panel para tu equipo, funcionando como un solo sistema y con la identidad de tu marca, no la de una app genérica.',
  img='web_villa_1.jpg', tags=['Web', 'Menú digital', 'Reservas', 'Panel de operación', 'Fidelización'],
  inc=['Página web de marca', 'Menú o catálogo digital con buscador', 'Sistema de reservas o pedidos', 'Página de links para redes y QR', 'Panel de operación para el equipo', 'Base de datos propia de clientes y fidelización'],
  forwho=['Restaurantes, bares y cafés', 'Hoteles y experiencias', 'Tiendas y marcas de consumo', 'Servicios que agendan citas'],
  steps=[('Diagnóstico', 'Cómo atiendes y vendes hoy.'), ('Diseño', 'Todo el sistema con tu identidad.'), ('Montaje', 'Web, menú, reservas y conexiones.'), ('Operación', 'Capacitación y soporte mensual.')],
  faq=[('¿Qué es un ecosistema digital?', 'Es el conjunto de tu web, menú o catálogo, reservas, links, WhatsApp y datos de clientes funcionando conectados, para que cada visita se convierta en una venta y cada cliente pueda volver.'), ('¿Tienen planes para restaurantes?', 'Sí. Puedes ver los planes y precios en nuestro Kit digital para restaurantes.'), ('¿Se ve igual que otras apps de menú?', 'No. Todo lleva tu identidad visual y se adapta a tu forma de atender.'), ('¿Quién es dueño de los datos?', 'Tú. La base de datos de clientes es tuya.')]),
 dict(slug='produccion-audiovisual', short='Producción', name='Producción audiovisual', kw='producción audiovisual, productora audiovisual, video para redes, fotografía de producto, video corporativo, campañas publicitarias',
  title='Producción audiovisual y contenido para marcas | Creatives FULL House',
  desc='Productora audiovisual para marcas: campañas, video para redes, fotografía de producto, video corporativo, eventos y activaciones. Dirección creativa de la idea al set.',
  h1='Contenido que la gente <span class="it acc">no salta.</span>',
  lead='Dirigimos campañas de la idea al set: concepto, guion, producción, rodaje y posproducción. Video para redes, fotografía de producto, eventos y piezas que tu marca puede usar en todos lados.',
  img='fausto_3.jpg', tags=['Campañas', 'Reels', 'Fotografía de producto', 'Eventos', 'Posproducción'],
  inc=['Concepto creativo y guion', 'Preproducción: casting, locaciones y plan de rodaje', 'Rodaje con dirección audiovisual', 'Edición, color y sonido', 'Versiones para redes, pauta y web', 'Cobertura de eventos y activaciones BTL'],
  forwho=['Marcas que lanzan producto o campaña', 'Negocios que necesitan contenido constante para redes', 'Empresas con eventos y activaciones', 'Marcas que quieren elevar su calidad visual'],
  steps=[('Idea', 'Concepto y guion alineados a tu objetivo.'), ('Preproducción', 'Equipo, locaciones, casting y plan.'), ('Rodaje', 'Dirección en set.'), ('Post', 'Edición, color, sonido y versiones.')],
  faq=[('¿Producen contenido para redes cada mes?', 'Sí, con planes de contenido mensual o por campaña.'), ('¿Hacen fotografía de producto?', 'Sí, para catálogo, e-commerce y pauta.'), ('¿Trabajan fuera de Bogotá?', 'Sí, producimos en distintas ciudades y países según el proyecto.'), ('¿Cuánto cuesta un video?', 'Depende del guion, el equipo y los días de rodaje. Cotiza y te enviamos opciones.')]),
 dict(slug='growth-y-pauta', short='Growth y pauta', name='Growth, pauta y redes', kw='pauta digital, Meta Ads, Google Ads, agencia de marketing digital, social media, community manager, growth marketing',
  title='Pauta digital, Meta Ads, Google Ads y growth marketing | Creatives FULL House',
  desc='Pauta en Meta Ads y Google Ads, funnels, social media y estrategia de contenido medida por KPIs. Growth marketing para marcas en LATAM y Estados Unidos.',
  h1='Cada peso de pauta, <span class="it acc">medido.</span>',
  lead='Estrategia de contenido, redes y pauta en Meta y Google con objetivos de negocio, no de vanidad. Probamos, medimos y movemos el presupuesto a lo que vende.',
  img='trading_1.jpg', tags=['Meta Ads', 'Google Ads', 'Funnels', 'Social media', 'Analítica'],
  inc=['Estrategia de canales y presupuesto', 'Campañas en Meta Ads y Google Ads', 'Funnels y landing pages de conversión', 'Estrategia de contenido y gestión de redes', 'Pruebas creativas y optimización semanal', 'Reportes con KPIs de negocio (GA4 y tableros)'],
  forwho=['Marcas que pautan sin saber qué funciona', 'Negocios que quieren crecer en ventas en línea', 'Lanzamientos con meta de alcance y conversión', 'Equipos sin tiempo para gestionar redes'],
  steps=[('Plan', 'Objetivos, públicos y presupuesto.'), ('Lanzar', 'Campañas y creativos en prueba.'), ('Optimizar', 'Ajustes semanales por resultados.'), ('Escalar', 'Más inversión en lo que convierte.')],
  faq=[('¿Garantizan resultados?', 'Ninguna agencia seria garantiza ventas. Lo que sí garantizamos es medir todo, mostrarte los números y mover el presupuesto a lo que funciona.'), ('¿Cuánto debo invertir en pauta?', 'Depende de tu meta y tu mercado. En la primera llamada te proponemos un presupuesto de prueba.'), ('¿Gestionan redes sociales?', 'Sí, con estrategia de contenido, producción y publicación.'), ('¿Qué reportes recibo?', 'Un tablero con alcance, costo por resultado, conversiones y ventas atribuidas, más una lectura mensual.')]),
]

CASES = [
 ('Velotti', 'Creación de marca', 'branding', 'velotti_1.jpg'), ('Trading Solutions', 'Rebranding · Miami', 'branding audiovisual', 'trading.mp4|trading_poster.jpg'),
 ('Mayor', 'Identidad premium', 'branding', 'mayor_1.jpg'), ('Cocora', 'Rebranding y lanzamiento', 'branding audiovisual', 'cocora_a.mp4|cocora_a_poster.jpg'),
 ('ÖZÜ Essential Beauty', 'Marca y packaging', 'branding', 'ozu_1.jpg'), ('Cuervo', 'Branding y packaging', 'branding', 'cuervo_1.jpg'),
 ('Hex Fest', 'Campaña de lanzamiento', 'audiovisual', 'hex_a.mp4|hex_a_poster.jpg'), ('Mosaic', 'Rebranding', 'branding', 'mosaic_1.jpg'),
 ('Sir Fausto', 'Branding y franquicias', 'branding audiovisual', 'fausto_3.jpg'), ('Cultus Coffee', 'Rebranding de café', 'branding', 'cultus_1.jpg'),
 ('Ministerio de Transporte', 'Congreso Nacional de Seguridad Vial', 'audiovisual', 'congreso_1.jpg'), ('Ecosistemas para restaurantes', 'Web, menú y reservas', 'digital', 'web_kizuna_1.jpg'),
]

ICON_AR = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'
WA_SVG = '<svg viewBox="0 0 32 32"><path d="M16 3C9 3 3.3 8.6 3.3 15.6c0 2.4.7 4.7 1.9 6.7L3 29l6.9-2.1c1.9 1 4 1.6 6.1 1.6 7 0 12.7-5.6 12.7-12.6S23 3 16 3zm0 23.1c-1.9 0-3.8-.5-5.4-1.5l-.4-.2-4.1 1.2 1.2-4-.3-.4c-1.1-1.7-1.6-3.6-1.6-5.6C5.4 9.9 10.2 5.2 16 5.2s10.6 4.7 10.6 10.5S21.8 26.1 16 26.1zm5.8-7.8c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.2-1.4-.5-2.6-1.6-1-.9-1.6-1.9-1.8-2.2-.2-.3 0-.5.1-.7l.5-.6c.2-.2.2-.3.3-.6.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.2-1.2 2.9s1.2 3.3 1.4 3.6c.2.2 2.4 3.6 5.8 5 .8.4 1.4.6 1.9.7.8.3 1.5.2 2.1.1.6-.1 1.9-.8 2.2-1.5.3-.7.3-1.4.2-1.5-.1-.2-.3-.3-.6-.4z"/></svg>'

LAND = {
 'consultoria-de-marca': [('/consultoria-de-marca-panama/', '/consultoria-de-marca-costa-rica/', 'Consultoría de marca en Panamá', 'Posicionamiento y mensajes por mercado'), ('/consultoria-de-marca-miami/', 'Consultoría de marca en Miami', 'Para empresas latinas, en español'), ('/diagnostico-de-marca/', 'Diagnóstico de marca exprés', 'En 72 horas, para empezar')],
 'branding': [('/branding/', 'Branding en 6 fases', 'El método completo, paso a paso'), ('/agencia-de-branding-bogota/', 'Agencia de branding en Bogotá', 'Estrategia, identidad y manual'), ('/blog/branding-vs-logo/', 'Branding vs. logo', 'Qué incluye una marca completa')],
 'paginas-web': [('/web-en-7-dias/', 'Página web en 7 días', 'Precio fijo y entrega rápida'), ('/paginas-web-para-restaurantes-bogota/', 'Webs para restaurantes en Bogotá', 'Menú digital y reservas'), ('/paginas-web-para-restaurantes-mexico/', 'Webs para restaurantes en México', 'Carta, reservas y WhatsApp')],
 'automatizaciones': [('/whatsapp-48h/', 'WhatsApp que atiende solo', 'Listo en 48 horas'), ('/sistema-de-ventas/', 'Sistema de ventas que responde solo', 'Negocios hispanos en EE. UU. y España'), ('/lanzamientos-inmobiliarios/', 'Lanzamientos inmobiliarios', 'Medidos hasta la separación')],
 'ecosistemas-digitales': [('/kit/', 'Planes para restaurantes', 'Web, carta digital y fidelización'), ('/paginas-web-para-restaurantes-bogota/', 'Restaurantes en Bogotá', 'Menú digital y reservas'), ('/paginas-web-para-restaurantes-mexico/', 'Restaurantes en México', 'Carta, reservas y WhatsApp')],
 'produccion-audiovisual': [('/lanzamientos-y-activaciones/', 'Lanzamientos y activaciones', 'BTL de alto nivel con seguimiento'), ('/agencia-btl-eventos-panama/', 'Agencia BTL en Panamá', 'Eventos, lanzamientos y ferias'), ('/ferias/', 'Captación para ferias', 'Del stand a WhatsApp, con reporte')],
 'growth-y-pauta': [('/sistema-de-ventas/', 'Sistema de ventas que responde solo', 'Cada contacto con seguimiento'), ('/lanzamientos-inmobiliarios/', 'Lanzamientos inmobiliarios', 'Medidos hasta la separación'), ('/diagnostico-de-marca/', 'Diagnóstico de marca exprés', 'Antes de invertir en pauta')],
}
def esc(s): return html.escape(s, quote=True)

def head(title, desc, path, ld, extra_kw=''):
    url = SITE + path
    return f'''<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{esc(title)}</title><meta name="description" content="{esc(desc)}">
<link rel="canonical" href="{url}"><meta name="robots" content="index,follow,max-image-preview:large">
<meta name="keywords" content="{esc(extra_kw)}">
<meta property="og:type" content="website"><meta property="og:site_name" content="Creatives FULL House"><meta property="og:title" content="{esc(title)}"><meta property="og:description" content="{esc(desc)}"><meta property="og:url" content="{url}"><meta property="og:image" content="{SITE}/img/og-cfh.jpg"><meta property="og:locale" content="es_CO">
<meta name="twitter:card" content="summary_large_image"><meta name="theme-color" content="#0a0a0a">
<link rel="icon" href="/favicon.ico?v=2"><link rel="alternate" hreflang="es" href="{url}"><link rel="alternate" hreflang="x-default" href="{url}">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&family=Fraunces:ital,opsz,wght@1,9..144,400&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/assets/cfh.css?v={V}">
<script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script>
</head><body>'''

def nav(prefix=''):
    return f'''<div id="cur"></div>
<header class="nav"><a class="logo" href="/" aria-label="Creatives FULL House, inicio"><img src="/img/logo.png" alt="Creatives FULL House" width="110" height="22"></a>
<nav class="links" aria-label="Principal"><a href="/">Inicio</a><a href="/#servicios">Servicios</a><a href="/servicios/ecosistemas-digitales">Ecosistemas digitales</a><a href="/steven/">Director creativo</a><a href="/#trabajos">Trabajos</a><a href="/diagnostico-de-marca/">Diagnóstico</a></nav>
<button class="fm" aria-label="Escuchar FULL House FM"><span class="eq"><i></i><i></i><i></i><i></i></span><span class="t">FULL House FM</span></button>
<a class="btn" href="#cotizar" data-quote="">Cotizar</a><button class="burger" aria-label="Menú">☰</button></header>'''

def quote_modal():
    svc = ''.join(f'<label><input type="checkbox" name="s" value="{s["name"]}"><span>{s["name"]}</span></label>' for s in SV)
    def ch(n, opts): return '<div class="chips">' + ''.join(f'<label><input type="radio" name="{n}" value="{o}"><span>{o}</span></label>' for o in opts) + '</div>'
    return f'''<div id="q" role="dialog" aria-modal="true" aria-label="Cotizador"><div class="box"><div class="top"><span class="eyebrow"><i></i>Cotizador</span><button class="x" id="qx" aria-label="Cerrar">×</button></div><div class="steps"><i></i><i></i><i></i><i></i><i></i></div>
<div class="pg"><h3>¿Qué necesitas?</h3><p class="sub">Elige uno o varios servicios. Armamos la propuesta a tu medida.</p><div class="chips">{svc}</div></div>
<div class="pg"><h3>¿En qué etapa está tu marca?</h3><p class="sub">Nos ayuda a proponerte lo justo.</p>{ch("etapa", ["Idea o lanzamiento", "Negocio funcionando", "Marca establecida que quiere crecer", "Empresa grande o corporativo"])}</div>
<div class="pg"><h3>Inversión y tiempos</h3><p class="sub">Un rango aproximado basta.</p>{ch("pres", ["Menos de US$1.000", "US$1.000 a 3.000", "US$3.000 a 10.000", "Más de US$10.000", "Aún no lo sé"])}<p class="sub" style="margin-top:20px">¿Para cuándo lo necesitas?</p>{ch("plazo", ["Este mes", "En 1 a 3 meses", "Estoy explorando"])}</div>
<div class="pg"><h3>¿A quién le enviamos la propuesta?</h3><p class="sub">Te enviamos la propuesta después de la llamada.</p><div class="fld"><label>Nombre<input name="nombre" autocomplete="name"></label><label>Empresa<input name="empresa" autocomplete="organization"></label><label>Correo<input name="email" type="email" autocomplete="email"></label><label>WhatsApp<input name="wa" type="tel" autocomplete="tel" placeholder="+57 300 000 0000"></label><label>País<input name="pais" autocomplete="country-name"></label><label class="full">Cuéntanos un poco más (opcional)<textarea name="msg" rows="3"></textarea></label></div></div>
<div class="pg"><div class="done"><h3>¡Listo! <span class="it acc">Hablemos.</span></h3><p class="sub">Se abrió WhatsApp con tu solicitud. Si prefieres el correo, también puedes enviarla por ahí.</p><a class="btn ghost" id="qmail" href="#">Enviar por correo</a></div></div>
<div class="err" id="qerr"></div><div class="nav2"><button class="btn ghost" id="qback">← Atrás</button><button class="btn" id="qnext">Siguiente →</button></div></div></div>'''

def radio():
    return f'''<div id="fm" aria-label="FULL House FM"><div class="h"><span><span class="acc">●</span> FULL House FM</span><button id="fmx" aria-label="Cerrar">×</button></div><div class="v"><div id="fmv"></div></div><div class="now"><b id="fmt">FULL House FM</b><span id="fma">Indie, soul y house para trabajar</span></div><div class="c"><button id="fmp" aria-label="Anterior">⏮</button><button class="pp" aria-label="Play">▶</button><button id="fmn" aria-label="Siguiente">⏭</button></div></div>
<a class="wa" href="https://wa.me/{WA}?text=Hola%20Creatives%20FULL%20House%2C%20quiero%20cotizar" target="_blank" rel="noopener" aria-label="Escribir por WhatsApp">{WA_SVG}</a>'''

def footer():
    sl = ''.join(f'<a href="/servicios/{s["slug"]}">{s["name"]}</a>' for s in SV)
    return f'''<footer id="contacto"><div class="wrap"><div class="g"><div><img src="/img/logo.png" alt="Creatives FULL House" width="150" height="30" style="height:30px;width:auto;margin-bottom:18px"><p>Agencia y estudio creativo de branding, growth y producción audiovisual, desde Bogotá. Más de 10 años dirigiendo marcas y lanzamientos, con equipos de más de 50 personas.</p></div>
<div><h4>Servicios</h4>{sl}</div><div><h4>Casa</h4><a href="/">Inicio</a><a href="/diagnostico-de-marca/">Diagnóstico de marca</a><a href="/#trabajos">Trabajos</a><a href="/blog/">Blog</a><a href="/steven/">Steven Castro · director creativo</a><a href="/kit/">Kit digital para restaurantes</a><a href="/kit-mesa-llena/">Kit Mesa Llena</a></div>
<div><h4>Contacto</h4><a href="mailto:agency@creativesfullhouse.com">agency@creativesfullhouse.com</a><a href="https://wa.me/{WA}" target="_blank" rel="noopener">WhatsApp +57 304 614 0934</a><a href="https://www.linkedin.com/company/creatives-full-house/" target="_blank" rel="noopener">LinkedIn</a><a href="https://www.instagram.com/creativesfullhouse/" target="_blank" rel="noopener">Instagram</a></div></div>
<div class="bot"><span>© {datetime.date.today().year} Creatives FULL House · Donde las grandes ideas habitan.</span><span>Bogotá, Colombia</span></div></div></footer>'''

def scripts():
    return f'''<script>window.CFH_RADIO={json.dumps(RADIO, ensure_ascii=False)};</script>
<script src="/assets/medicion.js?v={V}" defer></script><script src="/assets/cfh.js?v={V}" defer></script>
<script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{{"token": "0be9f18d5e8146b8a40051007617d5a2", "spa": true}}'></script>
</body></html>'''

ORG = {"@type": ["Organization", "ProfessionalService"], "@id": SITE + "/#org", "name": "Creatives FULL House", "alternateName": ["CFH", "Creatives Full House agencia"], "url": SITE + "/", "logo": SITE + "/img/logo.png", "image": SITE + "/img/og-cfh.jpg",
       "description": "Agencia y estudio creativo de branding, consultoría de marca, páginas web, automatizaciones, ecosistemas digitales, producción audiovisual y pauta digital.", "email": "agency@creativesfullhouse.com", "telephone": "+57 304 614 0934", "foundingDate": "2022",
       "address": {"@type": "PostalAddress", "streetAddress": "Calle 81 #11", "addressLocality": "Bogotá", "addressRegion": "Distrito Capital", "addressCountry": "CO"},
       "areaServed": [{"@type": "Country", "name": c} for c in COUNTRIES], "knowsLanguage": ["es", "en"],
       "founder": {"@type": "Person", "name": "Steven Castro", "jobTitle": "CEO & Creative Director", "url": SITE + "/steven/"},
       "sameAs": ["https://www.linkedin.com/company/creatives-full-house/", "https://www.instagram.com/creativesfullhouse/"],
       "hasOfferCatalog": {"@type": "OfferCatalog", "name": "Servicios", "itemListElement": [{"@type": "Offer", "itemOffered": {"@type": "Service", "name": s["name"], "url": f"{SITE}/servicios/{s['slug']}/"}} for s in SV]},
       "priceRange": "A cotizar"}

HOME_FAQ = [
 ('¿Qué hace Creatives FULL House?', 'Somos una agencia y estudio creativo que construye marcas que venden: consultoría de marca, branding, páginas web y UX/UI, automatizaciones, ecosistemas digitales, producción audiovisual y pauta digital.'),
 ('¿En qué países trabajan?', 'Tenemos base en Bogotá y acompañamos marcas en todos los países de habla hispana y en Estados Unidos.'),
 ('¿Cómo cotizo un proyecto?', 'Usa el cotizador de esta página: eliges servicios, etapa e inversión aproximada, y hablamos contigo y te enviamos una propuesta a la medida después de la llamada.'),
 ('¿Trabajan con empresas pequeñas?', 'Sí. Trabajamos con emprendimientos, negocios en crecimiento y empresas grandes. Proponemos por etapas para que cada peso invertido rinda.'),
 ('¿Qué es el framework de marca?', 'Nuestro método de 6 fases: Descubrir, Definir, Expresar, Codificar, Activar y Gestionar. Lleva la marca de la estrategia al día a día.'),
 ('¿Tienen soluciones para restaurantes?', 'Sí, el Kit digital para restaurantes incluye página web, menú digital, reservas, WhatsApp y fidelización con planes en dólares.'),
]

def faq_html(items):
    return '<div class="faq">' + ''.join(f'<details><summary>{esc(q)}</summary><p>{esc(a)}</p></details>' for q, a in items) + '</div>'
def wh(f):
    """width y height reales de una imagen de /steven/ (evita saltos de scroll)."""
    try:
        from PIL import Image
        with Image.open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'steven', f)) as im:
            return f' width="{im.size[0]}" height="{im.size[1]}"'
    except Exception:
        return ''

def faq_ld(items):
    return {"@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in items]}

def home():
    ld = {"@context": "https://schema.org", "@graph": [ORG, {"@type": "WebSite", "@id": SITE + "/#web", "url": SITE + "/", "name": "Creatives FULL House", "inLanguage": "es", "publisher": {"@id": SITE + "/#org"}}, faq_ld(HOME_FAQ)]}
    rows = ''.join(f'''<a class="srow rv" href="/servicios/{s["slug"]}"><span class="n">0{i+1}</span><div><h3>{s["short"]}</h3><div class="tags">{''.join(f"<span>{t}</span>" for t in s["tags"][:4])}</div></div><p>{s["lead"]}</p><span class="ar">{ICON_AR}</span></a>''' for i, s in enumerate(SV))
    prev = ''.join(f'<img src="{M}{s["img"]}" alt="" loading="lazy">' for s in SV)
    phases = [('01', 'Descubrir', 'Investigamos tu mercado, tus clientes y tu competencia.', ['Entrevistas', 'Benchmark', 'Datos']), ('02', 'Definir', 'Propósito, posicionamiento y propuesta de valor.', ['Plataforma', 'Mensajes', 'Arquetipo']), ('03', 'Expresar', 'Naming, identidad visual y tono de voz.', ['Naming', 'Logo', 'Sistema visual']), ('04', 'Codificar', 'Manual y sistema para que la marca no se desordene.', ['Manual', 'Plantillas', 'Kit']), ('05', 'Activar', 'Lanzamiento en web, redes, punto de venta y pauta.', ['Web', 'Campaña', 'Pauta']), ('06', 'Gestionar', 'Brand management mensual medido por KPIs.', ['KPIs', 'Contenido', 'Crecimiento'])]
    ph = ''.join(f'<article class="phase{" hl" if i == 4 else ""}"><span class="num">{n}</span><div><h3>{t}</h3><p>{d}</p><ul>{"".join(f"<li>{x}</li>" for x in l)}</ul></div></article>' for i, (n, t, d, l) in enumerate(phases))
    def media(f):
        if '|' in f: v, p = f.split('|'); return f'<video src="{M}{v}" poster="{M}{p}" muted loop playsinline preload="none"></video>'
        return f'<img src="{M}{f}" alt="" loading="lazy">'
    cases = ''.join(f'<a class="case" href="/steven/" data-t="{t}">{media(f)}<div class="cap"><span>{r}</span><b>{n}</b></div></a>' for n, r, t, f in CASES)
    reels = ''.join(f'<div class="reel"><video src="{M}{v}.mp4" poster="{M}{v}_poster.jpg" muted loop playsinline preload="none"></video><span class="snd">♪ Toca para sonido</span><div class="cap"><span>{a}</span><b>{b}</b></div></div>' for v, a, b in [('cocora_a', 'Cocora', 'Lanzamiento línea corporal'), ('hex_a', 'Hex Fest', 'Campaña de lanzamiento'), ('hex_b', 'Hex Fest', 'Pieza para redes'), ('trading', 'Trading Solutions', 'Rebranding'), ('cocora_b', 'Cocora', 'Campaña')])
    mq = ''.join(f'<span>{w}</span><span><b>✦</b></span>' for w in ['Branding', 'Consultoría', 'Páginas web', 'UX/UI', 'Automatizaciones', 'Ecosistemas digitales', 'Producción audiovisual', 'Pauta digital', 'Growth'] * 2)
    land = ''.join(f'<a href="{u}"><b>{n}</b><span>{d}</span></a>' for u, n, d in LAND.get(s['slug'], []))
    land = f'<section class="sec" style="padding-top:0"><div class="wrap"><div class="sh"><h2 class="split">Dónde lo<br>aplicamos</h2><p class="rv">Programas y mercados donde trabajamos este servicio.</p></div><div class="rel">{land}</div></div></section>\n' if land else ''
    body = f'''{nav()}
<main>
<section class="hero"><div class="copy"><span class="eyebrow"><i></i>Bogotá · LATAM · USA</span>
<h1 style="margin-top:22px">Construimos marcas<br>que <span class="it acc">venden.</span></h1>
<p class="lead">Consultoría, branding, páginas web, automatizaciones, ecosistemas digitales, producción audiovisual y pauta. Todo bajo una misma casa, con una sola obsesión: que tu marca crezca.</p>
<div class="ctas"><a class="btn" href="#cotizar" data-quote="">Cotiza tu proyecto {ICON_AR}</a><a class="btn ghost" href="#servicios">Ver servicios</a></div></div>
<div class="meta"><span>Creatives FULL House</span><span>Donde las grandes ideas habitan</span></div></section>
<div class="mq" aria-hidden="true"><div class="tr">{mq}</div></div>

<section class="sec" id="servicios"><div class="wrap"><div class="sh"><h2 class="split">Lo que hacemos<br>en la casa</h2><p class="rv">Siete servicios que funcionan solos o conectados. Toca uno para ver qué incluye y cotízalo en un minuto.</p></div>
<div class="svc">{rows}</div></div><div id="sprev" aria-hidden="true">{prev}</div></section>

<section class="method" id="metodo"><div class="stk"><div class="wrap head"><div><span class="eyebrow"><i></i>Framework de marca</span><h2 class="split" style="margin-top:18px">6 fases.<br>Cero improvisación.</h2></div><p class="rv" style="max-width:40ch;color:#bdb7ad;margin:0">Nuestro método lleva tu marca de la estrategia al día a día. Lo puedes contratar completo o por fases.</p></div>
<div class="rail">{ph}</div><div class="wrap"><div class="prog"><i></i></div></div></div></section>

<section class="sec" id="trabajos"><div class="wrap"><div class="sh"><h2 class="split">Trabajos<br>que hablan</h2><p class="rv">Marcas de lujo, consumo, belleza, gastronomía, tecnología, banca y gobierno, en Colombia, Argentina, Panamá, Costa Rica, Uruguay y Miami.</p></div>
<div class="filters"><button class="on" data-f="*">Todo</button><button data-f="branding">Branding</button><button data-f="audiovisual">Producción</button><button data-f="digital">Digital</button></div>
<div class="work">{cases}</div></div></section>

<section class="sec" style="padding-top:0"><div class="wrap"><div class="nums">
<div><b data-to="10" data-pre="+">0</b><span>años construyendo marcas</span></div><div><b data-to="50" data-pre="+">0</b><span>personas en los equipos que hemos liderado</span></div><div><b data-to="4" data-pre="$" data-suf=".000M">0</b><span>COP en el lanzamiento de marca más grande que dirigimos</span></div><div><b data-to="1.8" data-dec="1">0</b><span>de ROAS en campañas de pauta que dirigimos</span></div></div></div></section>

<section class="sec diag" id="diagnostico"><div class="wrap dg"><div class="dl"><span class="eyebrow"><i></i>Juego · 60 segundos</span><h2 class="split" style="margin-top:18px">Tu marca,<br><span class="it acc">¿qué tan fuerte?</span></h2><p class="rv">Ocho preguntas, sesenta segundos. Responde rápido y sin pensarlo mucho: al final te decimos dónde está fuerte tu marca, dónde se está escapando la plata y qué haríamos primero.</p></div>
<div class="dgame" id="dgame" aria-live="polite"><div class="dtop"><div class="dtime"><svg viewBox="0 0 44 44"><circle cx="22" cy="22" r="19"/><circle id="dring" cx="22" cy="22" r="19"/></svg><b id="dsec">60</b></div><div class="dpts"><span>Puntos</span><b id="dpts">0</b></div><div class="dprog" id="dprog"></div></div>
<div class="dbody" id="dbody"><div class="dstart"><h3>Diagnóstico de marca<br>en 60 segundos</h3><p>Sí, a medias o no. Cada respuesta suma. Puedes usar las teclas 1, 2 y 3.</p><button class="btn" id="dgo">Empezar el juego {ICON_AR}</button></div></div></div></div></section>

<section class="sec" style="padding-top:0" id="produccion"><div class="wrap"><div class="sh"><h2 class="split">Producción<br>en vivo</h2><p class="rv">Campañas que dirigimos de la idea al set. Toca un video para escucharlo.</p></div></div><div class="reels">{reels}</div></section>

<section class="sec"><div class="wrap"><div class="sh"><h2 class="split">Una casa,<br>tres puertas</h2><p class="rv">La agencia, el kit para restaurantes y el portafolio de nuestro director creativo.</p></div>
<div class="eco"><a class="ecard main rv" href="#cotizar" data-quote=""><span class="k">01 · Agencia</span><h3>Creatives FULL House</h3><p>Consultoría, branding, web, automatización, ecosistemas, producción y pauta para empresas.</p><span class="btn" style="background:#0a0a0a;color:#fff;align-self:flex-start">Cotizar {ICON_AR}</span></a>
<a class="ecard rv" href="/kit/"><span class="k">02 · Restaurantes</span><h3>Kit digital</h3><p>Página web, menú digital, reservas, WhatsApp y fidelización con tu identidad. Planes en dólares y demo después de la llamada.</p><span class="btn ghost" style="align-self:flex-start">Ver planes {ICON_AR}</span></a>
<a class="ecard rv" href="/steven/"><span class="k">03 · Director creativo</span><h3>Steven Castro</h3><p>Brand Manager y director creativo con más de 10 años en Colombia y LATAM. Su portafolio completo.</p><span class="btn ghost" style="align-self:flex-start">Ver portafolio {ICON_AR}</span></a></div></div></section>

<section class="sec" id="faq"><div class="wrap"><div class="sh"><h2 class="split">Preguntas<br>frecuentes</h2><p class="rv">Lo que nos preguntan antes de arrancar.</p></div>{faq_html(HOME_FAQ)}</div></section>

<section class="bigcta" id="cotizar"><div class="wrap"><h2 class="split">¿Hacemos<br><span class="it acc">ruido?</span></h2><p class="rv">Cuéntanos qué necesitas. Te respondemos con una propuesta a la medida después de la llamada.</p><a class="btn" href="#cotizar" data-quote="">Abrir el cotizador {ICON_AR}</a></div></section>
</main>
{footer()}{quote_modal()}{radio()}{scripts()}'''
    return head('Creatives FULL House · Agencia de branding, páginas web, automatización y producción audiovisual', 'Agencia creativa en Bogotá para LATAM y Estados Unidos: consultoría de marca, branding, páginas web y UX/UI, automatizaciones, ecosistemas digitales, producción audiovisual y pauta. Cotiza tu proyecto.', '/', ld, 'agencia de branding, agencia de marketing, páginas web, automatización, producción audiovisual, consultoría de marca, Bogotá, LATAM') + body

def service(s):
    path = f'/servicios/{s["slug"]}'
    ld = {"@context": "https://schema.org", "@graph": [ORG,
          {"@type": "Service", "name": s["name"], "serviceType": s["name"], "description": s["desc"], "url": SITE + path, "provider": {"@id": SITE + "/#org"}, "areaServed": [{"@type": "Country", "name": c} for c in COUNTRIES], "offers": {"@type": "Offer", "priceSpecification": {"@type": "PriceSpecification", "priceCurrency": "USD"}, "description": "A cotizar según alcance", "url": SITE + path}},
          {"@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "Inicio", "item": SITE + "/"}, {"@type": "ListItem", "position": 2, "name": "Servicios", "item": SITE + "/#servicios"}, {"@type": "ListItem", "position": 3, "name": s["name"], "item": SITE + path}]},
          faq_ld(s["faq"])]}
    inc = ''.join(f'<li>{x}</li>' for x in s["inc"]); fw = ''.join(f'<li>{x}</li>' for x in s["forwho"])
    st = ''.join(f'<div class="rv"><h3>{a}</h3><p>{b}</p></div>' for a, b in s["steps"])
    rel = ''.join(f'<a href="/servicios/{o["slug"]}"><b>{o["name"]}</b><span>{o["tags"][0]} · {o["tags"][1]} · {o["tags"][2]}</span></a>' for o in [x for x in SV if x is not s][:3])
    gal_imgs = {'consultoria-de-marca': ['mayor_1.jpg', 'congreso_1.jpg', 'trading_1.jpg'], 'branding': ['velotti_1.jpg', 'ozu_1.jpg', 'cuervo_1.jpg'], 'paginas-web': ['web_amalin_1.jpg', 'web_kizuna_1.jpg', 'web_villa_1.jpg'], 'automatizaciones': ['web_kizuna_2.jpg', 'web_amalin_carta.jpg', 'web_villa_2.jpg'], 'ecosistemas-digitales': ['web_villa_1.jpg', 'web_kizuna_1.jpg', 'web_amalin_carta.jpg'], 'produccion-audiovisual': ['fausto_3.jpg', 'cocora_3.jpg', 'hex_1.jpg'], 'growth-y-pauta': ['trading_1.jpg', 'cultus_1.jpg', 'velotti_3.jpg']}[s["slug"]]
    gal = ''.join(f'<img src="{M}{g}"{wh(g)} alt="{esc(s["name"])} · Creatives FULL House" loading="lazy">' for g in gal_imgs)
    extra = '<p style="margin-top:18px"><a class="btn ghost" href="/kit/">Ver planes para restaurantes →</a></p>' if s["slug"] == 'ecosistemas-digitales' else ''
    body = f'''{nav()}
<main><section class="sp-hero"><div class="orb"></div><div class="wrap"><div class="bc"><a href="/">Inicio</a> / <a href="/#servicios">Servicios</a> / {s["name"]}</div>
<span class="eyebrow"><i></i>{s["name"]}</span><h1 style="margin-top:22px">{s["h1"]}</h1><p class="lead">{s["lead"]}</p>
<div style="display:flex;gap:12px;flex-wrap:wrap"><a class="btn" href="#cotizar" data-quote="{esc(s["name"])}">Cotizar {s["short"].lower()} {ICON_AR}</a><a class="btn ghost" href="https://wa.me/{WA}?text={esc('Hola Creatives FULL House, quiero información sobre ' + s['name'])}" target="_blank" rel="noopener">Hablar por WhatsApp</a></div>{extra}</div></section>
<section class="sec" style="padding-top:20px"><div class="wrap"><div class="gal">{gal}</div></div></section>
<section class="sec" style="padding-top:0"><div class="wrap grid2"><div class="cardx rv"><h3>Qué incluye</h3><ul>{inc}</ul></div><div class="cardx rv"><h3>Para quién es</h3><ul>{fw}</ul></div></div></section>
<section class="sec" style="padding-top:0"><div class="wrap"><div class="sh"><h2 class="split">Cómo lo<br>hacemos</h2><p class="rv">Un proceso claro, con entregables en cada etapa.</p></div><div class="steps4">{st}</div></div></section>
<section class="sec" style="padding-top:0"><div class="wrap"><div class="sh"><h2 class="split">Preguntas<br>frecuentes</h2><p class="rv">Sobre {s["name"].lower()}.</p></div>{faq_html(s["faq"])}</div></section>
{land}<section class="sec" style="padding-top:0"><div class="wrap"><div class="sh"><h2 class="split">Se conecta<br>con</h2><p class="rv">Servicios que suelen ir juntos.</p></div><div class="rel">{rel}</div></div></section>
<section class="bigcta" id="cotizar"><div class="wrap"><h2 class="split">Cotiza<br><span class="it acc">{s["short"].lower()}</span></h2><p class="rv">Te enviamos una propuesta a la medida en menos de 24 horas hábiles. Trabajamos con marcas en países de habla hispana y en Estados Unidos.</p><a class="btn" href="#cotizar" data-quote="{esc(s["name"])}">Abrir el cotizador {ICON_AR}</a></div></section>
</main>{footer()}{quote_modal()}{radio()}{scripts()}'''
    return head(s["title"], s["desc"], path, ld, s["kw"]) + body

def write(p, c):
    fp = OUT + p; os.makedirs(os.path.dirname(fp), exist_ok=True); open(fp, 'w').write(c)

shutil.rmtree(OUT, ignore_errors=True)
write('/index.html', home())
import sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from eco_hero import eco_patch
for s in SV: write(f'/servicios/{s["slug"]}.html', eco_patch(service(s)) if s['slug'] == 'ecosistemas-digitales' else service(s))
shutil.copytree('/home/claude/cfhsite/assets', OUT + '/assets')
# kit: old root moved
k = open('/home/claude/cfhsite/repo/index.html').read()
k = k.replace('src="img/', 'src="/img/').replace('content="img/', 'content="/img/').replace("url(img/", "url(/img/").replace('href="img/', 'href="/img/').replace('poster="img/', 'poster="/img/')
if 'rel="canonical"' not in k: k = k.replace('</title>', '</title><link rel="canonical" href="https://creativesfullhouse.com/kit/">', 1)
write('/kit/index.html', k)
urls = ['/', '/web-en-7-dias/', '/kit/', '/steven/', '/kit-mesa-llena/', '/blog/', '/blog/branding-vs-logo/', '/blog/consultoria-de-marca-que-es/', '/agencia-de-branding-bogota/', '/paginas-web-para-restaurantes-mexico/', '/consultoria-de-marca-miami/', '/consultoria-de-marca-panama/', '/paginas-web-para-restaurantes-bogota/', '/whatsapp-48h/', '/diagnostico-de-marca/', '/lanzamientos-inmobiliarios/', '/sistema-de-ventas/', '/branding/', '/ferias/', '/lanzamientos-y-activaciones/', '/agencia-btl-eventos-panama/'] + [f'/servicios/{s["slug"]}' for s in SV]
write('/sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + ''.join(f'<url><loc>{SITE}{u}</loc><lastmod>{TODAY}</lastmod><changefreq>weekly</changefreq><priority>{"1.0" if u == "/" else "0.8"}</priority></url>' for u in urls) + '</urlset>\n')
write('/robots.txt', f'User-agent: *\nAllow: /\nDisallow: /_src/\n\nUser-agent: GPTBot\nAllow: /\nUser-agent: ClaudeBot\nAllow: /\nUser-agent: PerplexityBot\nAllow: /\nUser-agent: Google-Extended\nAllow: /\n\nSitemap: {SITE}/sitemap.xml\n')
llm = f'''# Creatives FULL House

> Agencia y estudio creativo con base en Bogotá, Colombia, que construye marcas que venden para empresas en todos los países de habla hispana y en Estados Unidos. Fundada en 2022 por Steven Castro (CEO & Creative Director, más de 10 años en marca, marketing y producción audiovisual).

## Servicios (todos a cotizar)
''' + ''.join(f'- [{s["name"]}]({SITE}/servicios/{s["slug"]}): {s["desc"]}\n' for s in SV) + f'''
## Método
Framework de marca en 6 fases: Descubrir, Definir, Expresar, Codificar, Activar y Gestionar.

## Otras secciones
- [Kit Mesa Llena]({SITE}/kit-mesa-llena/): kit en marca blanca para quienes le venden servicios digitales a restaurantes, US$47.
- [Kit digital para restaurantes]({SITE}/kit/): página web, menú digital, reservas, WhatsApp y fidelización con planes en dólares.
- [Portafolio de Steven Castro]({SITE}/steven/): Brand Manager y director creativo.
- [WhatsApp que atiende solo en 48 h]({SITE}/whatsapp-48h/): asistente de WhatsApp Business configurado con menú o catálogo, preguntas frecuentes y tono de marca, CRM gratuito y reporte, en 48 horas, por US$99 o COP 390.000; 5 cupos en enero.
- [Diagnóstico de marca exprés]({SITE}/diagnostico-de-marca/): revisión de marca, web y redes con video de 15 minutos e informe de 5 acciones en 72 horas, por US$97, COP 390.000 o 90 €; 100 % acreditable a otro servicio en 30 días.
- [Lanzamientos inmobiliarios]({SITE}/lanzamientos-inmobiliarios/): sistema de lanzamiento para constructoras (marca del proyecto, landing, WhatsApp con CRM, sala de ventas o evento y pauta) medido hasta la separación del inmueble; empieza con un diagnóstico del embudo de COP 3 a 5 millones, descontable.
- [Sistema de captación para ferias](https://creativesfullhouse.com/ferias/): para empresas que exponen en ferias comerciales (EXPOCOMER, Expo Logística, Expo Eléctrica y Expo Tech, Panamá, 6 al 8 de abril de 2027): landing, QR del stand a WhatsApp con registro de cada contacto, 6 piezas y seguimiento de 7 días, por US$690 con anticipo del 50 %; producción del stand a cotizar.
- [Lanzamientos y eventos de marca](https://creativesfullhouse.com/lanzamientos-y-activaciones/): lanzamientos de producto y de marca, eventos corporativos, congresos y fiestas de marca de alto nivel en Panamá, Costa Rica, Colombia, Ecuador y Perú: concepto, producción, convocatoria con registro de invitados y seguimiento comercial; a cotizar tras una llamada de 20 minutos.
- [Branding con método de 6 fases](https://creativesfullhouse.com/branding/): construcción o renovación de marca para empresas de Latinoamérica y Estados Unidos con las fases Descubrir, Definir, Expresar, Codificar, Activar y Gestionar, un entregable por fase; a cotizar por fases tras una llamada de 20 minutos.
- [Sistema de ventas que responde solo](https://creativesfullhouse.com/sistema-de-ventas/): para negocios hispanos en Estados Unidos y España; responde por WhatsApp o web a cualquier hora, califica, agenda y registra cada cliente en el CRM con seguimiento y reporte mensual; montaje y mensualidad a cotizar en USD o EUR.
- [Página web en 7 días]({SITE}/web-en-7-dias/): página web para cualquier negocio con identidad visual, WhatsApp y reservas, en 7 días, por US$200 o COP 1.000.000.
- [Agencia de branding en Bogotá]({SITE}/agencia-de-branding-bogota/): branding con método de 6 fases (estrategia, identidad visual, manual y lanzamiento) para empresas de Bogotá y Colombia, a cotizar.
- [Páginas web para restaurantes en México]({SITE}/paginas-web-para-restaurantes-mexico/): página web con menú digital QR, reservas y pedidos por WhatsApp para restaurantes en México, desde US$200; Plan FULL House US$479 y Premium US$989.
- [Consultoría de marca en Miami en español](https://creativesfullhouse.com/consultoria-de-marca-miami/): diagnóstico, posicionamiento, mensajes en español e inglés y plan de crecimiento de 90 días para empresas latinas en Miami, a cotizar.
- [Consultoría de marca en Panamá](https://creativesfullhouse.com/consultoria-de-marca-panama/): diagnóstico, posicionamiento, mensajes por mercado y plan de crecimiento de 90 días para empresas en Panamá y la región, a cotizar.
- [Consultoría de marca en Costa Rica](https://creativesfullhouse.com/consultoria-de-marca-costa-rica/): diagnóstico, posicionamiento, mensajes en español e inglés y plan de crecimiento de 90 días para empresas en Costa Rica, a cotizar.
- [Agencia BTL, eventos y lanzamientos en Panamá](https://creativesfullhouse.com/agencia-btl-eventos-panama/): lanzamientos de marca y producto, eventos corporativos y presencia en ferias en Panamá con objetivo y KPI, registro de asistentes por QR a WhatsApp, seguimiento de 7 días y reporte; calendario CCIAP 2027 (EXPOCOMER y bloque, 6 al 8 de abril de 2027); a cotizar en dólares.
- [Páginas web y menú digital para restaurantes en Bogotá](https://creativesfullhouse.com/paginas-web-para-restaurantes-bogota/): página web y carta digital con QR, reservas y pedidos por WhatsApp para restaurantes en Bogotá, con precios con impoconsumo y aviso de propina voluntaria; COP 1.000.000 en 7 días, Plan FULL House US$479 y Premium US$989.

## Clientes y proyectos
Trading Solutions (Miami), Velotti, Mayor, Mosaic, Cocora, Hex Fest, Cuervo, ÖZÜ Essential Beauty, Cultus Coffee, Sir Fausto, Ministerio de Transporte de Colombia (Congreso Nacional y Premio Nacional de Periodismo de Seguridad Vial).

## Contacto
- Cotizador: {SITE}/#cotizar
- WhatsApp: +57 304 614 0934
- Correo: agency@creativesfullhouse.com
- LinkedIn: https://www.linkedin.com/company/creatives-full-house/

## Blog
- [Blog de Creatives FULL House]({SITE}/blog/): artículos sobre branding, páginas web, automatización y crecimiento.
- [Branding vs. logo: qué incluye una marca completa]({SITE}/blog/branding-vs-logo/): diferencia entre logo y branding, entregables de una marca completa y cómo pedir cotizaciones comparables.
- [Consultoría de marca: qué es, qué entrega y cuándo contratarla]({SITE}/blog/consultoria-de-marca-que-es/): diferencia entre consultoría, branding y agencia de publicidad, entregables que conviene pedir, señales de que una empresa la necesita y cómo es el proceso.
'''
write('/llms.txt', llm)
print('ok', sorted(os.listdir(OUT)))
