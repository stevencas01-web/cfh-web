# Hero de /servicios/ecosistemas-digitales: sin resplandor, titular a 3 líneas en celular,
# demo de CFH del flujo de reserva (restaurante ficticio, rotulado "Demo") y solo 2 botones.
# build.py lo aplica sobre la página generada; también sirve para parchear el HTML publicado.

ECO_STYLE = '''<style>
.sp-hero.ecoh{padding:150px 0 70px}
.ecoh .ehg{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,.85fr);gap:clamp(36px,5vw,80px);align-items:center}
.ecoh h1{font-size:clamp(48px,5.4vw,86px)!important;max-width:13ch}
.ecoh .lead{max-width:50ch}
.edemo{margin:0;justify-self:center;width:100%;max-width:330px}
.etop{display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;font:600 11px/1 var(--sans);letter-spacing:.14em;text-transform:uppercase;color:var(--mute)}
.etop b{background:var(--acc);color:#0a0a0a;padding:7px 10px;border-radius:99px;letter-spacing:.1em}
.eph{background:#1b1b1b;border:1px solid var(--line);border-radius:40px;padding:12px}
.esc{position:relative;height:468px;border-radius:30px;background:#f3efe6;color:#141414;overflow:hidden;font-family:var(--sans)}
.ess{position:absolute;inset:0;padding:22px 18px;display:flex;flex-direction:column;gap:10px;opacity:0;transform:translateY(14px);transition:opacity .45s,transform .45s;pointer-events:none}
.ess.on{opacity:1;transform:none;pointer-events:auto}
.ess .bar{display:flex;justify-content:space-between;font-size:11px;font-weight:600;color:#6b655c}
.ess h4{margin:4px 0 0;font-size:22px;font-weight:800;letter-spacing:-.03em;line-height:1.05}
.ess .sub{font-size:12px;color:#6b655c;margin:0}
.eit{display:flex;justify-content:space-between;align-items:center;background:#fff;border-radius:14px;padding:12px 14px;font-size:13px;font-weight:600}
.eit span{color:#6b655c;font-weight:500}
.ecta{margin-top:auto;background:#0a0a0a;color:#fff;border-radius:14px;padding:14px;text-align:center;font-weight:700;font-size:14px}
.ecta.g{background:#1f9d55}
.echips{display:flex;gap:8px;flex-wrap:wrap}
.echips i{font-style:normal;background:#fff;border-radius:99px;padding:9px 13px;font-size:13px;font-weight:600}
.echips i.s{background:var(--acc);color:#0a0a0a}
.ewa{background:#e9e2d4}
.ebub{max-width:86%;padding:10px 12px;border-radius:14px;font-size:13px;line-height:1.4}
.ebub.me{align-self:flex-end;background:#d9f7c6;border-bottom-right-radius:4px}
.ebub.it2{align-self:flex-start;background:#fff;border-bottom-left-radius:4px}
.ebub small{display:block;font-size:10px;color:#6b655c;margin-top:4px;text-align:right}
.erow{display:grid;grid-template-columns:1fr auto;gap:2px 10px;background:#fff;border-radius:14px;padding:11px 14px;font-size:13px}
.erow b{font-weight:700}.erow span{color:#6b655c;font-size:12px}
.erow em{font-style:normal;grid-row:1/3;grid-column:2;align-self:center;font-size:11px;font-weight:700;padding:6px 9px;border-radius:99px;background:#ece6da}
.erow.n{outline:2px solid var(--acc)}.erow.n em{background:var(--acc);color:#0a0a0a}
.enote{font-size:12px;font-weight:600;background:#0a0a0a;color:#f3efe6;border-radius:12px;padding:10px 12px;margin-top:auto}
.esteps{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-top:14px}
.esteps button{font:600 11px/1.2 var(--sans);color:var(--mute);background:none;border:0;border-top:3px solid var(--line);padding:9px 0 0;text-align:left;cursor:pointer}
.esteps button.on{color:var(--ink);border-top-color:var(--acc)}
.edemo figcaption{font-size:13px;color:var(--mute);margin-top:12px;line-height:1.5}
.edemo figcaption a{color:var(--ink);text-decoration:underline;text-underline-offset:3px}
@media(max-width:860px){.ecoh .ehg{grid-template-columns:minmax(0,1fr)}.ecoh h1{font-size:clamp(34px,9.4vw,48px)!important}.edemo{justify-self:start}.esc{height:480px}}
</style>'''

