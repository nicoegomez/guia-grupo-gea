# -*- coding: utf-8 -*-
"""Genera index.html (contenido completo en HTML, funciona sin JS) a partir de content.py.
Uso:  python3 tools/build.py        (desde la carpeta del proyecto)
"""
import html, sys, os, datetime
sys.path.insert(0, os.path.dirname(__file__))
from content import *

V = datetime.datetime.now().strftime("%Y%m%d%H%M")
e = html.escape

ICONS = {
    "banner": '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="9" width="38" height="24" rx="4"/><path d="M5 27l9-8 8 7 6-5 15 11"/><circle cx="32" cy="17" r="2.5"/><path d="M14 40h20"/></svg>',
    "web": '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="8" width="38" height="28" rx="4"/><path d="M5 16h38"/><circle cx="10" cy="12" r=".8"/><circle cx="14" cy="12" r=".8"/><path d="M14 26h12M14 31h20M31 21l5 5-5 5"/><path d="M18 42h12"/></svg>',
    "content": '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="6" width="16" height="16" rx="3"/><rect x="26" y="6" width="16" height="10" rx="3"/><rect x="26" y="20" width="16" height="22" rx="3"/><rect x="6" y="26" width="16" height="16" rx="3"/></svg>',
    "crm": '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="24" cy="16" r="7"/><path d="M9 41c1-8 7-12 15-12s14 4 15 12"/><path d="M36 10l3-3m0 0v4m0-4h-4"/></svg>',
    "shield": '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M24 5l15 6v11c0 10-6 17-15 21C15 39 9 32 9 22V11z"/><path d="M17 24l5 5 9-10"/></svg>',
    "store": '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M7 18l3-10h28l3 10"/><path d="M7 18c0 3 2.5 5 5.5 5s5.5-2 5.5-5c0 3 2.5 5 6 5s6-2 6-5c0 3 2.5 5 5.5 5S41 21 41 18"/><path d="M10 25v15h28V25M20 40V31h8v9"/></svg>',
    "key": '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="16" cy="28" r="9"/><path d="M23 22l16-16M33 12l5 5M28 17l4 4"/></svg>',
}


def step_html(s, i, total, gallery):
    bullets = "".join(f"<li>{e(b)}</li>" for b in s["b"])
    tip = f'<p class="tip"><span aria-hidden="true">💡</span> {e(s["tip"])}</p>' if s.get("tip") else ""
    badge = "" if gallery else f'<span class="badge" aria-hidden="true">{i+1}</span>'
    if s.get("stat"):
        fig = f'<div class="step-fig stat"><strong>{e(s["stat"][0])}</strong><span>{e(s["stat"][1])}</span></div>'
    else:
        fig = f'<figure class="step-fig"><img src="assets/img/{s["img"]}.webp" alt="Captura: {e(s["t"])}" width="1000" height="563" loading="lazy" decoding="async"><button class="zoom" type="button" aria-label="Ampliar imagen"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7"/></svg></button></figure>'
    return f'''<li class="step" data-step="{i}" data-title="{e(s["t"])}">
{fig}
<div class="step-body">{badge}<h4>{e(s["t"])}</h4><ul>{bullets}</ul>{tip}</div></li>'''


def topic_html(g, t, ti):
    gallery = t.get("gallery")
    n = len(t["steps"])
    steps = "".join(step_html(s, i, n, gallery) for i, s in enumerate(t["steps"]))
    cls = "steps gallery" if gallery else "steps"
    return f'''<section class="topic{' is-gallery' if gallery else ''}{' is-active' if ti == 0 else ''}" id="{g["id"]}-{t["id"]}" data-topic="{t["id"]}" aria-label="{e(t["title"])}">
<ol class="{cls}">{steps}</ol></section>'''


