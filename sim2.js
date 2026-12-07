/* Simuladores: Mi web, Contenidos y GEA Connect (usan el motor de sim.js) */
(function () {
  'use strict';
  var X = window.__SIM; if (!X) return;
  var esc = X.esc, inp = X.inp, M = X.M, C = X.C, T = X.T, F = X.F, W = X.W;
  var COL = ['#1650C0', '#F5A623', '#16A34A', '#DC2626'];
  var DOT = '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/></svg>';

  function tg(on, label, b) { return '<div class="fmt" data-b="' + b + '"><span class="tg' + (on ? ' on' : '') + '"><i></i></span>' + label + '</div>'; }
  function sw(sel, p) { return '<div class="icrow">' + COL.map(function (c, i) { return '<i class="sw' + (sel === i ? ' on' : '') + '" data-b="' + p + i + '" style="background:' + c + '"></i>'; }).join('') + '</div>'; }
  function oc(list, sel, p) { return '<div class="ocs">' + list.map(function (l, i) { return '<span class="oc' + (sel === i ? ' on' : '') + '" data-b="' + p + i + '">' + l + '</span>'; }).join('') + '</div>'; }
  function mkNav(S, items) {
    return '<div class="sim-nav">' + items.map(function (it) {
      var subs = it.subs || [], act = S.screen === it.id || subs.some(function (s) { return s.on.indexOf(S.screen) > -1; });
      var open = S.open === it.id;
      var h = '<div class="n-it' + (act && !subs.length ? ' on' : '') + (open ? ' open' : '') + '" data-n="' + it.id + '"><span class="n-ico">' + DOT + '</span><span class="n-l">' + it.label + '</span>' + (subs.length ? '<span class="n-ar">' + (open ? '⌄' : '›') + '</span>' : '') + '</div>';
      if (open && subs.length) h += '<div class="n-sub">' + subs.map(function (s) { return '<div class="n-s' + (s.on.indexOf(S.screen) > -1 ? ' on' : '') + '" data-n="' + s.id + '">' + s.label + '</div>'; }).join('') + '</div>';
      return h;
    }).join('') + '</div>';
  }
  function live(fn) { return function (S, main) { var h = main.querySelector('.pv-host'); if (h) h.innerHTML = fn(S); }; }

  /* ---- Menú real de la intranet (cuenta de agencia con web activa) ---- */
  var RMENU = [['dash', 'Inicio', 'home'], ['x1', 'Acuerdos', 'hand', 1], ['x2', 'Administración Grupo GEA', 'doc', 1], ['x3', 'Administración Travel GEA', 'doc', 1], ['x4', 'Capacitación', 'cap', 1], ['x5', 'Marketing', 'bulb'], ['x6', 'Novedades', 'mega', 1], ['x7', 'Agencia', 'store', 1]];
  var RSUB = [['custom', 'Personalizar', 1], ['s1', 'Secciones'], ['s2', 'Categorías'], ['s3', 'Editor de banners', 1], ['s4', 'Listado de banners'], ['s5', 'Menú'], ['s6', 'Fee de aéreos'], ['s7', 'Configuración de métricas']];
  function rnav(S) {
    var N = X.NAVICO, h = '<div class="sim-nav">', open = S.open === 'sitio';
    function it(id, label, ico, sub, on, nw) { return '<div class="n-it' + (on ? ' on' : '') + '" data-n="' + id + '"><span class="n-ico">' + N[ico] + '</span><span class="n-l">' + label + '</span>' + (nw ? '<i class="n-new">NUEVO</i>' : (sub ? '<span class="n-ar">›</span>' : '')) + '</div>'; }
    RMENU.forEach(function (m) { h += it(m[0], m[1], m[2], m[3], S.screen === m[0] && m[0] === 'dash'); });
    h += '<div class="n-it' + (open ? ' open' : '') + '" data-n="sitio"><span class="n-ico">' + N.web + '</span><span class="n-l">Sitio Web</span><span class="n-ar">' + (open ? '⌄' : '›') + '</span></div>';
    if (open) h += '<div class="n-sub">' + RSUB.map(function (s) { return '<div class="n-s' + (S.screen === s[0] ? ' on' : '') + '" data-n="' + s[0] + '"><span>' + s[1] + '</span>' + (s[2] ? '<i class="n-new">NUEVO</i>' : '') + '</div>'; }).join('') + '</div>';
    h += it('cont', 'Contenido', 'web', 0, S.screen === 'list' || S.screen === 'edit', 1) + it('x8', 'Consultas', 'chat', 0, false) + it('x9', 'Paquetes', 'store', 1, false);
    return h + '</div>';
  }
  var ACC = ['#F1C050', '#1650C0', '#16A34A', '#DC2626'];
  function acs(sel, p) { return '<div class="icrow">' + ACC.map(function (c, i) { return '<i class="sw' + (sel === i ? ' on' : '') + '" data-b="' + p + i + '" style="background:' + c + '"></i>'; }).join('') + '<span class="hex">' + ACC[sel] + '</span></div>'; }
  function seg(a, b, on, p) { return '<div class="seg"><span class="' + (!on ? 'on' : '') + '" data-b="' + p + '0">' + a + '</span><span class="' + (on ? 'on' : '') + '" data-b="' + p + '1">' + b + '</span></div>'; }
  function dash(txt, a, b) { return '<div class="ttl"><h2>Inicio</h2></div><p class="hint">' + txt + '</p><div class="cards2"><div class="newsc"><div class="nimg b"></div><b>' + a + '</b><small>Novedades</small></div><div class="newsc"><div class="nimg c"></div><b>' + b + '</b><small>Novedades</small></div></div>'; }

  /* =============== PERSONALIZAR (Sitio Web › Personalizar) =============== */
  var PCOL = ['#1F4FBF', '#7B2D5B', '#E0A030', '#16825D'], FIND = ['Paquetes', 'Vuelos', 'Hoteles (BM)', 'Hoteles (URL)', 'Traslados', 'Actividades', 'Autos'];
  function winit() {
    return { screen: 'dash', open: '', toast: '', ac: '', published: false,
      z: { tpl: 0, logo: false, hero: false, col: 0, dark: 0, desc: true, title: '', sub: '', pos: 1, ord: FIND.slice(), ctP: false, ctM: false, ctW: false, phone: '', mail: '', wa: '', ig: '', fb: '', yt: '', li: '', tk: '', x: '', fd: 0, about: '', lk: '', flogo: '', mob: false } };
  }
  function wprev(S) {
    var z = S.z, c = PCOL[z.col], al = ['flex-start', 'center', 'flex-end'][z.pos], ov = [.15, .35, .55][z.dark], inst = z.tpl === 1;
    var ct = (!inst && (z.ctP || z.ctM || z.ctW)) ? '<div class="pz-ct">' + (z.ctP ? '☎ ' + esc(z.phone || '011 4555-1234') + '  ' : '') + (z.ctM ? '✉ ' + esc(z.mail || 'hola@prativiajes.com') + '  ' : '') + (z.ctW ? '◔ WhatsApp' : '') + '</div>' : '';
    var soc = ['ig', 'fb', 'yt', 'li', 'tk', 'x'].filter(function (k) { return z[k]; }).length ? '<span class="pz-soc"><i></i><i></i><i></i></span>' : '';
    var hero = inst ? '' : '<div class="pz-hero' + (z.hero ? ' img' : '') + '" style="' + (z.hero ? '' : 'background:' + c) + '"><i class="pz-ov" style="background:rgba(10,20,45,' + ov + ')"></i><div class="pz-tx" style="align-items:' + al + ';text-align:' + ['left', 'center', 'right'][z.pos] + '"><h4>' + (esc(z.title) || 'Escribe el título aquí') + '</h4>' + (z.desc ? '<p>' + (esc(z.sub) || 'Escribe la descripción aquí') + '</p>' : '') + '</div>' +
      '<div class="pz-tabs">' + z.ord.slice(0, 4).map(function (t, i) { return '<span class="' + (i === 0 ? 'on' : '') + '">' + t + '</span>'; }).join('') + '</div></div>';
    var ft = '<div class="pz-ft ' + (z.fd === 1 ? 'inst' : '') + '"><b>Sobre nosotros</b><p>' + (esc(z.about) || 'Texto institucional de tu agencia.') + '</p>' + (z.lk ? '<small>' + esc(z.lk) + '</small>' : '') + (z.flogo ? '<span class="pz-fl">logo</span>' : '') + '</div>';
    return '<div class="pzv' + (z.mob ? ' mob' : '') + '">' + ct + '<div class="pz-top" style="background:' + c + '">' + (z.logo ? '<span class="pz-logo"><b>PV</b> Prati Viajes</span>' : '<span class="pz-logo ph">Tu logo</span>') + soc + '<span class="pz-res">⌕ Reservá Online</span></div>' + hero + ft + '</div>';
  }
  function pacc(S, id, label, body) {
    var on = S.ac === id;
    return '<div class="acc' + (on ? ' on' : '') + '"><div class="acc-h" data-b="ac-' + id + '"><span>' + label + '</span><i>' + (on ? '−' : '+') + '</i></div>' + (on ? '<div class="acc-b">' + body + '</div>' : '') + '</div>';
  }
  var WEB = {
    hn: 760, hd: 560,
    initial: winit,
    nav: rnav,
    live: live(wprev),
    screens: {
      dash: function () { return dash('Abrí <b>Sitio Web › Personalizar</b> en el menú para armar el header y el footer de tu web.', 'Activá tu web en 24 hs', 'Gestioná los Fees Aéreos de tu web'); },
      custom: function (S) {
        var z = S.z, A = function (id, l, b) { return pacc(S, id, l, b); };
        var order = z.ord.map(function (n, i) { return '<div class="ordr"><span>⋮⋮ ' + n + '</span><b data-b="up' + i + '">↑</b><b>↓</b></div>'; }).join('');
        var h = '<div class="pz-h"><h2>Personalizar</h2><p class="sub">Configurá la información visible y previsualizá la web de la agencia en el panel principal.</p></div><div class="pz"><aside class="pz-side"><h3>Personalizador del header</h3><p class="ht">Revisá la identidad, los buscadores, los datos de contacto y la imagen principal.</p>' +
          A('id', 'Identidad visual', '<div class="lbl">Template del header</div>' + oc(['Portada', 'Institucional', 'Compacto', 'Carrusel', 'Video'], z.tpl, 'tpl') +
            '<div class="up" data-b="logo"><b>' + (z.logo ? '✓ logo-prati.png' : 'Logo de la agencia') + '</b><small>Se adapta automáticamente al espacio disponible sin deformarse.</small></div>' +
            '<div class="up" data-b="hero"><b>' + (z.hero ? '✓ portada.jpg' : 'Imagen de fondo') + '</b><small>Recomendado: 1600 × 900 px o proporción panorámica.</small></div>' +
            '<div class="lbl">Color principal</div><div class="icrow">' + PCOL.map(function (c, i) { return '<i class="sw' + (z.col === i ? ' on' : '') + '" data-b="sw' + i + '" style="background:' + c + '"></i>'; }).join('') + '</div>' +
            '<div class="lbl">Oscurecer imagen</div><div class="dark" data-b="dark"><i style="left:' + (z.dark * 46) + '%"></i></div>') +
          A('tx', 'Texto sobre la imagen', tg(z.desc, 'Mostrar descripción', 'sd') + inp(S, 'z.title', 'z.title', 'Título', 'full') + inp(S, 'z.sub', 'z.sub', 'Descripción', 'full') + '<div class="lbl">Alineación del texto</div>' + oc(['Izquierda', 'Centro', 'Derecha'], z.pos, 'pos')) +
          A('bu', 'Buscadores', '<p class="ht">Arrastrá los buscadores o usá las flechas para modificar el orden en que aparecen.</p>' + order) +
          A('co', 'Datos de contacto', tg(z.ctP, 'Mostrar teléfono', 'ctp') + inp(S, 'z.phone', 'z.phone', 'Teléfono', 'full') + tg(z.ctM, 'Mostrar correo', 'ctm') + inp(S, 'z.mail', 'z.mail', 'Correo electrónico', 'full') + tg(z.ctW, 'Mostrar WhatsApp', 'ctw') + inp(S, 'z.wa', 'z.wa', 'Número de WhatsApp', 'full')) +
          A('so', 'Redes sociales', inp(S, 'z.ig', 'z.ig', 'Instagram · URL o usuario', 'full') + inp(S, 'z.fb', 'z.fb', 'Facebook · URL o usuario', 'full') + '<p class="ht">También: YouTube, LinkedIn, TikTok y X.</p>') +
          '<h3 class="pz-f">Personalizador del footer</h3><p class="ht">El footer toma como referencia el color principal, los datos de contacto y las redes sociales del header.</p>' +
          A('fi', 'Identidad visual', '<div class="lbl">Template del footer</div>' + oc(['Estándar', 'Institucional'], z.fd, 'fd')) +
          A('ab', 'Sobre nosotros', '<p class="ht">Texto institucional previsto para la ventana emergente. Máximo 1000 caracteres.</p>' + inp(S, 'z.about', 'z.about', 'Sobre nosotros', 'full')) +
          A('en', 'Enlaces', inp(S, 'z.lk', 'z.lk', 'Otros enlaces · URL', 'full')) +
          A('lg', 'Logos del footer', '<p class="ht">Los logos se adaptarán automáticamente sin deformarse y se mostrarán después del logo de GEA.</p>' + inp(S, 'z.flogo', 'z.flogo', 'URL del logo', 'full')) +
          '</aside><div class="pz-main"><div class="pz-bar">' + seg('Escritorio', 'Móvil', z.mob, 'vw') + '</div><div class="pv-host">' + wprev(S) + '</div><div class="pz-act"><span class="btn out">Previsualizar</span><span class="btn" data-b="publish">' + (S.published ? '✓ Publicado' : 'Publicar') + '</span></div></div></div>';
        return h;
      }
    },
    chapters: [
      { id: 'ingreso', title: 'Entrar', steps: [
        { say: 'En el menú abrí <b>Sitio Web</b> y tocá <b>Personalizar</b>.', acts: [M('[data-n=sitio]'), C, F(function (S) { S.open = 'sitio'; }), M('[data-n=custom]'), C, F(function (S) { S.screen = 'custom'; S.ac = 'id'; })] }
      ] },
      { id: 'identidad', title: 'Identidad', steps: [
        { say: 'En <b>Identidad visual</b> elegí el <b>template</b> del header.', acts: [M('[data-b=tpl0]'), C, F(function (S) { S.z.tpl = 0; })] },
        { say: 'Cargá el <b>logo</b> y la <b>imagen de fondo</b>.', acts: [M('[data-b=logo]'), C, F(function (S) { S.z.logo = true; }), M('[data-b=hero]'), C, F(function (S) { S.z.hero = true; })] },
        { say: 'Elegí el <b>color principal</b> y oscurecé la imagen.', acts: [M('[data-b=sw1]'), C, F(function (S) { S.z.col = 1; }), M('[data-b=dark]'), C, F(function (S) { S.z.dark = 1; })] }
      ] },
      { id: 'textos', title: 'Textos', steps: [
        { say: 'Abrí <b>Texto sobre la imagen</b> y escribí el título y la descripción.', acts: [M('[data-b=ac-tx]'), C, F(function (S) { S.ac = 'tx'; }), M('[data-t="z.title"]'), C, T('z.title', 'Viajes y Paquetes Turísticos'), M('[data-t="z.sub"]'), C, T('z.sub', 'Vacaciones a tu medida, con financiación')] },
        { say: 'Elegí la <b>alineación</b> del texto.', acts: [M('[data-b=pos0]'), C, F(function (S) { S.z.pos = 0; })] },
        { say: 'En <b>Buscadores</b> cambiá el orden con las flechas: Vuelos primero.', acts: [M('[data-b=ac-bu]'), C, F(function (S) { S.ac = 'bu'; }), M('[data-b=up1]'), C, F(function (S) { S.z.ord = ['Vuelos', 'Paquetes'].concat(S.z.ord.slice(2)); })] }
      ] },
      { id: 'contacto', title: 'Contacto', steps: [
        { say: 'En <b>Datos de contacto</b> activá teléfono y correo y completalos.', acts: [M('[data-b=ac-co]'), C, F(function (S) { S.ac = 'co'; }), M('[data-b=ctp]'), C, F(function (S) { S.z.ctP = true; }), M('[data-t="z.phone"]'), C, T('z.phone', '011 4555-1234'), M('[data-b=ctm]'), C, F(function (S) { S.z.ctM = true; }), M('[data-t="z.mail"]'), C, T('z.mail', 'hola@prativiajes.com')] },
        { say: 'En <b>Redes sociales</b> pegá tu URL o usuario.', acts: [M('[data-b=ac-so]'), C, F(function (S) { S.ac = 'so'; }), M('[data-t="z.ig"]'), C, T('z.ig', '@prativiajes')] }
      ] },
      { id: 'footer', title: 'Footer y publicar', steps: [
        { say: 'Elegí el <b>template del footer</b>.', acts: [M('[data-b=ac-fi]'), C, F(function (S) { S.ac = 'fi'; }), M('[data-b=fd1]'), C, F(function (S) { S.z.fd = 1; })] },
        { say: 'Escribí <b>Sobre nosotros</b>: es el texto de la ventana emergente.', acts: [M('[data-b=ac-ab]'), C, F(function (S) { S.ac = 'ab'; }), M('[data-t="z.about"]'), C, T('z.about', 'Agencia familiar desde 2009')] },
        { say: 'Revisá la vista previa y tocá <b>Publicar</b>.', acts: [F(function (S) { S.ac = ''; }), M('[data-b=publish]'), C, F(function (S) { S.published = true; S.toast = '¡Cambios publicados!'; })] }
      ] }
    ]
  };

  /* =============== CONTENIDO =============== */
  var TYPES = [['Cifras de impacto', 'Texto, botón y 4 contadores animados'], ['Historia con acciones', 'Texto y 4 tarjetas con ícono'], ['Zig-zag imagen y texto', '2 filas alternadas de imagen y texto'], ['Banner de impacto', 'Foto de fondo, título y 4 tarjetas'], ['Equipo', 'De 2 a 6 integrantes con foto y cargo'], ['Testimonios', 'Carrusel de 2 a 5 opiniones'], ['Grilla de servicios', '4 fotos grandes con etiqueta de color'], ['Preguntas frecuentes', 'Acordeón de 2 a 8 preguntas'], ['Galería', '4 fotos escalonadas sobre fondo de dos tonos'], ['Valores con íconos', 'De 2 a 6 valores con ícono y texto'], ['Llamado destacado', 'Título, imagen, texto y botón'], ['Portada editorial', 'Palabra gigante calada sobre foto y texto'], ['Destino destacado', 'Foto completa, precio «desde» y qué incluye'], ['Mapa de destinos', 'Mapa con 2 a 8 pines y tarjetas']];
  function kfresh() { return { name: '', desc: '', acc: 0, anim: true, vis: true, type: -1, pre: false, mob: false, ex: false }; }
  function cinit() { return { screen: 'dash', open: '', toast: '', items: [], k: kfresh() }; }
  function cprev(S) {
    var k = S.k, a = ACC[k.acc], t = k.type, ex = k.ex;
    if (t < 0) return '<div class="cp empty">Elegí una plantilla para ver cómo queda.</div>';
    var body;
    if (!ex) body = '<div class="cp-ph"><h5>Escribe el título aquí</h5><i></i><i></i><i></i></div><small>Tocá “Usar contenido de ejemplo” para rellenar.</small>';
    else if (t === 0) body = '<div class="cp-stats">' + [['15+', 'años'], ['4.200', 'viajeros'], ['38', 'destinos']].map(function (x) { return '<div><b style="color:' + a + '">' + x[0] + '</b><span>' + x[1] + '</span></div>'; }).join('') + '</div>';
    else if (t === 7) body = '<div class="cp-faq">' + ['¿Cómo reservo?', '¿Qué formas de pago hay?', '¿Puedo cambiar mi viaje?'].map(function (q, i) { return '<div class="' + (i === 0 ? 'open' : '') + '"><b>' + q + '</b>' + (i === 0 ? '<p>Escribinos y armamos tu propuesta en el día.</p>' : '') + '</div>'; }).join('') + '</div>';
    else if (t === 5) body = '<div class="cp-q"><p>“Nos armaron el viaje soñado, sin una sola preocupación.”</p><b style="color:' + a + '">Laura y Martín</b><span class="dots"><i class="on"></i><i></i><i></i></span></div>';
    else if (t === 4) body = '<div class="cp-team">' + [['Sofía', 'Directora'], ['Mateo', 'Asesor'], ['Lucía', 'Ventas']].map(function (x) { return '<div><i style="background:' + a + '"></i><b>' + x[0] + '</b><span>' + x[1] + '</span></div>'; }).join('') + '</div>';
    else if (t === 12) body = '<div class="cp-dest"><div class="cp-img"></div><div><b>Bariloche</b><span>7 noches · USD 1.290</span><em style="background:' + a + '">Ver viaje</em></div></div>';
    else body = '<div class="cp-gen"><div class="cp-img"></div><div><b>' + TYPES[t][0] + '</b><span>Contenido de ejemplo</span><em style="background:' + a + '">Ver más</em></div></div>';
    return '<div class="cp' + (k.mob ? ' mob' : '') + (k.anim ? ' anim' : '') + '">' + body + '</div>';
  }
  var CON = {
    hn: 760, hd: 560,
    initial: cinit,
    nav: rnav,
    live: live(cprev),
    screens: {
      dash: function () { return dash('Abrí <b>Contenido</b> en el menú para crear secciones para tu web.', 'Nuevo editor de contenidos', 'Previsualizá en móvil'); },
      list: function (S) {
        var rows = S.items.length ? S.items.map(function (it, i) { return '<tr class="' + (S.toast ? 'new' : '') + '"><td>' + (101 + i) + '</td><td><b>' + esc(it.name) + '</b></td><td>' + it.tpl + '</td><td>' + (it.vis ? 'SI' : 'NO') + '</td></tr>'; }).join('') : '';
        return '<div class="ttl"><h2>Contenido</h2><span class="btn" data-b="newc">+ Crear contenido</span></div><div class="pills"><span class="pl on">Contenido</span><span class="pl">Origen</span></div>' +
          '<div class="bar"><span class="f w3"><span>Nombre</span><input readonly tabindex="-1" placeholder="Nombre"></span><span class="f w3"><span>Template</span><input readonly tabindex="-1" placeholder="Template - Todos"></span><span class="f w2"><span>Activo</span><input readonly tabindex="-1" placeholder="Activo - Todos"></span></div>' +
          '<div class="tbw"><table class="tb"><thead><tr><th>ID</th><th>Nombre</th><th>Template</th><th>Activo</th></tr></thead><tbody>' + (rows || '<tr><td colspan="4" class="emp">No se encontraron contenidos con esos filtros.</td></tr>') + '</tbody></table></div>';
      },
      edit: function (S) {
        var k = S.k, cards = TYPES.map(function (t, i) { return '<div class="tcard' + (k.type === i ? ' on' : '') + '" data-b="ty' + i + '"><div class="twire"><i></i><i></i></div><b>' + t[0] + '</b><small>' + t[1] + '</small></div>'; }).join('');
        return '<div class="crumb">‹ Contenido</div><div class="ttl"><h2>Nuevo contenido</h2></div>' +
          '<section class="card"><div class="cfg">' + inp(S, 'k.name', 'k.name', 'Nombre del contenido *', 'full') + '<div><span class="lb">Color de acento</span>' + acs(k.acc, 'ac') + '</div>' + tg(k.anim, k.anim ? 'Animaciones: Activadas' : 'Animaciones: Desactivadas', 'anim') + tg(k.vis, k.vis ? 'Activo: Sí' : 'Activo: No', 'vis') + '</div>' + inp(S, 'k.desc', 'k.desc', 'Descripción', 'full') + '</section>' +
          '<h3 class="cth">Previsualización y edición de contenido</h3><div class="tgrid">' + cards + '</div>' +
          '<div class="ctool">' + seg('Editar', 'Vista previa', k.pre, 'md') + seg('Escritorio', 'Móvil', k.mob, 'vw') + '<span class="btn out">Previsualizar</span><span class="btn lk" data-b="exm">Usar contenido de ejemplo</span></div>' +
          '<p class="ht">Hacé clic sobre cualquier texto para editarlo. Usá los chips ✎ para botones, links, contadores e íconos, y arrastrá imágenes sobre las zonas punteadas.</p><div class="pv-host">' + cprev(S) + '</div>' +
          '<div class="foot"><span class="btn" data-b="create">Crear</span><span class="btn out">Cancelar</span></div>';
      }
    },
    chapters: [
      { id: 'editor', title: 'El editor', steps: [
        { say: 'En el menú tocá <b>Contenido</b> y después <b>+ Crear contenido</b>.', acts: [M('[data-n=cont]'), C, F(function (S) { S.screen = 'list'; }), M('[data-b=newc]'), C, F(function (S) { S.screen = 'edit'; })] },
        { say: 'Poné un <b>nombre</b> y una descripción: son de uso interno.', acts: [M('[data-t="k.name"]'), C, T('k.name', 'Nuestra experiencia'), M('[data-t="k.desc"]'), C, T('k.desc', 'Números de la agencia')] },
        { say: 'Elegí el <b>color de acento</b>. Animaciones y Activo ya vienen prendidos.', acts: [M('[data-b=ac1]'), C, F(function (S) { S.k.acc = 1; })] },
        { say: 'Elegí la <b>plantilla</b> que más te guste.', acts: [M('[data-b=ty0]'), C, F(function (S) { S.k.type = 0; })] },
        { say: 'Con <b>Usar contenido de ejemplo</b> se rellena solo.', acts: [M('[data-b=exm]'), C, F(function (S) { S.k.ex = true; })] },
        { say: 'Cambiá a <b>Vista previa</b> y mirá cómo queda en <b>Móvil</b>.', acts: [M('[data-b=md1]'), C, F(function (S) { S.k.pre = true; }), M('[data-b=vw1]'), C, F(function (S) { S.k.mob = true; })] },
        { say: 'Tocá <b>Crear</b>: el contenido queda en tu listado.', acts: [M('[data-b=create]'), C, F(function (S) { S.items.push({ name: S.k.name, tpl: TYPES[S.k.type][0], vis: S.k.vis }); S.screen = 'list'; S.toast = 'Contenido creado'; })] }
      ] },
      { id: 'tipos', title: 'Las 14 plantillas', steps: [
        { say: '<b>Preguntas frecuentes</b>: un acordeón de 2 a 8 preguntas.', acts: [F(function (S) { S.toast = ''; S.screen = 'edit'; S.k = kfresh(); S.k.ex = true; }), M('[data-b=ty7]'), C, F(function (S) { S.k.type = 7; })] },
        { say: '<b>Testimonios</b>: un carrusel de 2 a 5 opiniones.', acts: [M('[data-b=ty5]'), C, F(function (S) { S.k.type = 5; })] },
        { say: '<b>Equipo</b>: de 2 a 6 integrantes con foto y cargo.', acts: [M('[data-b=ty4]'), C, F(function (S) { S.k.type = 4; })] },
        { say: '<b>Destino destacado</b>: foto, precio “desde” y qué incluye.', acts: [M('[data-b=ty12]'), C, F(function (S) { S.k.type = 12; })] }
      ] }
    ]
  };

  /* =============== GEA CONNECT (gea.grupogea.la) · pantallas copiadas del sistema real, datos ficticios =============== */
  var CP = function (d) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + d + '</svg>'; };
  var CIC = {
    opps: CP('<path d="M4 8h16l-1 12H5zM8 8V6a4 4 0 018 0v2"/>'),
    tasks: CP('<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 12l3 3 5-6"/>'),
    conv: CP('<path d="M4 4h16v12H9l-5 4z"/>'),
    clients: CP('<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3-7 8-7s8 3 8 7"/>'),
    itins: CP('<path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14"/>'),
    groups: CP('<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20c0-3 2.500-5 6-5s6 2 6 5M15 15c3 0 6 1.500 6 4"/>'),
    camps: CP('<path d="M4 20l1.500-4A8 8 0 1112 20z"/><path d="M9 9c0 3 3 6 6 6l1-2-2-1-1 1c-1-.5-2-1.500-2.500-2.500l1-1-1-2z"/>'),
    cfg: X.NAVICO.gear
  };
  var CNAV = [['opps', 'Oportunidades'], ['tasks', 'Mis tareas'], ['conv', 'Conversaciones'], ['clients', 'Clientes'], ['itins', 'Itinerarios'], ['groups', 'Grupos'], ['camps', 'Campañas'], ['cfg', 'Configuración']];
  var CGRP = { opps: ['opps', 'newopp', 'opp'], camps: ['camps', 'newcamp'], clients: ['clients', 'client'], itins: ['itins', 'itvou', 'itgen'] };
  var CST = ['Nuevo', 'Gestión IA', 'En proceso', 'Cotizado', 'Ganado'];
  var CLIENTS0 = [
    { id: 2004, n: 'Lucía Ferrer', p: '+54 9 11 5550-0188', e: 'lucia.ferrer@ejemplo.com', c: 1 },
    { id: 2003, n: 'Nora Acosta', p: '+54 9 11 5550-0123', e: '', c: 1 },
    { id: 2002, n: 'Tomás Rey', p: '+54 9 11 5550-0155', e: '', c: 2 },
    { id: 2001, n: 'Sin identificar', p: '+54 9 11 5550-0142', e: '', c: 1 }
  ];
  var CHATS = [
    { n: 'Lucía Ferrer', ph: '+54 9 11 5550-0188', last: 'Somos 2 adultos, en enero.', opp: 1041,
      m: [['c', 'Hola, quiero viajar a Cancún en enero.'], ['a', '¡Hola! Soy Lola, la asistente virtual de la agencia. ¿Cuántas personas viajan?'], ['c', 'Somos 2 adultos, en enero.']] },
    { n: 'Sin identificar', ph: '+54 9 11 5550-0142', last: 'Hola, ¿tienen paquetes al Caribe?', opp: 1042, st: 'Con IA',
      m: [['c', 'Hola, ¿tienen paquetes al Caribe?'], ['a', '¡Hola! Soy Lola. ¿Me decís tu nombre así te ayudo mejor?']] },
    { n: 'Nora Acosta', ph: '+54 9 11 5550-0123', last: 'Gracias, espero la cotización.', opp: 1039, st: 'Cerrada',
      m: [['c', 'Gracias, espero la cotización.']] }
  ];
  function cidx(S, id) { for (var i = 0; i < S.opps.length; i++) if (S.opps[i].id === id) return i; return 0; }
  function cinit() {
    return { cx: false, screen: 'dash', open: '', toast: '', dd: '', md: '', tab: 0, cur: 0, hl: -1, stg: -1, sub: -1, cvSel: 1, ctab: 0,
      opps: [
        { id: 1042, t: 'Consulta 2026-12-07', c: 'Sin identificar', ph: '+54 9 11 5550-0142', st: 1, org: 'WhatsApp orgánico', adv: '', val: '' },
        { id: 1041, t: 'Cancún ene-2027, 2 adultos', c: 'Lucía Ferrer', ph: '+54 9 11 5550-0188', st: 2, org: 'WhatsApp orgánico', adv: 'Marcos Ibáñez', val: 'USD 3.400' },
        { id: 1039, t: 'Bariloche invierno', c: 'Nora Acosta', ph: '+54 9 11 5550-0123', st: 3, org: 'Telefónico', adv: 'Marcos Ibáñez', val: 'USD 2.100' }
      ],
      o: { q: '', pc: false, typ: -1, title: '', dest: '', pax: '', val: '', org: -1, adv: '' },
      note: { txt: '' }, notes: [], tasks: [], tk: { t: '', d: '', when: 0 }, asg: false,
      iti: 1, vx: -1, itcol: 0, itdz: 0, dg: 0, cl2: 0, cltab: 0, iaoff: false, clients: CLIENTS0.slice(), cl: { n: '', a: '', p: '', e: '' },
      itins: [
        { n: 'Familia Acosta x2 Salta', c: 'Nora Acosta', a: '11/10/2026', b: '16/10/2026', p: 2, s: 'Finalizado' },
        { n: 'Tomás Rey x1 Mendoza', c: 'Tomás Rey', a: '03/09/2026', b: '08/09/2026', p: 1, s: 'Finalizado' }
      ],
      it: { name: '', cli: '', from: '', to: '', pax: '' },
      groups: [], g: { name: '', pick: [false, false, false, false] },
      cc: { name: '', grp: false },
      cf: { sat: true, cl: '18:00', msg: 'En este horario no contamos con personal para la atención, pero en breve te estaremos respondiendo.' },
      ia: { on: true, pack: true, fl: false, name: '' } };
  }
  function cnav(S) {
    var h = '<div class="sim-nav">';
    CNAV.forEach(function (m) {
      var on = (CGRP[m[0]] || [m[0]]).indexOf(S.screen) > -1;
      h += '<div class="n-it' + (on ? ' on' : '') + '" data-n="' + m[0] + '"><span class="n-ico">' + CIC[m[0]] + '</span><span class="n-l">' + m[1] + '</span></div>';
    });
    return h + '</div>';
  }
  function cnavAll(S) {
    if (S.cx) return cnav(S);
    return rnav(S).replace(/<\/div>$/, '<div class="n-gc" data-n="gc" role="img" aria-label="GEA CONNECT"></div></div>');
  }
  function cpill(i) { return '<span class="cpl p' + i + '">' + CST[i] + '</span>'; }
  function ktile(k, l, v, s) { return '<div class="kt" data-k="' + k + '"><span>' + l + '</span><b>' + v + '</b><small>' + s + '</small></div>'; }
  function ctt(t, btn) { return '<div class="ttl"><h2>' + t + '</h2>' + (btn || '') + '</div>'; }
  function fk(ph, extra) { return '<div class="fk ' + (extra || '') + '">' + ph + '</div>'; }
  function cstep(n, t) { return '<h3><i class="snm">' + n + '</i>' + t + '</h3>'; }
  function cmodal(t, body) { return '<div class="mdl"><div class="mbx"><b class="mt">' + t + '</b><i class="mx">×</i>' + body + '</div></div>'; }
  function csel(S, key, text, opts, p) {
    return '<div class="sel" data-b="' + key + '"><span class="' + (text ? 'v' : '') + '">' + (esc(text) || 'Seleccionar…') + '</span><i>⌄</i></div>' +
      (S.dd === key ? '<div class="dd">' + opts.map(function (o, i) { return '<div class="opt" data-b="' + p + i + '">' + o + '</div>'; }).join('') + '</div>' : '');
  }
  function cmodals(S) {
    var o = S.md;
    if (o === 'stage') {
      var cur = S.opps[S.cur], lst = [['Cotizado', 'Ya enviaste la propuesta al cliente.'], ['Ganado', 'El cliente compró. Pide el sub-estado del viaje.'], ['Perdido', 'El cliente no compra. Pide el motivo de pérdida.']];
      var extra = '';
      if (S.stg === 1) extra = '<span class="lb">Sub-estado</span>' + ['Previaje', 'En viaje', 'Viaje finalizado'].map(function (n, i) { return '<span class="pl' + (S.sub === i ? ' on' : '') + '" data-b="sub' + i + '">' + n + '</span>'; }).join('');
      if (S.stg === 2) extra = '<span class="lb">Motivo de pérdida *</span><div class="fk">Elegí un motivo de la lista…</div><span class="lb">Detalle</span><div class="fk ta">Contá qué pasó (opcional)…</div>';
      var lab = S.stg === 1 ? 'Marcar Como Ganada' : S.stg === 2 ? 'Marcar Como Perdida' : 'Guardar cambio';
      var ok = S.stg === 0 || (S.stg === 1 && S.sub > -1);
      return cmodal('Cambiar la etapa de #' + cur.id, '<p class="ht">Etapa actual: ' + CST[cur.st] + '. Solo se listan las etapas a las que se puede pasar desde acá.</p>' +
        lst.map(function (l, i) { return '<div class="rad' + (S.stg === i ? ' on' : '') + '" data-b="stg' + i + '"><i></i><div><b>' + l[0] + '</b><small>' + l[1] + '</small></div></div>'; }).join('') + extra +
        '<div class="rowb"><span class="btn' + (ok ? '' : ' dis') + '" data-b="stgsave">' + lab + '</span><span class="btn out">Cancelar</span></div>');
    }
    if (o === 'newtask') {
      var wh = ['Hoy', 'Mañana', 'En una semana', 'Elegir fecha…'].map(function (w, i) { return '<span class="pl' + (S.tk.when === i ? ' on' : '') + '" data-b="tw' + i + '">' + w + '</span>'; }).join('');
      return cmodal('Nueva tarea en #' + S.opps[S.cur].id, inp(S, 'tk.t', 'tk.t', 'Título * (Ej: Llamar para confirmar seña)', 'full') + '<span class="lb">Descripción (opcional)</span><div class="fk ta">Contexto para quien la tome…</div><span class="lb">Vencimiento (sin fecha = nunca vence)</span><div class="pills">' + wh + '</div><div class="g2"><div class="fk">07/12/2026</div><div class="fk">18:00</div></div><small class="ht">Los atajos proponen una hora por defecto, ajustable.</small><span class="lb">Responsable *</span><div class="sel"><span class="v">' + (esc(S.opps[S.cur].adv) || 'sin asignar') + ' — asesor de la oportunidad (por defecto)</span><i>⌄</i></div><small class="ht">Por defecto es el asesor de la oportunidad. Podés asignarla a otro usuario de la agencia.</small><div class="rowb r"><span class="btn out">Cancelar</span><span class="btn' + (S.tk.t ? '' : ' dis') + '" data-b="savetask">Guardar</span></div>');
    }
    if (o === 'newcl') {
      return cmodal('Nuevo cliente', inp(S, 'cl.n', 'cl.n', 'Nombre *', 'full') + inp(S, 'cl.a', 'cl.a', 'Apellido *', 'full') + inp(S, 'cl.p', 'cl.p', 'Número de teléfono *', 'full') + inp(S, 'cl.e', 'cl.e', 'Email', 'full') +
        '<div class="rowb r"><span class="btn out" data-b="createcl">Crear</span></div>');
    }
    if (o === 'newit') {
      return cmodal('Nuevo itinerario', inp(S, 'it.name', 'it.name', 'Nombre *', 'full') + '<span class="lb">Cliente *</span>' + csel(S, 'itc', S.it.cli, ['Lucía Ferrer', 'Nora Acosta', 'Tomás Rey'], 'itcl') +
        '<div class="g2">' + inp(S, 'it.from', 'it.from', 'Inicio *') + inp(S, 'it.to', 'it.to', 'Fin *') + '</div>' + inp(S, 'it.pax', 'it.pax', 'Pasajeros *', 'full') +
        '<span class="lb">Estado</span><div class="sel dis" data-b="itstate"><span>Pendiente</span><i>⌄</i></div><small class="ht">El estado se actualiza automáticamente a medida que avanza el itinerario y no se puede modificar manualmente.</small>' +
        '<div class="rowb r"><span class="btn out" data-b="createit">Crear</span></div>');
    }
    if (o === 'newgr') {
      var rows = S.clients.slice(0, 4).map(function (c, i) {
        return '<tr data-b="gp' + i + '"><td><span class="cb' + (S.g.pick[i] ? ' on' : '') + '">' + (S.g.pick[i] ? '✓' : '') + '</span></td><td>' + c.id + '</td><td>' + esc(c.n) + '</td><td>' + c.p + '</td></tr>';
      }).join('');
      var n = S.g.pick.filter(Boolean).length;
      return cmodal('Seleccionar clientes', inp(S, 'g.name', 'g.name', 'Nombre del grupo * (Ej: Familia Pérez)', 'full') + '<div class="bar sm">' + fk('Buscar por nombre, teléfono o email', 'grow') + '<span class="btn out sm">Asociar</span><span class="btn out sm">Desasociar</span></div>' +
        '<div class="tbw"><table class="tb"><thead><tr><th></th><th>ID</th><th>Cliente</th><th>Teléfono</th></tr></thead><tbody>' + rows + '</tbody></table></div><small class="ht">' + n + ' cliente' + (n === 1 ? '' : 's') + ' seleccionado' + (n === 1 ? '' : 's') + '</small>' +
        '<div class="rowb"><span class="btn' + (n && S.g.name ? '' : ' dis') + '" data-b="gconf">Confirmar Selección</span><span class="btn out">Cancelar</span></div>');
    }
    if (o === 'delgr') {
      return cmodal('Eliminar grupo', '<p class="ht">¿Seguro que querés eliminar el grupo <b>' + esc((S.groups[S.dg] || {}).n || '') + '</b>? Los clientes no se borran.</p>' +
        '<div class="rowb"><span class="btn" data-b="delok">Aceptar</span><span class="btn out" data-b="delno">Cancelar</span></div>');
    }
    return '';
  }
  function wm(S, page) { var m = cmodals(S); return m ? m + '<div class="dimmed">' + page + '</div>' : page; }

  var CONNECT = {
    hn: 780, hd: 640,
    initial: cinit,
    nav: cnavAll,
    screens: {
      dash: function () { return dash('Al final del menú lateral encontrás el botón <b>GEA CONNECT</b>.', 'Activá tu sitio web en 24 hs', 'Gestioná los fees aéreos de tu web'); },
      opps: function (S) {
        var open = S.opps.filter(function (o) { return o.st < 4; }).length, noadv = S.opps.filter(function (o) { return !o.adv; }).length;
        var rows = S.opps.map(function (o, i) {
          return '<tr class="' + (S.hl === i ? 'new' : '') + '"><td><b>' + esc(o.t) + '</b><small>#' + o.id + ' · Venta</small></td><td>' + esc(o.c) + '<small>' + o.ph + '</small></td><td>' + cpill(o.st) + '</td><td>' + o.org + '</td><td>' + (o.val || '—') + '</td><td class="' + (o.adv ? '' : 'na') + '">' + (esc(o.adv) || 'sin asignar') + '</td><td class="act"><i class="g" data-b="see' + i + '"></i><i class="b"></i></td></tr>';
        }).join('');
        return ctt('Oportunidades', '<span class="btn" data-b="newopp">+ Nueva oportunidad</span>') +
          '<div class="kts">' + ktile('open', 'Abiertas', open, 'Oportunidades en etapas abiertas') + ktile('stale', 'Sin actividad hace + de 7 días', 0, 'Según la última actividad registrada') + ktile('won', 'Ganadas este mes', 0, 'Conversión del mes') + ktile('noadv', 'Sin asesor asignado', noadv, 'Sobre oportunidades activas') + '</div>' +
          '<div class="bar">' + fk('Oportunidad - Todas') + fk('Cliente') + fk('Etapa - Todas') + fk('Origen - Todos') + fk('Asesor - Todos') + '</div>' +
          '<div class="tbw"><table class="tb"><thead><tr><th>Oportunidad</th><th>Cliente</th><th>Etapa</th><th>Origen</th><th>Valor est.</th><th>Asesor</th><th>Acciones</th></tr></thead><tbody>' + rows + '</tbody></table></div>';
      },
      newopp: function (S) {
        var o = S.o, ok = o.pc && o.typ > -1 && o.title && o.org > -1 && o.adv;
        var res = S.dd === 'c' ? '<div class="dd inl"><div class="opt" data-b="pickc">Lucía Ferrer · +54 9 11 5550-0188</div></div>' : '';
        var sm = function (k, v) { return '<div><span>' + k + '</span><b>' + (esc(v) || '—') + '</b></div>'; };
        return '<div class="crumb">‹ Oportunidades</div>' + ctt('Nueva oportunidad') +
          '<section class="card">' + cstep(1, 'Cliente') + '<small class="ht">Una oportunidad siempre pertenece a un cliente. Si ya existe, se reutiliza para no duplicar el historial. *</small>' + inp(S, 'o.q', 'o.q', 'Buscar por nombre, teléfono o email', 'full') + res + (o.pc ? '<div class="chosen">✓ Lucía Ferrer</div>' : '') + '</section>' +
          '<section class="card">' + cstep(2, 'Tipo de oportunidad *') + oc(['Venta', 'Soporte'], o.typ, 'typ') + '</section>' +
          '<section class="card">' + cstep(3, 'Datos de la oportunidad') + inp(S, 'o.title', 'o.title', 'Título * (Ej: Cancún dic-2026, 2 adultos)', 'full') + '<div class="g2">' + inp(S, 'o.dest', 'o.dest', 'Destino') + inp(S, 'o.pax', 'o.pax', 'Cantidad de pasajeros') + '</div>' +
          '<div class="g2">' + inp(S, 'o.val', 'o.val', 'Valor estimado (USD)') + '<div><span class="lb">Producto</span><div class="sel"><span>Seleccionar…</span><i>⌄</i></div></div></div></section>' +
          '<section class="card">' + cstep(4, 'Canal de origen *') + oc(['Manual', 'Telefónico', 'Presencial'], o.org, 'org') + '</section>' +
          '<section class="card">' + cstep(5, 'Asesor asignado *') + '<span class="lb">Asesor responsable</span>' + csel(S, 'adv', o.adv, ['Marcos Ibáñez', 'Julia Sosa'], 'adv') + '</section>' +
          '<section class="card sumr"><h3>Resumen</h3><div class="sg">' + sm('Cliente', o.pc ? 'Lucía Ferrer' : '') + sm('Tipo', ['Venta', 'Soporte'][o.typ]) + sm('Título', o.title) + sm('Destino', o.dest) + sm('Pasajeros', o.pax) + sm('Valor estimado', o.val ? 'USD ' + o.val : '') + sm('Canal de origen', ['Manual', 'Telefónico', 'Presencial'][o.org]) + sm('Asesor asignado', o.adv) + '</div>' +
          '<small class="ht">La oportunidad se va a crear en la etapa Nuevo del pipeline. Podés revisar los datos y volver a cualquier campo antes de confirmar.</small><div class="rowb"><span class="btn out">Cancelar</span><span class="btn' + (ok ? '' : ' dis') + '" data-b="createopp">Crear oportunidad</span></div></section>';
      },
      opp: function (S) {
        var o = S.opps[S.cur];
        var stp = CST.map(function (n, i) { return '<span class="ps' + (i < o.st ? ' done' : i === o.st ? ' now' : '') + '">' + (i < o.st ? '✓ ' : i === o.st ? '● ' : '') + n + '</span>'; }).join('');
        var kv = function (k, v) { return '<div><span>' + k + '</span><b>' + (esc(v) || '—') + '</b></div>'; };
        var tabs = ['Conversaciones <i class="cnt">1</i>', 'Historia', 'Tareas', 'Documentos', 'Notas'];
        var body = '';
        if (S.tab === 0) body = '<div class="cvrow"><div><b>whatsapp · ' + o.ph + '</b><small>Iniciada hace 1 hora · último mensaje hace 1 hora</small><div class="xchips">' + (o.adv ? '' : '<span class="xchip r">• Pendiente de asignación</span>') + '<span class="xchip o">◔ ventana abierta</span></div></div><span class="btn out sm">Mover</span><span class="btn sm" data-b="openchat">Abrir Chat</span></div>';
        else if (S.tab === 2) body = '<div class="tkh"><div><b class="h4">Tareas de la oportunidad</b><small>El compromiso explícito, con responsable y vencimiento.</small></div><span class="btn sm" data-b="newtask">+ Nueva Tarea</span></div>' + (S.tasks.length ? S.tasks.map(function (k) { return '<div class="note new"><b>' + esc(k.t) + '</b><small>Vence ' + k.d + ' · ' + esc(S.opps[S.cur].adv || 'sin asignar') + '</small></div>'; }).join('') : '<p class="ht c">Todavía no hay tareas para esta oportunidad.</p>');
        else if (S.tab === 1) body = '<div class="pills"><span class="pl on">Conversaciones</span><span class="pl">Notas</span><span class="pl">Acciones</span><span class="pl">Todos</span></div><div class="cvrow"><div><small>Conversación · hoy 11:11</small><b>whatsapp</b><small>Gracias por contactarnos. Vamos a derivar tu consulta a uno de nuestros asesores para que continúe con el proceso…</small><div class="xchips"><span class="xchip">Asignada</span><span class="xchip o">◔ ventana abierta</span></div></div><span class="btn out sm">Abrir</span></div>';
        else if (S.tab === 3) body = '<div class="tkh"><small>Archivos sueltos asociados a esta oportunidad: presupuestos, pasaportes escaneados, cualquier comprobante.</small><span class="btn sm">+ Subir Documento</span></div><p class="ht c">Todavía no hay documentos para esta oportunidad.</p>';
        else if (S.tab === 4) {
          var nl = S.notes.map(function (n) { return '<div class="note new"><b>' + esc(n.t) + '</b><small>' + esc(n.b) + '</small></div>'; }).join('');
          body = '<span class="lb">Nueva nota</span><textarea data-t="note.txt" readonly tabindex="-1" placeholder="Escribí lo que hay que recordar de esta oportunidad...">' + esc(S.note.txt) + '</textarea><small class="ht">Si escribís más de una línea, la primera se guarda como título y el resto como cuerpo de la nota.</small>' +
            '<div class="rowb r"><span class="btn' + (S.note.txt ? '' : ' dis') + '" data-b="savenote">Guardar Nota</span></div>' + (nl || '<p class="ht c">Todavía no hay notas para esta oportunidad.</p>');
        } else body = '<p class="ht c">—</p>';
        var page = '<div class="crumb">‹ Oportunidades</div><div class="ttl"><h2>' + esc(o.t) + ' <i class="idc">#' + o.id + '</i> ' + cpill(o.st) + '</h2><div class="acts"><span class="btn out sm" data-b="reasg">Reasignar Asesor</span><span class="btn sm" data-b="chst">Cambiar Etapa</span></div></div>' +
          (S.asg ? '<div class="dd asg"><div class="opt">ASIGNAR A</div><div class="opt">sin asignar</div><div class="opt" data-b="asg0">Marcos Ibáñez</div><div class="opt">Julia Sosa</div></div>' : '') + '<div class="pst">' + stp + '</div><div class="strip">' + kv('Cliente', o.c === 'Sin identificar' ? o.ph : o.c) + kv('Tipo', 'Venta') + kv('Canal de origen', o.org) + kv('Destino / fechas', 'Otros · a definir') + kv('Pasajeros', '') + kv('Valor estimado', o.val) + kv('Asesor', o.adv || 'sin asignar') + kv('Creada', '07/12/26 11:10 h') + kv('Conversaciones', '1') + '</div>' +
          '<div class="pills ptabs">' + tabs.map(function (n, i) { return '<span class="pl' + (S.tab === i ? ' on' : '') + '" data-b="tab' + i + '">' + n + '</span>'; }).join('') + '</div>' +
          '<div class="two"><div class="fl">' + body + '</div><div class="side-cl"><b>Cliente</b><div class="kvs"><span>Nombre</span><b>' + esc(o.c) + '</b><span>Teléfono</span><b>' + o.ph + '</b><span>Email</span><b>—</b><span>Asesor dueño</span><b>' + (esc(o.adv) || 'sin asignar') + '</b><span>Opt-in WhatsApp</span><b>—</b><span>Oportunidades abiertas</span><b>1</b><span>Viajes cerrados</span><b>0</b></div></div></div>';
        return wm(S, page);
      },
      tasks: function () {
        return ctt('Mis tareas') + '<div class="bar">' + fk('Marcos Ibáñez (yo)') + fk('Pendientes') + fk('Vence desde') + fk('Vence hasta') + fk('Oportunidad') + '</div>' +
          '<div class="tbw"><table class="tb"><thead><tr><th>Tarea</th><th>Oportunidad</th><th>Cliente</th><th>Responsable</th><th>Vencimiento</th><th>Acciones</th></tr></thead><tbody><tr><td colspan="6" class="xempty">No tenés tareas pendientes.</td></tr></tbody></table></div>';
      },
      conv: function (S) {
        var sel = CHATS[S.cvSel], oi = cidx(S, sel.opp), op = S.opps[oi];
        var list = CHATS.map(function (c, i) {
          return '<div class="cvi' + (S.cvSel === i ? ' on' : '') + '" data-b="cv' + i + '"><b>' + esc(c.n) + '</b><small>' + esc(c.last) + '</small><span class="xchip">' + (c.st || 'Asignada') + '</span><small>#' + c.opp + '</small></div>';
        }).join('');
        var msgs = sel.m.map(function (m) { return '<div class="bub ' + m[0] + '">' + esc(m[1]) + '</div>'; }).join('');
        return ctt('Conversaciones', '<span class="btn">+ Nueva Conversación</span>') +
          '<div class="kts">' + ktile('unas', 'Sin asignar', 1, 'Se derivó y nadie las tomó') + ktile('mine', 'Asignadas a mí', 1, '0 sin responder') + ktile('exp', 'Ventana por expirar', 0, 'Menos de 3 h para responder gratis') + ktile('new', 'Nuevas hoy', 3, 'Conversaciones creadas hoy') + '</div>' +
          '<div class="bar">' + fk('Cliente o teléfono') + fk('Estado - Todos') + fk('Asesor - Todos') + fk('Ventana - Todas') + '</div>' +
          '<div class="cvw"><div class="cvl">' + list + '</div><div class="cvr"><div class="cvh"><div><b>' + esc(sel.n) + '</b><small>' + sel.ph + ' · WhatsApp</small></div><span class="xchip o">◔ Ventana abierta</span>' + (sel.st === 'Cerrada' ? '<span class="btn out sm">Ver historial</span>' : '') + '<span class="btn out sm" data-b="mvconv">Mover a otra oportunidad</span><span class="btn out sm" data-b="closeconv">Cerrar conversación</span><span class="btn out sm" data-b="statconv">Estado</span></div>' +
          '<div class="band">Esta conversación pertenece a la oportunidad <b>#' + op.id + '</b> — etapa <b>' + CST[op.st] + '</b> · asesor ' + (esc(op.adv) || 'sin asignar') + '. <span class="xlk" data-b="openopp">Abrir la oportunidad ›</span></div><div class="msgs">' + msgs + '</div></div></div>';
      },
      clients: function (S) {
        var rows = S.clients.map(function (c, i) {
          return '<tr class="' + (S.hl === i ? 'new' : '') + '"><td>' + c.id + '</td><td><b>' + esc(c.n) + '</b></td><td>' + c.p + '</td><td>' + (esc(c.e) || '') + '</td><td>' + c.c + '</td><td class="act"><i class="g" data-b="seec' + i + '"></i><i class="b"></i></td></tr>';
        }).join('');
        return wm(S, ctt('Clientes', '<span class="btn" data-b="newcl">+ Nuevo Cliente</span>') +
          '<div class="bar">' + fk('Nombre y Apellido') + fk('Número de teléfono') + fk('Email') + '<i class="ib" data-b="imp">⇪</i><i class="ib">⇩</i></div>' +
          '<div class="tbw"><table class="tb"><thead><tr><th>ID</th><th>Nombre y apellido</th><th>Número de teléfono</th><th>Email</th><th>Conversaciones</th><th>Acciones</th></tr></thead><tbody>' + rows + '</tbody></table></div>');
      },
      client: function (S) {
        var c = S.clients[S.cl2], tabs = ['Información básica', 'Información comercial', 'Pasaportes', 'Visas', 'Membresías', 'Oportunidades', 'Documentos', 'Personas asociadas', 'Notas', 'Campañas'];
        var parts = c.n.split(' '), nm = parts[0], ap = parts.slice(1).join(' ') || '-';
        function row(l, v) { return '<div class="kv"><span>' + l + '</span><b>' + (v ? esc(v) : '-') + '</b></div>'; }
        function sec(t, rows) { return '<div class="cfgb"><b class="mt">' + t + '</b>' + rows + '</div>'; }
        var body;
        if (S.cltab === 0) {
          body = sec('Identificación', row('Nombre/s', nm) + row('Apellido/s', ap) + row('Documento de Identidad', '') + row('Número de trámite', '') + row('Nacionalidad/es', '') + row('Fecha de nacimiento', '') + row('Categoría de cliente', 'Sin categoría')) +
            sec('Contacto', row('Correo electrónico', c.e) + row('Celular', c.p) + row('Teléfono', '')) +
            sec('Domicilio', row('Dirección', '') + row('Piso', '') + row('Departamento', '') + row('Ciudad', '') + row('Código postal', '') + row('País', '') + row('Provincia', '')) +
            sec('Hobbies', row('Hobbies', ''));
        } else {
          body = '<div class="xempty"><b>' + tabs[S.cltab] + '</b><small>Todavía no hay datos cargados.</small></div>';
        }
        return '<span class="xlk" data-b="backcl">‹ Cliente</span>' + ctt('Cliente #' + c.id) +
          '<div class="cvh"><div class="avt">' + esc(nm.charAt(0)) + '</div><div><b class="big">' + esc(c.n) + '</b>' +
          row('Documento de Identidad', '') + row('Correo electrónico', c.e) + row('Celular', c.p) +
          '<div class="kv"><span>IA desactivada</span><i class="cbx' + (S.iaoff ? ' on' : '') + '" data-b="iaoff"></i></div>' +
          '<div class="kv"><span>Desactivada hasta</span><div class="fk">DD/MM/AAAA</div></div></div><span class="xlk grp">Grupos +</span></div>' +
          '<div class="pills ptabs">' + tabs.map(function (n, i) { return '<span class="pl' + (S.cltab === i ? ' on' : '') + '" data-b="clt' + i + '">' + n + '</span>'; }).join('') + '</div>' + body;
      },
      itins: function (S) {
        var rows = S.itins.map(function (t, i) {
          return '<tr class="' + (S.hl === i ? 'new' : '') + '"><td><b>' + esc(t.n) + '</b></td><td>' + esc(t.c) + '</td><td>' + t.a + '</td><td>' + t.b + '</td><td>' + t.p + '</td><td>' + t.s + '</td><td class="act"><i class="dim"></i><i class="g" data-b="seeit' + i + '"></i><i class="pu" data-b="genit' + i + '"></i><i class="y" data-b="pdf' + i + '"></i><i class="dim"></i></td></tr>';
        }).join('');
        return wm(S, ctt('Itinerarios', '<span class="btn" data-b="newit">+ Nuevo Itinerario</span>') + '<div class="bar">' + fk('Nombre') + fk('Cliente') + fk('Estado - Todos') + '</div>' +
          '<div class="tbw"><table class="tb"><thead><tr><th>Nombre</th><th>Cliente</th><th>Inicio</th><th>Fin</th><th>Pasajeros</th><th>Estado</th><th>Acciones</th></tr></thead><tbody>' + rows + '</tbody></table></div>');
      },
      itvou: function (S) {
        var t = S.itins[S.iti];
        var vs = [['Voucher EXC SAL-1042.pdf', '114 KB · 1 servicio detectado', 'Excursión', 'Quebrada de Humahuaca en Regular - Desde Salta · 13/10/2026 · 14/10/2026'], ['Voucher hotel 20417.pdf', '193 KB · 1 servicio detectado', 'Hotel', 'Hotel Los Cardones · 11/10/2026 · 16/10/2026']];
        var rows = vs.map(function (v, i) {
          var open = S.vx === i;
          return '<div class="vrow" data-b="vx' + i + '"><span class="chv">' + (open ? '⌄' : '›') + '</span><i class="vf"></i><div class="vn"><b>' + v[0] + '</b> <u>ver</u><small>' + v[1] + '</small></div><span class="pill o">Varios</span><span class="pill gr">● Completo</span><span class="vd">3</span></div>' +
            (open ? '<div class="vrow sub"><span></span><span></span><div class="vn"><small>Servicio guardado</small><b>' + v[2] + ' · Completo</b><small>' + v[3] + '</small></div><span class="pill o">' + v[2] + '</span><span class="pill gr">Completo</span><span class="vd">3</span></div>' : '');
        }).join('');
        return wm(S, '<span class="xlk" data-b="backit">‹ Itinerarios</span>' + ctt('Carga masiva de vouchers', '<span class="btn dis">+ Crear servicio</span><span class="btn out dis">+ Subir voucher</span>') +
          '<div class="vmeta"><span class="xchip">Itinerario #' + (30 + S.iti) + '</span> <b>' + esc(t.s) + '</b> · Cliente: ' + esc(t.c) + ' · ' + t.p + ' pasajeros</div>' +
          '<div class="band">Los datos se completan con ayuda de IA. Cada voucher genera un servicio con uno o más detalles. Revisá el mapeo antes de guardar — nada se guarda hasta que confirmes con <b>Guardar</b>.</div>' +
          '<div class="band warn">🔒 Este itinerario está publicado. Despublicalo desde Generar para poder editar servicios.</div>' +
          '<b class="mt">Servicios a crear</b><small class="ht">Desde vouchers o cargados a mano · podés sumar todos los que necesites</small>' +
          '<div class="vt"><div class="vh"><span></span><span></span><span>VOUCHER</span><span>TIPO DE SERVICIO</span><span>ESTADO DEL MAPEO</span><span>DETALLES</span></div>' + rows + '</div>');
      },
      itgen: function (S) {
        var t = S.itins[S.iti], COL = ['#0f7f7a', '#1650c0', '#1d8a4a', '#c0392b', '#7b3fe4', '#e8731a', '#34414f'], DZ = ['Timeline', 'Timeline central', 'Mapa de ruta', 'Revista'];
        var cc = COL[S.itcol];
        var sw = COL.map(function (c, i) { return '<i class="sw' + (S.itcol === i ? ' on' : '') + '" data-b="col' + i + '" style="background:' + c + '"></i>'; }).join('');
        var dz = DZ.map(function (d, i) { return '<span class="dzb' + (S.itdz === i ? ' on' : '') + '" data-b="dz' + i + '">' + d + '</span>'; }).join('');
        var card = function (ic, ti, body) { return '<div class="icard" style="border-top-color:' + cc + '"><div class="ict"><b>' + ti + '</b><span class="okc">CONFIRMADO</span></div><small>' + body + '</small></div>'; };
        return wm(S, '<span class="xlk" data-b="backit">‹ Itinerarios</span>' + ctt('Generar itinerario') +
          '<div class="igen"><div class="ipanel"><small class="cap">RESUMEN DEL VIAJE</small><b>' + esc(t.n) + '</b><small>' + t.a + ' – ' + t.b + '</small><small>' + t.p + ' pasajeros</small>' +
          '<small class="cap">COLOR DE MARCA</small><div class="sws">' + sw + '</div><small class="cap">DISEÑO</small>' + dz +
          '<small class="ht">Algunos textos pueden haber sido generados o asistidos por inteligencia artificial. Verificá siempre los datos del voucher antes de compartir el itinerario.</small>' +
          '<span class="ia">⇅ Ordenar servicios</span><span class="ia dis">▯ Ver PDF</span><span class="ia" data-b="publ">⇪ Publicar</span></div>' +
          '<div class="iprev ' + (S.itdz === 3 ? 'mag' : '') + '"><div class="ihd" style="border-top-color:' + cc + '"><b style="color:' + cc + '">' + esc(t.n) + '</b><small>' + t.a + ' – ' + t.b + ' · ' + t.p + ' pasajeros</small></div>' +
          '<div class="iday" style="color:' + cc + '">DOMINGO, 11 DE OCTUBRE DE 2026</div>' + card('', 'Hotel — Hotel Los Cardones', 'Habitación doble · Check-in 11/10 · Check-out 16/10') +
          card('', 'Vuelo — Salta Aeropuerto Internacional', 'Aerolíneas Argentinas · AR 1234 · Salida 07:45 · Llegada 09:40') + card('', 'Excursión — Quebrada de Humahuaca en Regular', 'Desde Salta · 13/10/2026') + '</div></div>');
      },
      groups: function (S) {
        var rows = S.groups.length ? S.groups.map(function (g, i) { return '<tr class="' + (S.hl === i ? 'new' : '') + '"><td>' + (301 + i) + '</td><td><b>' + esc(g.n) + '</b></td><td>' + g.c + ' clientes</td><td class="act"><i class="g"></i><i class="b" data-b="delgr' + i + '"></i></td></tr>'; }).join('') : '<tr><td colspan="4" class="xempty">No se encontraron grupos con estos filtros.</td></tr>';
        return wm(S, ctt('Grupos', '<span class="btn" data-b="newgr">+ Nuevo Grupo</span>') + '<div class="bar">' + fk('Nombre') + '</div>' +
          '<div class="tbw"><table class="tb"><thead><tr><th>ID</th><th>Nombre</th><th>Clientes</th><th>Acciones</th></tr></thead><tbody>' + rows + '</tbody></table></div>');
      },
      camps: function () {
        return ctt('Campañas', '<span class="btn" data-b="newcamp">+ Nueva campaña</span>') +
          '<div class="kts k3">' + ktile('cupo', 'Cupo disponible hoy', '0 / 2000', '0 enviados en las últimas 24 h') + ktile('cal', 'Calidad de la cuenta', '<i class="gdot"></i>GREEN', 'Nivel alto') + ktile('mes', 'Campañas del mes', 0, 'Sin campañas creadas este mes') + '</div>' +
          '<div class="bar">' + fk('Buscar campaña') + fk('Estado - Todos') + fk('Grupo de clientes - Todos') + '</div>' +
          '<div class="tbw"><table class="tb"><thead><tr><th>Campaña</th><th>Grupo</th><th>Estado</th><th>Destinat.</th><th>Enviados</th><th>Respond.</th><th>Costo</th><th>Envío</th></tr></thead><tbody><tr><td colspan="8" class="xempty">No se encontraron campañas</td></tr></tbody></table></div>';
      },
      newcamp: function (S) {
        var stp = [['Audiencia', 'Grupo de clientes'], ['Mensaje', 'Template e imagen'], ['Contexto y envío', 'IA y programación'], ['Revisión', 'Exclusiones y costo']].map(function (s, i) { return '<div class="wz' + (i === 0 ? ' on' : '') + '"><i>' + (i + 1) + '</i><b>' + s[0] + '</b><small>' + s[1] + '</small></div>'; }).join('');
        var grp = S.groups.length ? S.groups.map(function (g, i) { return '<div class="rad' + (S.cc.grp ? ' on' : '') + '" data-b="cg' + i + '"><i></i><div><b>' + esc(g.n) + '</b><small>' + g.c + ' clientes</small></div></div>'; }).join('') : '<p class="ht">No hay grupos disponibles. Creá uno desde Clientes › Grupos.</p>';
        return '<div class="crumb">‹ Campañas</div><div class="ttl"><h2>Nueva campaña</h2><span class="btn out sm">Guardar borrador</span></div><div class="wzs">' + stp + '</div>' +
          '<section class="card"><h3>Datos de la campaña</h3><small class="ht">El nombre es interno: no se envía al cliente.</small>' + inp(S, 'cc.name', 'cc.name', 'Nombre de la campaña *', 'w3') + '</section>' +
          '<section class="card"><h3>Grupo de clientes</h3><small class="ht">Se listan los grupos ya segmentados de la agencia. La segmentación avanzada dentro del módulo está fuera del alcance del primer release.</small>' + grp + '<div class="infob">Los grupos se administran desde Clientes › Grupos. El conteo mostrado es el total del grupo.</div></section>' +
          '<div class="rowb"><span class="btn out">Cancelar</span><span class="btn' + (S.cc.name && S.cc.grp ? '' : ' dis') + '" data-b="ccont">Continuar</span></div>';
      },
      cfg: function (S) {
        var tabs = ['Días y horarios de atención', 'Campañas', 'Configuración de la IA'];
        var t = '<div class="pills ptabs">' + tabs.map(function (n, i) { return '<span class="pl' + (S.ctab === i ? ' on' : '') + '" data-b="ct' + i + '">' + n + '</span>'; }).join('') + '</div>', b = '';
        if (S.ctab === 0) {
          var days = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes'].map(function (d) { return '<span class="dc">' + d + ' ×</span>'; }).join('') + (S.cf.sat ? '<span class="dc" data-b="daysat">Sábado ×</span>' : '');
          b = '<span class="lb">Seleccionar días</span><div class="xchips">' + days + '</div><div class="chk"><span class="cb"></span>¿La agencia cuenta con distintos días y horarios de atención?</div>' +
            '<div class="g2"><div><span class="lb">Horario de apertura</span><div class="sel"><span class="v">10:00</span><i>⌄</i></div></div><div><span class="lb">Horario de cierre</span>' + csel(S, 'cl', S.cf.cl, ['17:00', '18:00', '19:00'], 'clo') + '</div></div>' +
            '<span class="lb">Zona horaria</span><div class="sel"><span class="v">Argentina</span><i>⌄</i></div><span class="lb">Mensaje de fuera de horario de atención</span><textarea data-t="cf.msg" readonly tabindex="-1">' + esc(S.cf.msg) + '</textarea>';
        } else if (S.ctab === 1) {
          b = '<p class="ht">Permite crear y enviar campañas de WhatsApp a grupos de clientes.</p>' + tg(true, 'Habilitar módulo de campañas', 'tgc') + '<div class="g2">' + fk('Precio por conversación de marketing (USD)') + fk('Límite de frecuencia por cliente (días)') + '</div><span class="lb">Cuenta de WhatsApp Business</span><small class="ht">Datos de solo lectura tomados del último snapshot de Meta.</small><div class="kvs"><span>Tier de mensajería</span><b>TIER_2K</b><span>Cupo diario (tier)</span><b>2.000</b><span>Calidad de la cuenta</span><b>GREEN</b></div>';
        } else {
          b = '<div class="iar"><div><b>GEA IA</b><small>Es un asistente inteligente que ayudará a atender las oportunidades de la agencia de forma más rápida.</small></div>' + tg(S.ia.on, '', 'tgia') + '</div>' +
            '<div class="iar"><div><b>IA para paquetes</b><small>Permite que la IA cotice y detalle paquetes. Si está desactivada, se orientará al cliente hacia un asesor.</small></div>' + tg(S.ia.pack, '', 'tgpk') + '</div>' +
            '<div class="iar"><div><b>IA para vuelos</b><small>Permite que la IA cotice vuelos. Si está desactivada, se orientará al cliente hacia un asesor.</small></div>' + tg(S.ia.fl, '', 'tgfl') + '</div>' +
            inp(S, 'ia.name', 'ia.name', 'Nombre de la IA', 'full') + '<div class="g2"><div><span class="lb">Personalidad de la IA</span><div class="sel"><span class="v">Amigable</span><i>⌄</i></div></div><div><span class="lb">Región</span><div class="sel"><span class="v">Latinoamérica (neutro)</span><i>⌄</i></div></div></div>' +
            '<span class="lb">Respuesta automática cuando la IA esté inactiva</span><div class="fk ta">Ingresá la respuesta automática que se enviará a los clientes</div>';
        }
        return ctt('Configuración') + t + '<div class="cfgb">' + b + '<div class="rowb r"><span class="btn" data-b="cfsave">Guardar cambios</span></div></div>';
      }
    },
    chapters: [
      { id: 'entrar', title: 'Entrar', steps: [
        { say: 'Al final del menú de la intranet tocá <b>GEA CONNECT</b>. Se abre en una pestaña nueva.', acts: [M('[data-n=gc]'), C, F(function (S) { S.cx = true; S.screen = 'opps'; })] },
        { say: 'Este es el menú de GEA Connect: <b>8 secciones</b> para atender a tus clientes.', acts: [M('[data-n=conv]'), W(600), M('[data-n=clients]'), W(600), M('[data-n=camps]'), W(600), M('[data-n=cfg]')] }
      ] },
      { id: 'oport', title: 'Oportunidades', steps: [
        { say: 'En <b>Oportunidades</b> ves todo lo que se está trabajando. Las tarjetas resumen el estado.', acts: [M('[data-k=open]'), W(700), M('[data-k=noadv]')] },
        { say: 'Tocá <b>Nueva oportunidad</b> y buscá al cliente: si ya existe, se reutiliza.', acts: [M('[data-b=newopp]'), C, F(function (S) { S.screen = 'newopp'; }), M('[data-t="o.q"]'), C, T('o.q', 'Ferrer'), F(function (S) { S.dd = 'c'; }), M('[data-b=pickc]'), C, F(function (S) { S.o.pc = true; S.dd = ''; })] },
        { say: 'Elegí el <b>tipo</b> y completá título, destino, pasajeros y valor.', acts: [M('[data-b=typ0]'), C, F(function (S) { S.o.typ = 0; }), M('[data-t="o.title"]'), C, T('o.title', 'Cancún ene-2027, 2 adultos'), M('[data-t="o.dest"]'), C, T('o.dest', 'Cancún'), M('[data-t="o.pax"]'), C, T('o.pax', '2'), M('[data-t="o.val"]'), C, T('o.val', '3.400')] },
        { say: 'Marcá el <b>canal de origen</b> y elegí el asesor responsable.', acts: [M('[data-b=org1]'), C, F(function (S) { S.o.org = 1; }), M('[data-b=adv]'), C, F(function (S) { S.dd = 'adv'; }), M('[data-b=adv0]'), C, F(function (S) { S.o.adv = 'Marcos Ibáñez'; S.dd = ''; })] },
        { say: 'Revisá el <b>Resumen</b> y tocá Crear oportunidad: entra en la etapa Nuevo.', acts: [M('.sumr'), W(900), M('[data-b=createopp]'), C, F(function (S) { S.opps.unshift({ id: 1043, t: S.o.title, c: 'Lucía Ferrer', ph: '+54 9 11 5550-0188', st: 0, org: 'Telefónico', adv: S.o.adv, val: 'USD ' + S.o.val }); S.hl = 0; S.screen = 'opps'; })] },
        { say: 'Abrí una oportunidad con el <b>ojito</b>: arriba ves en qué etapa está del pipeline.', acts: [F(function (S) { S.hl = -1; }), M('[data-b=see1]'), C, F(function (S) { S.cur = 1; S.tab = 0; S.screen = 'opp'; }), W(800), M('.pst')] },
        { say: 'Con <b>Cambiar Etapa</b> ves solo las etapas a las que podés pasar. Desde En proceso: Cotizado, Ganado o Perdido.', acts: [M('[data-b=chst]'), C, F(function (S) { S.md = 'stage'; S.stg = -1; S.sub = -1; })] },
        { say: '<b>Ganado</b> pide el sub-estado del viaje: Previaje, En viaje o Viaje finalizado.', acts: [M('[data-b=stg1]'), C, F(function (S) { S.stg = 1; }), W(900), M('[data-b=sub0]'), C, F(function (S) { S.sub = 0; })] },
        { say: '<b>Perdido</b> pide un motivo de pérdida obligatorio y un detalle. Después se confirma con <b>Marcar Como Perdida</b>.', acts: [M('[data-b=stg2]'), C, F(function (S) { S.stg = 2; }), W(1400)] },
        { say: 'Para esta oportunidad elegí <b>Cotizado</b> y tocá Guardar cambio.', acts: [M('[data-b=stg0]'), C, F(function (S) { S.stg = 0; }), M('[data-b=stgsave]'), C, F(function (S) { S.opps[S.cur].st = 3; S.md = ''; })] },
        { say: 'En <b>Notas</b> dejá lo que hay que recordar: la primera línea queda como título.', acts: [M('[data-b=tab4]'), C, F(function (S) { S.tab = 4; }), M('[data-t="note.txt"]'), C, T('note.txt', 'Pidió cotización con vuelos\nQuiere salir en la segunda quincena de enero'), M('[data-b=savenote]'), C, F(function (S) { var l = S.note.txt.split('\n'); S.notes.unshift({ t: l[0], b: l.slice(1).join(' ') }); S.note.txt = ''; })] },
        { say: 'Con <b>Reasignar Asesor</b> elegís a quién pasa la oportunidad; <b>sin asignar</b> la deja libre para que la tome otro.', acts: [M('[data-b=reasg]'), C, F(function (S) { S.asg = true; }), W(1400), F(function (S) { S.asg = false; })] },
        { say: 'En <b>Tareas</b> tocá <b>Nueva Tarea</b>: título, vencimiento (Hoy, Mañana, En una semana) y responsable.', acts: [M('[data-b=tab2]'), C, F(function (S) { S.tab = 2; }), M('[data-b=newtask]'), C, F(function (S) { S.md = 'newtask'; }), M('[data-t="tk.t"]'), C, T('tk.t', 'Llamar para confirmar seña'), M('[data-b=tw1]'), C, F(function (S) { S.tk.when = 1; })] },
        { say: 'Guardá: la tarea queda con el asesor como responsable. Todas juntas están en <b>Mis tareas</b>.', acts: [M('[data-b=savetask]'), C, F(function (S) { S.tasks.push({ t: S.tk.t, d: '08/12/2026' }); S.md = ''; }), W(900), M('[data-n=tasks]'), C, F(function (S) { S.screen = 'tasks'; })] },
        { say: 'En <b>Historia</b> ves todo lo que pasó, y en <b>Documentos</b> subís presupuestos, pasaportes o comprobantes.', acts: [M('[data-n=opps]'), C, F(function (S) { S.screen = 'opp'; S.tab = 1; }), W(1000), M('[data-b=tab3]'), C, F(function (S) { S.tab = 3; })] }
      ] },
      { id: 'conv', title: 'Conversaciones', steps: [
        { say: 'En <b>Conversaciones</b> chateás con tus clientes por WhatsApp. Las tarjetas muestran lo pendiente.', acts: [M('[data-n=conv]'), C, F(function (S) { S.screen = 'conv'; }), M('[data-k=unas]'), W(700), M('[data-k=exp]')] },
        { say: 'Elegí una conversación de la lista: a la derecha ves el chat y a qué oportunidad pertenece.', acts: [M('[data-b=cv0]'), C, F(function (S) { S.cvSel = 0; })] },
        { say: 'Desde el chat podés <b>mover</b> la conversación a otra oportunidad, cerrarla o cambiar su estado.', acts: [M('[data-b=mvconv]'), W(900), M('[data-b=closeconv]'), W(900), M('[data-b=statconv]')] },
        { say: 'Con <b>Abrir la oportunidad</b> saltás al detalle.', acts: [M('[data-b=openopp]'), C, F(function (S) { S.cur = cidx(S, 1041); S.tab = 0; S.screen = 'opp'; })] }
      ] },
      { id: 'clientes', title: 'Clientes', steps: [
        { say: 'En <b>Clientes</b> están todos tus contactos. Filtrá, importá o exportá la lista.', acts: [M('[data-n=clients]'), C, F(function (S) { S.screen = 'clients'; }), W(500), M('[data-b=imp]')] },
        { say: 'Tocá <b>Nuevo Cliente</b> y completá nombre, apellido y teléfono (obligatorios).', acts: [M('[data-b=newcl]'), C, F(function (S) { S.md = 'newcl'; }), M('[data-t="cl.n"]'), C, T('cl.n', 'Martín'), M('[data-t="cl.a"]'), C, T('cl.a', 'Salas'), M('[data-t="cl.p"]'), C, T('cl.p', '+54 9 11 5550-0199'), M('[data-t="cl.e"]'), C, T('cl.e', 'martin.salas@ejemplo.com')] },
        { say: 'Tocá <b>Crear</b>: el cliente ya está en tu base.', acts: [M('[data-b=createcl]'), C, F(function (S) { S.clients.unshift({ id: 2005, n: S.cl.n + ' ' + S.cl.a, p: S.cl.p, e: S.cl.e, c: 0 }); S.md = ''; S.hl = 0; })] },
        { say: 'Con el <b>ojito</b> abrís la <b>ficha</b> del cliente: arriba están sus datos y el interruptor <b>IA desactivada</b>.', acts: [F(function (S) { S.hl = -1; }), M('[data-b=seec1]'), C, F(function (S) { S.cl2 = 1; S.cltab = 0; S.screen = 'client'; }), W(700), M('[data-b=iaoff]')] },
        { say: 'Abajo, <b>Información básica</b>: identificación, contacto, domicilio y hobbies. Al lado tenés Pasaportes, Visas, Membresías, Oportunidades, Documentos, Notas y Campañas.', acts: [M('.cfgb'), W(1100), M('[data-b=clt2]'), C, F(function (S) { S.cltab = 2; })] }
      ] },
      { id: 'itinerarios', title: 'Itinerarios', steps: [
        { say: 'En <b>Itinerarios</b> armás el viaje de cada cliente y ves cómo avanza.', acts: [F(function (S) { S.hl = -1; }), M('[data-n=itins]'), C, F(function (S) { S.screen = 'itins'; })] },
        { say: 'Tocá <b>Nuevo Itinerario</b>: nombre, cliente, fechas y pasajeros.', acts: [M('[data-b=newit]'), C, F(function (S) { S.md = 'newit'; }), M('[data-t="it.name"]'), C, T('it.name', 'Cancún Ferrer x2'), M('[data-b=itc]'), C, F(function (S) { S.dd = 'itc'; }), M('[data-b=itcl0]'), C, F(function (S) { S.it.cli = 'Lucía Ferrer'; S.dd = ''; }), M('[data-t="it.from"]'), C, T('it.from', '12/01/2027'), M('[data-t="it.to"]'), C, T('it.to', '19/01/2027'), M('[data-t="it.pax"]'), C, T('it.pax', '2')] },
        { say: 'El <b>estado</b> arranca en Pendiente y se actualiza solo: no se puede cambiar a mano.', acts: [M('[data-b=itstate]'), W(1200), M('[data-b=createit]'), C, F(function (S) { S.itins.unshift({ n: S.it.name, c: S.it.cli, a: S.it.from, b: S.it.to, p: S.it.pax, s: 'Pendiente' }); S.md = ''; S.hl = 0; })] },
        { say: 'En cada fila tenés los íconos: <b>editar</b>, <b>ver</b>, <b>generar itinerario</b>, <b>descargar los vouchers en PDF</b> y eliminar (según el estado).', acts: [F(function (S) { S.hl = -1; }), M('[data-b=pdf1]')] },
        { say: 'Con el <b>ojito</b> entrás a la <b>carga masiva de vouchers</b>: cada voucher genera un servicio y la IA completa los datos. Revisá el mapeo antes de guardar.', acts: [M('[data-b=seeit1]'), C, F(function (S) { S.iti = 1; S.vx = -1; S.screen = 'itvou'; }), W(1200), M('[data-b=vx0]'), C, F(function (S) { S.vx = 0; })] },
        { say: 'Un itinerario <b>publicado</b> queda bloqueado: para editar servicios hay que despublicarlo desde Generar.', acts: [M('.band.warn'), W(1400)] },
        { say: 'Volvé y tocá el ícono de documento: <b>Generar itinerario</b>.', acts: [M('[data-b=backit]'), C, F(function (S) { S.screen = 'itins'; }), M('[data-b=genit1]'), C, F(function (S) { S.screen = 'itgen'; })] },
        { say: 'Elegí el <b>color de marca</b> y el <b>diseño</b>: Timeline, Timeline central, Mapa de ruta o Revista. Se ve al instante a la derecha.', acts: [M('[data-b=col3]'), C, F(function (S) { S.itcol = 3; }), M('[data-b=dz3]'), C, F(function (S) { S.itdz = 3; })] },
        { say: 'Con <b>Ordenar servicios</b> acomodás el orden y con <b>Publicar</b> dejás el itinerario listo para el cliente. Revisá los datos antes: algunos textos los asiste la IA.', acts: [M('[data-b=publ]'), W(1400)] }
      ] },
      { id: 'grupos', title: 'Grupos', steps: [
        { say: 'Los <b>Grupos</b> sirven para segmentar clientes, por ejemplo para una campaña.', acts: [M('[data-n=groups]'), C, F(function (S) { S.screen = 'groups'; })] },
        { say: 'Tocá <b>Nuevo Grupo</b> y escribí el nombre.', acts: [M('[data-b=newgr]'), C, F(function (S) { S.md = 'newgr'; }), M('[data-t="g.name"]'), C, T('g.name', 'Viajeros al Caribe')] },
        { say: 'Tildá los clientes que van en el grupo y tocá <b>Confirmar Selección</b>.', acts: [M('[data-b=gp0]'), C, F(function (S) { S.g.pick[0] = true; }), M('[data-b=gp1]'), C, F(function (S) { S.g.pick[1] = true; }), M('[data-b=gconf]'), C, F(function (S) { S.groups.push({ n: S.g.name, c: S.g.pick.filter(Boolean).length }); S.md = ''; S.hl = 0; })] },
        { say: 'Para borrar un grupo, tocá el <b>tacho</b> de su fila y confirmá con <b>Aceptar</b>. Los clientes del grupo no se borran.', acts: [M('[data-b=delgr0]'), C, F(function (S) { S.dg = 0; S.md = 'delgr'; }), M('[data-b=delok]'), C, F(function (S) { S.groups.splice(0, 1); S.md = ''; S.hl = -1; })] }
      ] },
      { id: 'campanas', title: 'Campañas', steps: [
        { say: 'En <b>Campañas</b> mandás mensajes de WhatsApp a un grupo de clientes. Mirá tu cupo diario y la calidad de la cuenta.', acts: [F(function (S) { S.hl = -1; }), M('[data-n=camps]'), C, F(function (S) { S.screen = 'camps'; }), M('[data-k=cupo]'), W(700), M('[data-k=cal]')] },
        { say: 'Tocá <b>Nueva campaña</b>. El paso 1 es la <b>audiencia</b>: ponele un nombre interno (no lo ve el cliente).', acts: [M('[data-b=newcamp]'), C, F(function (S) { S.screen = 'newcamp'; }), M('[data-t="cc.name"]'), C, T('cc.name', 'Promo Caribe enero')] },
        { say: 'Elegí el <b>grupo</b> que armaste y tocá Continuar. Después seguís con Mensaje, Contexto y envío y Revisión.', acts: [M('[data-b=cg0]'), C, F(function (S) { S.cc.grp = true; }), M('[data-b=ccont]')] }
      ] },
      { id: 'config', title: 'Configuración', steps: [
        { say: 'En <b>Configuración</b> definís los días y horarios de atención. Sacá un día tocando la ×.', acts: [M('[data-n=cfg]'), C, F(function (S) { S.screen = 'cfg'; S.ctab = 0; }), M('[data-b=daysat]'), C, F(function (S) { S.cf.sat = false; })] },
        { say: 'Elegí el <b>horario de cierre</b> y revisá el mensaje que reciben los clientes fuera de horario.', acts: [M('[data-b=cl]'), C, F(function (S) { S.dd = 'cl'; }), M('[data-b=clo2]'), C, F(function (S) { S.cf.cl = '19:00'; S.dd = ''; }), M('[data-t="cf.msg"]'), W(800), M('[data-b=cfsave]'), C, F(function (S) { S.saved = true; })] },
        { say: 'En <b>Configuración de la IA</b> prendés el asistente y elegís qué puede cotizar: paquetes y/o vuelos.', acts: [F(function (S) { S.toast = ''; }), M('[data-b=ct2]'), C, F(function (S) { S.ctab = 2; }), M('[data-b=tgfl]'), C, F(function (S) { S.ia.fl = true; })] },
        { say: 'Si una opción queda apagada, la IA <b>deriva al cliente a un asesor</b>. Poné un nombre para tu asistente y guardá.', acts: [M('[data-t="ia.name"]'), C, T('ia.name', 'Lola'), M('[data-b=cfsave]'), C, F(function (S) { S.saved = true; })] }
      ] }
    ]
  };

  X.register('miweb', WEB); X.register('contenidos', CON); X.register('connect', CONNECT);
})();