ECO_DEMO = '''<figure class="edemo" aria-label="Demo del flujo de reserva">
<div class="etop"><b>Demo</b><span>Restaurante ficticio</span></div>
<div class="eph"><div class="esc" id="esc">
<div class="ess on"><div class="bar"><span>Casa Brasa</span><span>Menú</span></div><h4>Parrilla de la casa</h4><p class="sub">Menú digital con tu marca, sin app.</p>
<div class="eit">Picaña al carbón <span>$46.000</span></div><div class="eit">Costilla 12 horas <span>$52.000</span></div><div class="eit">Limonada de coco <span>$12.000</span></div>
<div class="ecta">Reservar mesa</div></div>
<div class="ess"><div class="bar"><span>Casa Brasa</span><span>Reserva</span></div><h4>¿Para cuántos?</h4>
<div class="echips"><i>2</i><i class="s">4</i><i>6</i><i>8+</i></div><p class="sub" style="margin-top:8px">Viernes</p>
<div class="echips"><i>7:00&nbsp;p.&nbsp;m.</i><i class="s">8:00&nbsp;p.&nbsp;m.</i><i>9:00&nbsp;p.&nbsp;m.</i></div>
<div class="ecta g">Reservar por WhatsApp</div></div>
<div class="ess ewa"><div class="bar"><span>WhatsApp · Casa Brasa</span><span>ahora</span></div>
<div class="ebub me">Hola, quiero reservar para 4 el viernes a las 8:00&nbsp;p.&nbsp;m.<small>8:41&nbsp;p.&nbsp;m.</small></div>
<div class="ebub it2">¡Listo, Ana! Mesa para 4 confirmada el viernes a las 8:00&nbsp;p.&nbsp;m. Te escribimos 2 horas antes para recordarte.<small>8:41&nbsp;p.&nbsp;m.</small></div>
<div class="ebub it2">¿Celebran algo? Así te tenemos la mesa lista.<small>8:41&nbsp;p.&nbsp;m.</small></div></div>
<div class="ess"><div class="bar"><span>Panel del equipo</span><span>Viernes</span></div><h4>Reservas de hoy</h4>
<div class="erow n"><b>Ana · 4 personas</b><span>8:00&nbsp;p.&nbsp;m. · WhatsApp</span><em>Nueva</em></div>
<div class="erow"><b>Carlos · 2 personas</b><span>7:30&nbsp;p.&nbsp;m. · Web</span><em>Confirmada</em></div>
<div class="erow"><b>Laura · 6 personas</b><span>9:00&nbsp;p.&nbsp;m. · Instagram</span><em>Confirmada</em></div>
<div class="enote">Ana quedó en tu base de clientes. Si no vuelve en 30 días, le llega una invitación.</div></div>
</div></div>
<div class="esteps" id="esteps"><button class="on" type="button">1 Menú</button><button type="button">2 Reserva</button><button type="button">3 WhatsApp</button><button type="button">4 Panel</button></div>
<figcaption>Demo de Creatives FULL House con un restaurante ficticio: así reserva hoy tu cliente. <a href="/kit/">Ver planes para restaurantes</a></figcaption>
</figure>
<script>(function(){var s=document.querySelectorAll('#esc .ess'),b=document.querySelectorAll('#esteps button'),i=0,t,rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;function go(n){s[i].classList.remove('on');b[i].classList.remove('on');i=n;s[i].classList.add('on');b[i].classList.add('on')}function auto(){clearInterval(t);if(!rm)t=setInterval(function(){go((i+1)%s.length)},3400)}b.forEach(function(x,n){x.addEventListener('click',function(){go(n);auto();try{(window.dataLayer=window.dataLayer||[]).push({event:'eco_demo_step',step:n+1})}catch(e){}})});auto()})();</script>'''


def eco_patch(html):
    """Aplica el hero nuevo a la página de ecosistemas digitales (generada o publicada)."""
    html = html.replace('</head>', ECO_STYLE + '\n</head>', 1)
    html = html.replace('<section class="sp-hero"><div class="orb"></div><div class="wrap">',
                        '<section class="sp-hero ecoh"><div class="wrap ehg"><div class="ecol">', 1)
    old_extra = '<p style="margin-top:18px"><a class="btn ghost" href="/kit/">Ver planes para restaurantes →</a></p></div></section>'
    if old_extra in html:
        html = html.replace(old_extra, '</div>' + ECO_DEMO + '</div></section>', 1)
    else:
        raise SystemExit('eco_patch: no encontré el cierre del hero')
    return html