def guide_html(g):
    tabs = "".join(
        f'<a class="tab{" is-active" if i == 0 else ""}" href="#{g["id"]}-{t["id"]}" data-topic="{t["id"]}"><span class="tab-n">{i+1}</span>{e(t["title"])}</a>'
        for i, t in enumerate(g["topics"]))
    topics = "".join(topic_html(g, t, i) for i, t in enumerate(g["topics"]))
    if g["contact"]:
        cl, cm = g["contact"]
        helpline = f'<p class="guide-help">¿Te quedó una duda? {e(cl)}: <a href="mailto:{cm}">{cm}</a></p>'
    else:
        helpline = '<p class="guide-help">Ante cualquier duda o un posible reclamo, avisá de inmediato a Grupo GEA.</p>'
    simmount = f'<div class="sim" data-sim="{g["sim"]}"></div>' if g.get("sim") else ""
    pre = '<details class="static-steps"><summary>Ver el paso a paso en capturas del manual</summary>' if g.get("sim") else ""
    post = '</details>' if g.get("sim") else ""
    return f'''<section class="guide reveal" id="{g["id"]}" data-guide="{g["id"]}">
<header class="guide-head">
<div class="guide-num" aria-hidden="true">{g["num"]} /</div>
<h2>{e(g["title"])}</h2>
<p class="guide-lead">{e(g["lead"])}</p>
</header>
{simmount}{pre}<nav class="tabs" aria-label="Temas de {e(g["title"])}">{tabs}</nav>
<div class="panel">{topics}</div>{post}
{helpline}
</section>'''


def card_html(g):
    return f'''<a class="card" href="#{g["id"]}" data-go="{g["id"]}"><span class="card-num">{g["num"]}</span><span class="card-ico" aria-hidden="true">{ICONS[g["icon"]]}</span><strong>{e(g["title"])}</strong><span class="card-s">{e(g["short"])}</span><span class="card-arrow" aria-hidden="true">→</span></a>'''


def shortcut_html(lbl, gid, tid):
    href = f"#{gid}-{tid}" if tid else f"#{gid}"
    return f'<a class="chip" href="{href}">{e(lbl)}</a>'


def intranet_html():
    steps = "".join(f'<li><span class="badge">{i+1}</span><div><strong>{e(s["t"])}</strong><span>{e(s["b"][0])}</span></div></li>' for i, s in enumerate(INTRANET))
    return f'''<section class="step0 reveal" id="intranet">
<div class="step0-in">
<div class="step0-txt"><div class="step0-ico" aria-hidden="true">{ICONS["key"]}</div><p class="eyebrow">Paso 0 · Para todo lo que sigue</p><h2>Entrá a la intranet</h2>
<ol class="step0-list">{steps}</ol>
<p class="tip"><span aria-hidden="true">💡</span> {e(INTRANET[1]["tip"])}</p>
<a class="btn" href="https://intranet.grupogea.la/" target="_blank" rel="noopener">Abrir la intranet <span aria-hidden="true">↗</span></a></div>
<figure class="step0-fig"><img src="assets/img/ban-04.webp" alt="Captura de la pantalla de ingreso a la intranet" width="1000" height="563" loading="lazy" decoding="async"></figure>
</div></section>'''


