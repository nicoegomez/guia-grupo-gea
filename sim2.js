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

  /* =============== GEA CONNECT =============== */
  var STAGES = ['Nuevo', 'En proceso', 'Cotizado', 'Ganado', 'Perdido'];
  function ninit() {
    return { screen: 'dash', open: '', toast: '', dd: '', tab: 0, opps: [{ t: 'Familia Pérez · Cancún', c: 'Julián Pérez', a: 'Lucía', st: 0 }],
      o: { q: '', typ: -1, title: '', adv: '' }, cur: 0, t: { title: '', due: '' }, tasks: [], cl: { n: '', a: '', p: '' }, clients: [], vch: false, itSaved: false, ides: -1, icol: 0, pub: false,
      g: { name: '', pick: [false, false, false] }, groups: [{ n: 'Clientes VIP', c: 12 }] };
  }
  var CMENU = function (S) { return mkNav(S, [{ id: 'dash', label: 'Inicio' }, { id: 'a', label: 'Acuerdos' }, { id: 'b', label: 'Marketing' }, { id: 'gc', label: 'GEA Connect', subs: [
    { id: 'opps', label: 'Oportunidades', on: ['opps', 'newopp', 'opp'] }, { id: 'tasks', label: 'Mis tareas', on: ['tasks'] }, { id: 'clients', label: 'Clientes', on: ['clients'] },
    { id: 'itins', label: 'Itinerarios', on: ['itins', 'itfile', 'itdes'] }, { id: 'groups', label: 'Grupos', on: ['groups'] }, { id: 'cfg', label: 'Configuración', on: ['cfg'] }] }]); };
  function stb(i) { return '<span class="stg s' + i + '">' + STAGES[i] + '</span>'; }
  var CONNECT = {
    hn: 720,
    initial: ninit,
    nav: CMENU,
    screens: {
      dash: function () { return '<h2>Inicio</h2><p class="hint">Abrí <b>GEA Connect</b> al final del menú.</p><div class="cards2"><div class="newsc"><div class="nimg a"></div><b>Tu CRM de agencia</b><small>GEA Connect</small></div><div class="newsc"><div class="nimg b"></div><b>Itinerarios para tus clientes</b><small>Novedades</small></div></div>'; },
      cfg: function () { return '<h2>Configuración</h2><div class="pills"><span class="pl on">Horarios</span><span class="pl">Campañas</span><span class="pl">IA</span></div><p class="hint">Horarios de atención, campañas e inteligencia artificial.</p>'; },
      opps: function (S) {
        var r = S.opps.map(function (o, i) { return '<tr class="' + (i === S.opps.length - 1 && S.toast ? 'new' : '') + '" data-b="row' + i + '"><td><b>' + esc(o.t) + '</b></td><td>' + esc(o.c) + '</td><td>' + esc(o.a) + '</td><td>' + stb(o.st) + '</td></tr>'; }).join('');
        return '<h2>Oportunidades</h2><div class="kpis"><div><b>' + S.opps.length + '</b><span>Abiertas</span></div><div><b>0</b><span>Ganadas</span></div><div><b>0</b><span>Perdidas</span></div></div><button class="btn" data-b="newopp">+ Nueva oportunidad</button>' +
          '<table class="tb"><thead><tr><th>Título</th><th>Cliente</th><th>Asesor</th><th>Etapa</th></tr></thead><tbody>' + r + '</tbody></table>';
      },
      newopp: function (S) {
        var o = S.o, res = o.q ? '<div class="dd inl"><div class="opt" data-b="pickc">Martina Gómez · 11 5555-1234</div></div>' : '';
        return '<h2>Nueva oportunidad</h2><div class="fl">' + inp(S, 'o.q', 'o.q', 'Buscar cliente (nombre, teléfono o email)', 'full') + (S.dd === 'c' ? res : '') + (o.pc ? '<div class="chosen">✓ Martina Gómez</div>' : '') +
          '<div class="lbl">Tipo</div>' + oc(['Venta', 'Soporte'], o.typ, 'typ') + inp(S, 'o.title', 'o.title', 'Título', 'full') +
          '<div class="lbl">Asesor asignado</div><div class="sel" data-b="adv"><span>' + (esc(o.adv) || 'Elegí un asesor') + '</span><i>⌄</i></div>' + (S.dd === 'a' ? '<div class="dd"><div class="opt" data-b="adv0">Lucía</div><div class="opt" data-b="adv1">Mateo</div></div>' : '') +
          '<button class="btn" data-b="createopp">Crear oportunidad</button></div>';
      },
      opp: function (S) {
        var o = S.opps[S.cur], opts = '';
        if (S.dd === 'st') {
          var list = o.st === 0 ? [1, 4] : o.st === 1 ? [2, 3, 4] : [3, 4];
          opts = '<div class="dd inl">' + list.map(function (i) { return '<div class="opt" data-b="stg' + i + '">' + STAGES[i] + '</div>'; }).join('') + '</div>';
        } else if (S.dd === 'sub') opts = '<div class="dd inl"><div class="opt" data-b="sub0">Previaje</div><div class="opt">En viaje</div><div class="opt">Viaje finalizado</div></div>';
        var tabs = ['Historia', 'Tareas', 'Documentos', 'Notas'], tb = '';
        if (S.tab === 1) tb = '<div class="fl">' + inp(S, 't.title', 't.title', 'Título de la tarea', 'full') + '<div class="lbl">Vencimiento</div>' + oc(['Hoy', 'Mañana', 'Esta semana'], S.t.dueI == null ? -1 : S.t.dueI, 'due') + '<button class="btn sm" data-b="savetask">Guardar tarea</button>' + S.tasks.map(function (t) { return '<div class="task">☐ ' + esc(t.title) + ' <small>' + t.due + '</small></div>'; }).join('') + '</div>';
        else tb = '<p class="hint">Aquí queda el historial de la oportunidad.</p>';
        return '<h2>' + esc(o.t) + ' ' + stb(o.st) + (o.sub ? ' <span class="stg s6">' + o.sub + '</span>' : '') + '</h2><div class="two"><div class="fl"><div class="rowb"><button class="btn sm" data-b="chst">Cambiar etapa ⌄</button></div>' + opts +
          '<div class="pills">' + tabs.map(function (n, i) { return '<span class="pl' + (S.tab === i ? ' on' : '') + '" data-b="tab' + i + '">' + n + '</span>'; }).join('') + '</div>' + tb + '</div><div class="side-cl"><b>' + esc(o.c) + '</b><small>11 5555-1234</small><small>Viajes: 0</small></div></div>';
      },
      tasks: function (S) {
        var mine = S.tasks.length ? S.tasks.map(function (t) { return '<div class="task">☐ ' + esc(t.title) + ' <small>' + t.due + '</small></div>'; }).join('') : '<p class="hint">Sin tareas por ahora.</p>';
        return '<h2>Mis tareas</h2><div class="lbl">Vencidas</div><p class="hint">—</p><div class="lbl">Hoy</div>' + mine + '<div class="lbl">Esta semana</div><p class="hint">—</p>';
      },
      clients: function (S) {
        var r = S.clients.concat([{ n: 'Julián', a: 'Pérez', p: '11 4444-9876' }]).map(function (c, i, a) { return '<tr class="' + (i === 0 && S.toast ? 'new' : '') + '"><td><b>' + esc(c.n) + ' ' + esc(c.a) + '</b></td><td>' + esc(c.p) + '</td></tr>'; }).join('');
        return '<h2>Clientes</h2><div class="row">' + inp(S, 'cl.n', 'cl.n', 'Nombre', 'w2') + inp(S, 'cl.a', 'cl.a', 'Apellido', 'w2') + inp(S, 'cl.p', 'cl.p', 'Teléfono', 'w2') + '<button class="btn sm" data-b="createcl">Crear</button></div><table class="tb"><thead><tr><th>Cliente</th><th>Teléfono</th></tr></thead><tbody>' + r + '</tbody></table>';
      },
      itins: function () { return '<h2>Itinerarios</h2><button class="btn" data-b="newit">+ Nuevo itinerario</button><table class="tb"><thead><tr><th>Nombre</th><th>Cliente</th><th>Estado</th></tr></thead><tbody><tr><td colspan="3" style="color:#7a86a3;padding:16px">Todavía no hay itinerarios.</td></tr></tbody></table>'; },
      itfile: function (S) {
        var rows = S.vch ? '<table class="tb"><tbody><tr class="new"><td>✈ Vuelo EZE → CUN</td><td>Aerolínea</td></tr><tr class="new"><td>🏨 Hotel Riviera · 7 noches</td><td>Hotel</td></tr><tr class="new"><td>🚐 Traslado aeropuerto</td><td>Traslado</td></tr></tbody></table>' : '';
        return '<h2>Itinerario · Pérez Cancún</h2><div class="fl"><div class="up" data-b="vch"><b>' + (S.vch ? '✓ 3 vouchers cargados' : 'Subir voucher') + '</b><small>O sumá el servicio con Crear servicio</small></div>' + rows +
          '<div class="rowb"><button class="btn sm green" data-b="itsave">' + (S.itSaved ? '✓ Guardado' : 'Guardar') + '</button><button class="btn sm" data-b="itnext"' + (S.itSaved ? '' : ' disabled') + '>Continuar</button></div></div>';
      },
      itdes: function (S) {
        if (S.pub) return '<h2>¡Itinerario publicado!</h2><div class="fl"><div class="linkb">gea.link/it/8F3K2<span>Copiar</span></div><p class="hint">Tu cliente entra con su número de documento, ve el itinerario completo y descarga cada voucher.</p></div>';
        return '<h2>Diseñalo</h2><div class="fl"><div class="lbl">Color de marca</div>' + sw(S.icol, 'ic') + '<div class="lbl">Diseño</div>' + oc(['Timeline', 'Timeline central', 'Mapa de ruta', 'Revista'], S.ides, 'ds') + '<button class="btn green" data-b="itpub">Publicar</button></div>';
      },
      groups: function (S) {
        var names = ['Julián Pérez', 'Martina Gómez', 'Carlos Ruiz'];
        var r = S.groups.map(function (g, i) { return '<tr class="' + (i === S.groups.length - 1 && S.toast ? 'new' : '') + '"><td><b>' + esc(g.n) + '</b></td><td>' + g.c + ' clientes</td></tr>'; }).join('');
        return '<h2>Grupos</h2><div class="fl">' + inp(S, 'g.name', 'g.name', 'Nombre del grupo', 'full') + names.map(function (n, i) { return tg(S.g.pick[i], n, 'gp' + i); }).join('') + '<button class="btn sm" data-b="gconf">Confirmar selección</button></div><table class="tb"><thead><tr><th>Grupo</th><th>Clientes</th></tr></thead><tbody>' + r + '</tbody></table>';
      }
    },
    chapters: [
      { id: 'oport', title: 'Oportunidades', steps: [
        { say: 'Abrí <b>GEA Connect › Oportunidades</b>.', acts: [M('[data-n=gc]'), C, F(function (S) { S.open = 'gc'; }), M('[data-n=opps]'), C, F(function (S) { S.screen = 'opps'; })] },
        { say: 'Tocá <b>Nueva oportunidad</b> y buscá al cliente.', acts: [M('[data-b=newopp]'), C, F(function (S) { S.screen = 'newopp'; }), M('[data-t="o.q"]'), C, T('o.q', 'Martina'), F(function (S) { S.dd = 'c'; }), M('[data-b=pickc]'), C, F(function (S) { S.o.pc = true; S.dd = ''; })] },
        { say: 'Elegí el <b>tipo</b>, el título y el asesor: son obligatorios.', acts: [M('[data-b=typ0]'), C, F(function (S) { S.o.typ = 0; }), M('[data-t="o.title"]'), C, T('o.title', 'Martina Gómez · Europa'), M('[data-b=adv]'), C, F(function (S) { S.dd = 'a'; }), M('[data-b=adv0]'), C, F(function (S) { S.o.adv = 'Lucía'; S.dd = ''; })] },
        { say: 'Tocá <b>Crear oportunidad</b>: entra en la etapa Nuevo.', acts: [M('[data-b=createopp]'), C, F(function (S) { S.opps.push({ t: S.o.title, c: 'Martina Gómez', a: S.o.adv, st: 0 }); S.screen = 'opps'; S.toast = 'Oportunidad creada'; })] },
        { say: 'Abrí una y usá <b>Cambiar etapa</b>: solo ves las etapas posibles.', acts: [F(function (S) { S.toast = ''; }), M('[data-b=row1]'), C, F(function (S) { S.cur = 1; S.screen = 'opp'; }), M('[data-b=chst]'), C, F(function (S) { S.dd = 'st'; }), M('[data-b=stg1]'), C, F(function (S) { S.opps[1].st = 1; S.dd = ''; })] },
        { say: 'Para <b>Ganado</b> hay que estar En proceso, y pide el sub-estado.', acts: [M('[data-b=chst]'), C, F(function (S) { S.dd = 'st'; }), M('[data-b=stg3]'), C, F(function (S) { S.opps[1].st = 3; S.dd = 'sub'; }), M('[data-b=sub0]'), C, F(function (S) { S.opps[1].sub = 'Previaje'; S.dd = ''; })] }
      ] },
      { id: 'tareas', title: 'Tareas', steps: [
        { say: 'En la oportunidad, pestaña <b>Tareas</b>, escribí el título.', acts: [F(function (S) { S.tab = 1; S.toast = ''; }), M('[data-t="t.title"]'), C, T('t.title', 'Enviar cotización de Europa')] },
        { say: 'Elegí el <b>vencimiento</b> y guardá.', acts: [M('[data-b=due1]'), C, F(function (S) { S.t.dueI = 1; S.t.due = 'Mañana'; }), M('[data-b=savetask]'), C, F(function (S) { S.tasks.push({ title: S.t.title, due: S.t.due }); S.toast = 'Tarea guardada'; })] },
        { say: 'En <b>Mis tareas</b> aparecen agrupadas por urgencia.', acts: [F(function (S) { S.toast = ''; }), M('[data-n=tasks]'), C, F(function (S) { S.screen = 'tasks'; })] }
      ] },
      { id: 'clientes', title: 'Clientes', steps: [
        { say: 'En <b>Clientes</b> cargá nombre, apellido y teléfono.', acts: [M('[data-n=clients]'), C, F(function (S) { S.screen = 'clients'; }), M('[data-t="cl.n"]'), C, T('cl.n', 'Carlos'), M('[data-t="cl.a"]'), C, T('cl.a', 'Ruiz'), M('[data-t="cl.p"]'), C, T('cl.p', '11 5123-4567')] },
        { say: 'Tocá <b>Crear</b>: el cliente ya está en tu base.', acts: [M('[data-b=createcl]'), C, F(function (S) { S.clients.unshift({ n: S.cl.n, a: S.cl.a, p: S.cl.p }); S.toast = 'Cliente creado'; S.cl = { n: '', a: '', p: '' }; })] }
      ] },
      { id: 'itinerarios', title: 'Itinerarios', steps: [
        { say: 'Creá un <b>Nuevo itinerario</b> y subí los vouchers.', acts: [F(function (S) { S.toast = ''; }), M('[data-n=itins]'), C, F(function (S) { S.screen = 'itins'; }), M('[data-b=newit]'), C, F(function (S) { S.screen = 'itfile'; }), M('[data-b=vch]'), C, F(function (S) { S.vch = true; })] },
        { say: '<b>Guardá</b> y después tocá Continuar: nada se guarda solo.', acts: [M('[data-b=itsave]'), C, F(function (S) { S.itSaved = true; }), M('[data-b=itnext]'), C, F(function (S) { S.screen = 'itdes'; })] },
        { say: 'Elegí el <b>color y el diseño</b>, y publicalo.', acts: [M('[data-b=ic2]'), C, F(function (S) { S.icol = 2; }), M('[data-b=ds2]'), C, F(function (S) { S.ides = 2; }), M('[data-b=itpub]'), C, F(function (S) { S.pub = true; })] },
        { say: '<b>Copiá el enlace</b> y mandáselo a tu cliente.', acts: [M('.linkb'), C, F(function (S) { S.toast = 'Enlace copiado'; })] }
      ] },
      { id: 'grupos', title: 'Grupos', steps: [
        { say: 'Armá un <b>grupo</b>: nombre, clientes tildados y Confirmar.', acts: [F(function (S) { S.toast = ''; }), M('[data-n=groups]'), C, F(function (S) { S.screen = 'groups'; }), M('[data-t="g.name"]'), C, T('g.name', 'Viajeros a Europa'), M('[data-b=gp0]'), C, F(function (S) { S.g.pick[0] = true; }), M('[data-b=gp1]'), C, F(function (S) { S.g.pick[1] = true; }), M('[data-b=gconf]'), C, F(function (S) { S.groups.push({ n: S.g.name, c: 2 }); S.toast = 'Grupo creado'; })] }
      ] }
    ]
  };

  X.register('miweb', WEB); X.register('contenidos', CON); X.register('connect', CONNECT);
})();