PROV_WHAT = {
    "mayoristas": "Arman y venden viajes: paquetes, hoteles, excursiones y servicios terrestres para que tu agencia los comercialice.",
    "aereos": "Venden pasajes aéreos con tarifas para agencias.",
    "gds": "Sistemas de reserva y emisión de aéreos, hoteles y autos.",
    "asistencia": "Asistencia al viajero y seguros de viaje para tus pasajeros.",
    "trenes": "Tren turístico.",
    "buses": "Pasajes y servicios de bus.",
    "cruceros": "Cruceros marítimos y fluviales y otras embarcaciones.",
    "autos": "Alquiler de autos para tus clientes.",
    "backoffice": "Gestión administrativa de tu agencia.",
    "merch": "Merchandising.",
}
import json as _json
def providers_html():
    data = _json.load(open(os.path.join(os.path.dirname(__file__), "providers.json"), encoding="utf-8"))
    chips = '<button type="button" class="pv-chip is-on" data-cat="all">Todos</button>' + "".join(f'<button type="button" class="pv-chip" data-cat="{i}">{e(t)}</button>' for i, t, _ in data)
    groups = ""
    for i, t, row in data:
        tiles = ""
        for it in row:
            f, n, w, h = it[:4]
            que = it[4] if len(it) > 4 else ""
            cap = f'<small class="pq">{e(que)}</small>' if que else ""
            tiles += (f'<li class="prov" data-name="{e(n.lower())}" data-q="{e(que.lower())}"><div class="pbox"><img src="assets/prov/{f}.webp" alt="{e(n)}" width="{w}" height="{h}" loading="lazy" decoding="async"><span>{e(n)}</span></div>{cap}</li>')
        what = PROV_WHAT.get(i, "")
        wl = f'<p class="prov-what">{e(what)}</p>' if what else ""
        groups += f'<section class="prov-group" data-cat="{i}"><h3>{e(t)} <small>{len(row)}</small></h3>{wl}<ul class="prov-grid">{tiles}</ul></section>'
    total = sum(len(r) for _, _, r in data)
    return f'''<section class="provs reveal" id="proveedores">
<div class="provs-in"><h2 class="sec-title">Proveedores GEA <small>2026-27</small></h2>
<p class="provs-sub">Los {total} proveedores con los que trabajás desde Grupo GEA. Filtrá por rubro o buscá por nombre o por lo que trabajan.</p>
<div class="pv-tools"><input id="pq" type="search" placeholder="Buscar proveedor" autocomplete="off" aria-label="Buscar proveedor"><div class="pv-chips" role="group" aria-label="Rubros">{chips}</div></div>
{groups}
<p class="pv-empty" hidden>No encontramos ese proveedor. Escribinos y lo consultamos.</p></div></section>'''



SLUG = {"banners": "banners", "web": "mi-web", "contenidos": "contenidos", "crm": "gea-connect", "seguro": "seguro"}
ROOT = os.path.join(os.path.dirname(__file__), "..")
PAGES = [dict(slug=SLUG[g["id"]], title=g["title"], g=g) for g in GUIDES] + [dict(slug="proveedores", title="Proveedores", g=None)]
CONTACTS = [("Banners, tu web y contenidos", CONTACT_MKT), ("CRM GEA Connect", CONTACT_CRM)]

SHARE_SVG = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 10.5l6.8-4M8.6 13.5l6.8 4"/></svg>'
HELP_SVG = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 015 .5c0 1.5-2.5 2-2.5 3.5M12 17h.01"/></svg>'


def page_shell(root, title, desc, body, current, scripts, contact_first=0):
    items = [("home", "", "Inicio")] + [(x["slug"], x["slug"] + "/", x["title"]) for x in PAGES]
    nav = "".join(
        '<a href="%s%s"%s>%s</a>' % (root, p, ' class="is-current" aria-current="page"' if k == current else "", e(t))
        for k, p, t in items)
    cs = CONTACTS[contact_first:] + CONTACTS[:contact_first]
    helpc = "".join('<a class="hp-mail" href="mailto:%s"><small>%s</small><strong>%s</strong></a>' % (m, e(l), m) for l, m in cs)
    scr = "".join('<script defer src="%s%s?v=%s"></script>' % (root, s, V) for s in scripts)
    return TEMPLATE.format(root=root, title=e(title), desc=e(desc), body=body, nav=nav, helpc=helpc, scr=scr, V=V,
                           share=SHARE_SVG, helpico=HELP_SVG)


TEMPLATE = """<!DOCTYPE html>
<html lang="es" data-root="{root}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{title} · Guía Grupo GEA</title>
<meta name="description" content="{desc}">
<meta name="theme-color" content="#1650C0">
<meta property="og:title" content="{title} · Guía Grupo GEA">
<meta property="og:description" content="{desc}">
<meta property="og:type" content="website">
<link rel="icon" href="{root}assets/gea-logo.png" type="image/png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Lato:wght@400;700;900&family=Montserrat:wght@600;700;800&display=swap">
<link rel="stylesheet" href="{root}styles.css?v={V}">
<link rel="stylesheet" href="{root}sim.css?v={V}">
<link rel="stylesheet" href="{root}prov.css?v={V}">
<link rel="stylesheet" href="{root}pages.css?v={V}">
<script>document.documentElement.className+=" js";try{{var f=localStorage.getItem("gea-fs");if(f)document.documentElement.setAttribute("data-fs",f)}}catch(e){{}}</script>
</head>
<body>
<a class="skip-link" href="#contenido">Ir al contenido</a>
<header class="topbar" id="top">
<a class="brand" href="{root}" aria-label="Guía Grupo GEA, ir al inicio"><img class="logo" src="{root}assets/img/gea-logo.webp" alt="" width="42" height="42"><span class="brand-t">Guía rápida<small>para agencias</small></span></a>
<nav class="topnav" aria-label="Secciones">{nav}</nav>
<button class="fs-btn" type="button" id="fs" aria-label="Cambiar el tamaño de la letra" title="Cambiar el tamaño de la letra"><span aria-hidden="true">A<b>A</b></span><em>Letra</em></button>
<button class="share" type="button" id="share" aria-label="Compartir esta guía">{share}<span>Compartir</span></button>
</header>
<main id="contenido">
{body}
</main>
<footer class="footer">
<div class="footer-in">
<img class="logo-ext" src="{root}assets/img/logo-extendido-blanco.webp" alt="Grupo GEA, agencias de viajes independientes" width="320" height="86" loading="lazy">
<p>Seguinos en <strong>@grupogeacomunidad</strong> · <a href="https://grupogea.la" target="_blank" rel="noopener">grupogea.la</a></p>
</div>
</footer>
<button class="help-fab" type="button" id="helpfab" aria-expanded="false" aria-controls="helppanel">{helpico}<span>¿Necesitás ayuda?</span></button>
<aside class="help-panel" id="helppanel" hidden aria-label="Asistente de ayuda">
<button class="hp-close" type="button" aria-label="Cerrar la ayuda">×</button>
<h2>Asistente GEA</h2>
<div class="bot-log" id="botlog" role="log" aria-live="polite" aria-label="Conversación"></div>
<div class="bot-sugg" id="botsugg"></div>
<form class="bot-form" id="botform" autocomplete="off">
<label class="sr-only" for="botq">Escribí tu duda</label>
<input id="botq" type="text" placeholder="Escribí tu duda. Ej: cambiar mi logo" enterkeyhint="send">
<button type="submit" aria-label="Enviar">Enviar</button>
</form>
<details class="bot-mails"><summary>Otros contactos</summary>{helpc}</details>
<a class="hp-home" href="{root}">← Volver al inicio y elegir otra cosa</a>
</aside>
<div class="lightbox" id="lightbox" hidden role="dialog" aria-modal="true" aria-label="Imagen ampliada">
<button class="lb-close" type="button" aria-label="Cerrar">×</button>
<img alt="" id="lb-img">
<p id="lb-cap"></p>
</div>
<div class="toast" id="toast" role="status" aria-live="polite"></div>
<script defer src="{root}lib/gsap.min.js"></script>
<script defer src="{root}lib/ScrollTrigger.min.js"></script>
<script defer src="{root}lib/manifest.js?v={V}"></script>
<script defer src="{root}search-index.js?v={V}"></script>
<script defer src="{root}main.js?v={V}"></script>
{scr}
</body>
</html>
"""


def write(slug, html_):
    d = os.path.join(ROOT, slug) if slug else ROOT
    os.makedirs(d, exist_ok=True)
    if slug:
        html_ = html_.replace('src="assets/', 'src="../assets/')
    open(os.path.join(d, "index.html"), "w", encoding="utf-8").write(html_)


def guide_section(g):
    tabs = "".join(
        '<a class="tab%s" href="#%s-%s" data-topic="%s"><span class="tab-n">%d</span>%s</a>'
        % (" is-active" if i == 0 else "", g["id"], t["id"], t["id"], i + 1, e(t["title"]))
        for i, t in enumerate(g["topics"]))
    topics = "".join(topic_html(g, t, i) for i, t in enumerate(g["topics"]))
    if g["contact"]:
        cl, cm = g["contact"]
        helpline = '<p class="guide-help">¿Te quedó una duda? %s: <a href="mailto:%s">%s</a></p>' % (e(cl), cm, cm)
    else:
        helpline = '<p class="guide-help">Ante cualquier duda o un posible reclamo, avisá de inmediato a Grupo GEA.</p>'
    if g.get("sim"):
        sim = '<div class="sim" data-sim="%s"></div>' % g["sim"]
        pre = '<details class="static-steps"><summary>Prefiero verlo en capturas del manual</summary>'
        post = "</details>"
    else:
        sim = pre = post = ""
    return ('<section class="guide" id="%s" data-guide="%s">\n%s%s<nav class="tabs" aria-label="Temas de %s">%s</nav>\n'
            '<div class="panel">%s</div>%s\n%s\n</section>') % (g["id"], g["id"], sim, pre, e(g["title"]), tabs, topics, post, helpline)


def next_card(i):
    nxt = PAGES[(i + 1) % len(PAGES)]
    return '<a class="nextg" href="../%s/"><small>Después, mirá</small><strong>%s</strong><span aria-hidden="true">→</span></a>' % (nxt["slug"], e(nxt["title"]))


ALT_CARD = '<a class="nextg alt" href="../"><small>¿Buscabas otra cosa?</small><strong>Volver al inicio</strong><span aria-hidden="true">⌂</span></a>'


def guide_page(i, p):
    g = p["g"]
    learn = "".join('<li><a href="#%s-%s" data-topic="%s"><span>%d</span>%s</a></li>' % (g["id"], t["id"], t["id"], k + 1, e(t["title"])) for k, t in enumerate(g["topics"]))
    before = ""
    if g["id"] != "seguro":
        before = ('<aside class="before"><span class="before-ico" aria-hidden="true">%s</span><div><strong>Antes de empezar</strong>'
                  '<p>Necesitás tu usuario y contraseña de la intranet. ¿Todavía no entraste? <a href="../#intranet">Mirá cómo entrar</a>.</p></div></aside>') % ICONS["key"]
    if g.get("sim"):
        how = ''
    else:
        how = '<p class="howto"><b>Cómo usar esta guía:</b> pasá los pasos con las flechas o con el botón <b>Siguiente</b>. Podés tocar las imágenes para verlas más grandes.</p>'
    body = ('<section class="page-hero">\n'
            '<nav class="crumbs" aria-label="Dónde estás"><a href="../">Inicio</a><span aria-hidden="true">›</span><span aria-current="page">%s</span></nav>\n'
            '<div class="ph-in"><span class="ph-ico" aria-hidden="true">%s</span>\n<div><h1>%s</h1><p class="ph-lead">%s</p></div></div>\n'
            '</section>\n'
            '<div class="page-wrap">\n%s%s\n%s\n<nav class="nextg-wrap" aria-label="Seguir con otra guía">%s%s</nav>\n</div>') % (
        e(g["title"]), ICONS[g["icon"]], e(g["title"]), e(g["lead"]), before, how, guide_section(g), next_card(i), ALT_CARD)
    first = 1 if g["id"] == "crm" else 0
    write(p["slug"], page_shell("../", g["title"], g["lead"], body, p["slug"],
                                ["sim.js", "sim2.js"] if g.get("sim") else [], first))


def prov_page(i, p):
    prov = (providers_html().replace('<section class="provs reveal" id="proveedores">', '<section class="provs" id="proveedores">')
            .replace('<h2 class="sec-title">', '<h1 class="sec-title">').replace("</small></h2>", "</small></h1>"))
    body = ('<section class="page-hero slim">\n<nav class="crumbs" aria-label="Dónde estás"><a href="../">Inicio</a><span aria-hidden="true">›</span><span aria-current="page">Proveedores</span></nav>\n</section>\n'
            '<div class="page-wrap">%s\n<nav class="nextg-wrap" aria-label="Seguir">%s%s</nav></div>') % (prov, next_card(i), ALT_CARD)
    write(p["slug"], page_shell("../", "Proveedores GEA 2026-27", "Los proveedores con los que trabajás desde Grupo GEA: mayoristas, aéreas, cruceros, autos y más.", body, "proveedores", ["prov.js"]))


def home_page():
    rot = "".join("<span>%s</span>" % e(r) for r in ROTATING)
    cards = "".join(
        '<a class="card" href="%s/"><span class="card-num">%s</span><span class="card-ico" aria-hidden="true">%s</span><strong>%s</strong><span class="card-s">%s</span><span class="card-arrow" aria-hidden="true">→</span></a>'
        % (SLUG[g["id"]], g["num"], ICONS[g["icon"]], e(g["title"]), e(g["short"])) for g in GUIDES)
    cards += ('<a class="card" href="proveedores/"><span class="card-num">%02d</span><span class="card-ico" aria-hidden="true">%s</span><strong>Proveedores</strong>'
              '<span class="card-s">Los proveedores de Grupo GEA, con su logo</span><span class="card-arrow" aria-hidden="true">→</span></a>') % (len(GUIDES) + 1, ICONS["store"])

    def chip(lbl, gid, tid):
        href = "#intranet" if gid == "intranet" else "%s/#%s-%s" % (SLUG[gid], gid, tid)
        return '<a class="chip" href="%s">%s</a>' % (href, e(lbl))
    chips = "".join(chip(*s) for s in SHORTCUTS)
    body = HOME_BODY.format(rot=rot, chips=chips, cards=cards, intranet=intranet_html(), mkt=CONTACT_MKT, crm=CONTACT_CRM, execs=execs_html())
    write("", page_shell("", "Guía rápida para agencias", "Aprendé en un minuto a usar las herramientas de Grupo GEA: banners, tu web, contenidos y el CRM GEA Connect. Paso a paso, sin leer manuales.", body, "home", []))


def execs_html():
    if not EXECUTIVES:
        return ""
    def ini(n):
        return "".join(w[0] for w in n.split()[:2]).upper()
    cards = ""
    for x in EXECUTIVES:
        ph = x["tel"]
        pic = ('<img src="assets/img/%s" alt="" width="160" height="160" loading="lazy">' % x["foto"]) if x.get("foto") else '<span class="ex-ini" aria-hidden="true">%s</span>' % ini(x["n"])
        nm = e(x["n"])
        wa = ('<a class="ex-btn ex-wa" href="https://wa.me/%s" target="_blank" rel="noopener">%s<span>Escribir por WhatsApp<small>+%s</small></span></a>' % (ph, WA_SVG, ph)) if ph else ""
        cards += ('<article class="ex-card"><div class="ex-pic">%s</div><h3>%s</h3>%s'
                  '<a class="ex-btn ex-ml" href="mailto:%s">%s<span>Enviar un mail<small>%s</small></span></a></article>') % (
                  pic, nm, wa, x["mail"], MAIL_SVG, x["mail"])
    return ('<section class="execs reveal" id="ejecutivos"><h2 class="sec-title">Equipo Comercial</h2>'
            '<p class="sec-sub">Escribile directo por WhatsApp o por mail.</p><div class="ex-grid">%s</div></section>' % cards)


WA_SVG = '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.4 8.4 0 01-12.4 7.4L3 20.5l1.7-5.4A8.4 8.4 0 1121 11.5z"/><path d="M9 9c.5 2.5 2.5 4.5 5.5 5.5l1.5-1.5-2-1-1 .8c-1-.5-1.8-1.3-2.3-2.3l.8-1-1-2z"/></svg>'
MAIL_SVG = '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3.5 7l8.5 6 8.5-6"/></svg>'


HOME_BODY = """<section class="hero" id="inicio">
<svg class="hero-arcs" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g fill="none" stroke="#fff" stroke-linecap="round"><path class="arc a1" d="M-100 560C200 600 380 420 560 300S940 120 1320 190" stroke-width="2" opacity=".35"/><path class="arc a2" d="M-100 640C240 690 470 520 690 410S1010 260 1320 330" stroke-width="1.5" opacity=".22"/><path class="arc a3" d="M300 -40C380 120 560 170 760 130S1080 20 1260 80" stroke-width="1.5" opacity=".25"/></g></svg>
<span class="dot d1"></span><span class="dot d2"></span><span class="dot d3"></span><span class="dot d4"></span><span class="dot d5"></span>
<div class="hero-in">
<p class="eyebrow light">Grupo GEA · Guía para agencias</p>
<h1><span class="h-line">Todo GEA,</span> <span class="h-line">en un minuto.</span></h1>
<p class="hero-sub">Ya sabés qué querés hacer: <span class="rot" aria-live="off">{rot}</span></p>
<p class="hero-sub2">Escribilo acá o elegí una opción más abajo. Te mostramos cómo, paso a paso.</p>
<form class="search" role="search" onsubmit="return false">
<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>
<input id="q" type="search" placeholder="¿Qué querés hacer? Ej: logo, banner, itinerario" autocomplete="off" aria-label="Buscar en la guía">
<ul class="results" id="results" hidden></ul>
</form>
<div class="chips" aria-label="Atajos">{chips}</div>
</div>
<a class="scroll-hint" href="#guias" aria-label="Bajar"><span></span></a>
</section>
<section class="cards-wrap reveal" id="guias">
<h2 class="sec-title">¿Qué querés hacer hoy?</h2>
<p class="sec-sub">Tocá la opción que buscás. Cada una tiene su propia página.</p>
<div class="cards">{cards}</div>
</section>
{intranet}
{execs}
<section class="help reveal" id="ayuda">
<h2>¿Seguís con dudas?</h2>
<p>Escribinos y te damos una mano.</p>
<div class="help-cards">
<a class="help-card" href="mailto:{mkt}"><small>Banners, tu web y contenidos</small><strong>{mkt}</strong></a>
<a class="help-card" href="mailto:{crm}"><small>CRM GEA Connect</small><strong>{crm}</strong></a>
</div>
</section>"""


def search_index():
    items = []
    for g in GUIDES:
        for t in g["topics"]:
            for s in t["steps"]:
                items.append(dict(title=s["t"], where="%s › %s" % (g["title"], t["title"]), url="%s/#%s-%s" % (SLUG[g["id"]], g["id"], t["id"]),
                                  hay=" ".join([g["title"], t["title"], s["t"]] + s["b"])))
    data = _json.load(open(os.path.join(os.path.dirname(__file__), "providers.json"), encoding="utf-8"))
    for _, cat, row in data:
        for it in row:
            n = it[1]; que = it[4] if len(it) > 4 else ""
            items.append(dict(title=n, where="Proveedores › " + cat, url="proveedores/", hay="proveedor %s %s %s" % (cat, n, que)))
    execs = [dict(n=x["n"], tel=x.get("tel", ""), mail=x["mail"]) for x in EXECUTIVES]
    open(os.path.join(ROOT, "search-index.js"), "w", encoding="utf-8").write("window.__INDEX=" + _json.dumps(items, ensure_ascii=False) + ";window.__EXECS=" + _json.dumps(execs, ensure_ascii=False) + ";")


home_page()
for i, p in enumerate(PAGES):
    (prov_page if p["g"] is None else guide_page)(i, p)
search_index()
print("OK", len(PAGES) + 1, "paginas, v=", V)
