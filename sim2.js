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

  /* =============== MI WEB =============== */
  var WSEC = ['Identidad', 'Textos', 'Contacto', 'Footer'];
  function winit() {
    return { screen: 'dash', open: '', toast: '', sec: 0, published: false,
      w: { tpl: -1, logo: false, hero: false, col: 0, dark: 0, title: '', desc: '', tcol: 0, pos: 1, phrase: '', ic: [false, false, false, false], first: 0, ctP: false, ctM: false, phone: '', mail: '', social: '', fdes: -1, about: '', addr: '', lk: [false, false, false], flogo: false } };
  }
  function wprev(S) {
    var w = S.w, acc = COL[w.col], al = ['flex-start', 'center', 'flex-end'][w.pos], ta = ['left', 'center', 'right'][w.pos];
    var bg = w.hero ? 'linear-gradient(180deg,#4f9bf0,#b7dcff 70%,#e4f1ff)' : '#e5ebf7', ov = [0, .28, .52][w.dark];
    var tabs = ['Paquetes', 'Vuelos', 'Hoteles', 'Autos'], ord = tabs.slice(w.first).concat(tabs.slice(0, w.first));
    var ics = ['Seguro', 'Asistencia', 'Ofertas', 'Contacto'].filter(function (x, i) { return w.ic[i]; }).map(function (x) { return '<span class="wp-ic" style="color:' + acc + '">● ' + x + '</span>'; }).join('');
    var soc = w.social ? '<span class="wp-soc"><i></i><i></i><i></i></span>' : '';
    var ct = (w.ctP || w.ctM) ? '<div class="wp-ct">' + (w.ctP ? '☎ ' + esc(w.phone || '011 0000-0000') : '') + (w.ctM ? '  ✉ ' + esc(w.mail || 'hola@tuagencia.com') : '') + soc + '</div>' : '';
    var lks = ['Quiénes somos', 'Términos', 'Contacto'].filter(function (x, i) { return w.lk[i]; }).join(' · ');
    var ft = w.fdes < 0 ? '<div class="wp-ft off">Footer</div>' : '<div class="wp-ft ' + (w.fdes === 0 ? 'c' : 'd') + '"><div><b>Sobre nosotros</b><p>' + (esc(w.about) || '…') + '</p><small>' + esc(w.addr) + '</small></div><div><small>' + lks + '</small>' + (w.flogo ? '<span class="wp-fl"></span>' : '') + '</div></div>';
    return '<div class="wp wp-t' + Math.max(0, w.tpl) + '">' + ct + '<div class="wp-nav">' + (w.logo ? '<span class="wp-logo"><b>MI</b> Agencia</span>' : '<span class="wp-logo ph">Tu logo</span>') + '<span>Inicio</span><span>Paquetes</span><span>Contacto</span></div>' +
      '<div class="wp-hero" style="background:' + bg + '"><i class="wp-ov" style="background:rgba(8,18,45,' + ov + ')"></i><div class="wp-tx" style="align-items:' + al + ';text-align:' + ta + ';color:' + (w.tcol ? '#0A1B45' : '#fff') + '"><h4>' + (esc(w.title) || 'Tu título acá') + '</h4><p>' + (esc(w.desc) || 'Una descripción breve de tu agencia.') + '</p></div>' +
      '<div class="wp-box"><div class="wp-tabs">' + ord.map(function (t, i) { return '<span class="' + (i === 0 ? 'on" style="background:' + acc : '') + '">' + t + '</span>'; }).join('') + '</div><div class="wp-in">' + (esc(w.phrase) || '¿A dónde querés viajar?') + '<b style="background:' + acc + '">Buscar</b></div><div class="wp-ics">' + ics + '</div></div></div>' + ft + '</div>';
  }
  var WEB = {
    hn: 700, hd: 560,
    initial: winit,
    nav: function (S) { return mkNav(S, [{ id: 'dash', label: 'Inicio' }, { id: 'a', label: 'Acuerdos' }, { id: 'sitio', label: 'Sitio web', subs: [{ id: 'custom', label: 'Personalizar', on: ['custom'] }, { id: 'c2', label: 'Contenidos', on: [] }] }, { id: 'b', label: 'Marketing' }, { id: 'c', label: 'Consultas' }]); },
    live: live(wprev),
    screens: {
      dash: function () { return '<h2>Inicio</h2><p class="hint">Abrí <b>Sitio web</b> en el menú para editar tu web.</p><div class="cards2"><div class="newsc"><div class="nimg a"></div><b>Activá tu web en 24 hs</b><small>Novedades</small></div><div class="newsc"><div class="nimg b"></div><b>Nuevo editor de contenidos</b><small>Noticias</small></div></div>'; },
      custom: function (S) {
        var w = S.w, pills = '<div class="pills">' + WSEC.map(function (n, i) { return '<span class="pl' + (S.sec === i ? ' on' : '') + '" data-b="sec' + i + '">' + n + '</span>'; }).join('') + '</div>', f = '';
        if (S.sec === 0) {
          f = '<div class="lbl">Template</div>' + oc(['Clásico', 'Moderno', 'Visual'], w.tpl, 'tpl') +
            '<div class="up" data-b="logo"><b>' + (w.logo ? '✓ logo-agencia.png' : 'Cargar logo (PNG)') + '</b></div>' +
            '<div class="up" data-b="hero"><b>' + (w.hero ? '✓ imagen-principal.jpg' : 'Imagen principal') + '</b><small>Se ve en escritorio y celular</small></div>' +
            '<div class="lbl">Color del buscador</div>' + sw(w.col, 'sw') +
            '<div class="lbl">Fondo de la imagen</div><div class="dark" data-b="dark"><i style="left:' + (w.dark * 46) + '%"></i></div>';
        } else if (S.sec === 1) {
          f = inp(S, 'w.title', 'w.title', 'Título', 'full') + inp(S, 'w.desc', 'w.desc', 'Descripción', 'full') +
            '<div class="lbl">Color del texto</div>' + oc(['Blanco', 'Azul oscuro'], w.tcol, 'tc') +
            '<div class="lbl">Ubicación del texto</div>' + oc(['Izquierda', 'Centro', 'Derecha'], w.pos, 'pos') +
            inp(S, 'w.phrase', 'w.phrase', 'Frase del buscador', 'full') +
            ['Seguro', 'Asistencia', 'Ofertas', 'Contacto'].map(function (n, i) { return tg(w.ic[i], 'Ícono ' + n, 'ic' + i); }).join('') +
            '<div class="lbl">Buscador que se muestra primero</div>' + oc(['Paquetes', 'Vuelos', 'Hoteles', 'Autos'], w.first, 'first');
        } else if (S.sec === 2) {
          f = tg(w.ctP, 'Mostrar teléfono', 'ctp') + inp(S, 'w.phone', 'w.phone', 'Teléfono', 'full') + tg(w.ctM, 'Mostrar mail', 'ctm') + inp(S, 'w.mail', 'w.mail', 'Mail de contacto', 'full') +
            inp(S, 'w.social', 'w.social', 'URL de Instagram', 'full');
        } else {
          f = '<div class="lbl">Diseño del footer</div>' + oc(['Institucional', 'Estándar'], w.fdes, 'fd') + inp(S, 'w.about', 'w.about', 'Sobre nosotros', 'full') + inp(S, 'w.addr', 'w.addr', 'Dirección y horario', 'full') +
            ['Quiénes somos', 'Términos', 'Contacto'].map(function (n, i) { return tg(w.lk[i], 'Enlace: ' + n, 'lk' + i); }).join('') + tg(w.flogo, 'Agregar logos relacionados', 'flogo') +
            '<button class="btn green" data-b="publish">' + (S.published ? '✓ Publicada' : 'Publicar') + '</button>';
        }
        return '<h2>Personalizar tu web</h2>' + pills + '<div class="two"><div class="fl">' + f + '</div><div class="pv-host">' + wprev(S) + '</div></div>';
      }
    },
    chapters: [
      { id: 'ingreso', title: 'Entrar', steps: [
        { say: 'En el menú entrá a <b>Sitio web › Personalizar</b>.', acts: [M('[data-n=sitio]'), C, F(function (S) { S.open = 'sitio'; }), M('[data-n=custom]'), C, F(function (S) { S.screen = 'custom'; S.sec = 0; })] }
      ] },
      { id: 'identidad', title: 'Identidad', steps: [
        { say: 'Elegí tu <b>template</b>: es el formato de tu sitio.', acts: [M('[data-b=tpl1]'), C, F(function (S) { S.w.tpl = 1; })] },
        { say: 'Cargá tu <b>logo</b> en PNG y la <b>imagen principal</b>.', acts: [M('[data-b=logo]'), C, F(function (S) { S.w.logo = true; }), M('[data-b=hero]'), C, F(function (S) { S.w.hero = true; })] },
        { say: 'Elegí el <b>color del buscador</b> y oscurecé el fondo con la barra.', acts: [M('[data-b=sw1]'), C, F(function (S) { S.w.col = 1; }), M('[data-b=dark]'), C, F(function (S) { S.w.dark = 1; })] }
      ] },
      { id: 'textos', title: 'Textos', steps: [
        { say: 'Escribí el <b>título</b> y la descripción sobre la imagen.', acts: [F(function (S) { S.sec = 1; }), M('[data-t="w.title"]'), C, T('w.title', 'Viajá distinto'), M('[data-t="w.desc"]'), C, T('w.desc', 'Armamos tu viaje a medida')] },
        { say: 'Elegí <b>dónde va el texto</b>: izquierda, centro o derecha.', acts: [M('[data-b=pos0]'), C, F(function (S) { S.w.pos = 0; })] },
        { say: 'Sumá una <b>frase</b> al buscador y tildá los íconos que quieras.', acts: [M('[data-t="w.phrase"]'), C, T('w.phrase', '¿Dónde te llevamos?'), M('[data-b=ic0]'), C, F(function (S) { S.w.ic[0] = true; }), M('[data-b=ic2]'), C, F(function (S) { S.w.ic[2] = true; })] },
        { say: 'Elegí qué <b>buscador sale primero</b>.', acts: [M('[data-b=first1]'), C, F(function (S) { S.w.first = 1; })] }
      ] },
      { id: 'contacto', title: 'Contacto', steps: [
        { say: 'Activá <b>teléfono y mail</b> y cargá tus datos.', acts: [F(function (S) { S.sec = 2; }), M('[data-b=ctp]'), C, F(function (S) { S.w.ctP = true; }), M('[data-t="w.phone"]'), C, T('w.phone', '011 4555-1234'), M('[data-b=ctm]'), C, F(function (S) { S.w.ctM = true; }), M('[data-t="w.mail"]'), C, T('w.mail', 'hola@miagencia.com')] },
        { say: 'Pegá la <b>URL de tus redes</b>: aparecen con su ícono.', acts: [M('[data-t="w.social"]'), C, T('w.social', 'instagram.com/miagencia')] }
      ] },
      { id: 'footer', title: 'Footer y publicar', steps: [
        { say: 'Elegí el <b>diseño del footer</b>.', acts: [F(function (S) { S.sec = 3; }), M('[data-b=fd0]'), C, F(function (S) { S.w.fdes = 0; })] },
        { say: 'Contá <b>quiénes son</b>, sumá dirección, enlaces y logos.', acts: [M('[data-t="w.about"]'), C, T('w.about', 'Agencia familiar desde 2009'), M('[data-t="w.addr"]'), C, T('w.addr', 'Lun a Vie 10 a 18 h'), M('[data-b=lk0]'), C, F(function (S) { S.w.lk[0] = true; }), M('[data-b=lk2]'), C, F(function (S) { S.w.lk[2] = true; }), M('[data-b=flogo]'), C, F(function (S) { S.w.flogo = true; })] },
        { say: 'Revisá la vista previa y tocá <b>Publicar</b>.', acts: [M('[data-b=publish]'), C, F(function (S) { S.published = true; S.toast = '¡Tu web ya está activa!'; })] }
      ] }
    ]
  };

  /* =============== CONTENIDOS =============== */
  var TYPES = ['Cifras de impacto', 'Historia con acciones', 'Zig-zag imagen y texto', 'Banner de impacto', 'Equipo', 'Testimonios', 'Grilla de servicios', 'Preguntas frecuentes', 'Galería', 'Valores con íconos', 'Llamado destacado', 'Portada editorial', 'Destino destacado', 'Mapa de destinos'];
  function cinit() { return { screen: 'dash', open: '', toast: '', k: { name: '', desc: '', acc: 0, anim: true, vis: false, type: -1, pre: false, mob: false, ex: false } }; }
  function cprev(S) {
    var k = S.k, a = COL[k.acc], t = k.type, ex = k.ex;
    if (t < 0) return '<div class="cp empty">Elegí un tipo de contenido para ver cómo queda.</div>';
    var body;
    if (!ex && !k.pre) body = '<div class="cp-ph"><i></i><i></i><i></i></div><small>Tocá “Usar contenido de ejemplo” para rellenar.</small>';
    else if (t === 0) body = '<div class="cp-stats">' + [['15+', 'años'], ['4.200', 'viajeros'], ['38', 'destinos']].map(function (x) { return '<div><b style="color:' + a + '">' + x[0] + '</b><span>' + x[1] + '</span></div>'; }).join('') + '</div>';
    else if (t === 7) body = '<div class="cp-faq">' + ['¿Cómo reservo?', '¿Qué formas de pago hay?', '¿Puedo cambiar mi viaje?'].map(function (q, i) { return '<div class="' + (i === 0 ? 'open' : '') + '"><b>' + q + '</b>' + (i === 0 ? '<p>Escribinos y armamos tu propuesta en el día.</p>' : '') + '</div>'; }).join('') + '</div>';
    else if (t === 5) body = '<div class="cp-q"><p>“Nos armaron el viaje soñado, sin una sola preocupación.”</p><b style="color:' + a + '">Laura y Martín</b><span class="dots"><i class="on"></i><i></i><i></i></span></div>';
    else if (t === 4) body = '<div class="cp-team">' + [['Sofía', 'Directora'], ['Mateo', 'Asesor'], ['Lucía', 'Ventas']].map(function (x) { return '<div><i style="background:' + a + '"></i><b>' + x[0] + '</b><span>' + x[1] + '</span></div>'; }).join('') + '</div>';
    else if (t === 12) body = '<div class="cp-dest"><div class="cp-img"></div><div><b>Bariloche</b><span>7 noches · USD 1.290</span><em style="background:' + a + '">Ver viaje</em></div></div>';
    else body = '<div class="cp-gen"><div class="cp-img"></div><div><b>' + TYPES[t] + '</b><span>Contenido de ejemplo</span><em style="background:' + a + '">Ver más</em></div></div>';
    return '<div class="cp' + (k.mob ? ' mob' : '') + (k.anim ? ' anim' : '') + '"><div class="cp-bar">' + (k.mob ? 'Móvil' : 'Escritorio') + '</div>' + body + '</div>';
  }
  var CON = {
    hn: 720,
    initial: cinit,
    nav: function (S) { return mkNav(S, [{ id: 'dash', label: 'Inicio' }, { id: 'a', label: 'Acuerdos' }, { id: 'sitio', label: 'Sitio web', subs: [{ id: 'p', label: 'Personalizar', on: [] }, { id: 'list', label: 'Contenidos', on: ['list', 'edit'] }] }, { id: 'b', label: 'Marketing' }, { id: 'c', label: 'Consultas' }]); },
    live: live(cprev),
    screens: {
      dash: function () { return '<h2>Inicio</h2><p class="hint">Abrí <b>Sitio web › Contenidos</b> para crear secciones para tu web.</p><div class="cards2"><div class="newsc"><div class="nimg a"></div><b>14 tipos de contenido</b><small>Novedades</small></div><div class="newsc"><div class="nimg b"></div><b>Previsualizá en móvil</b><small>Novedades</small></div></div>'; },
      list: function () { return '<h2>Contenidos</h2><button class="btn" data-b="newc">+ Nuevo contenido</button><table class="tb"><thead><tr><th>Nombre</th><th>Tipo</th><th>Visible</th></tr></thead><tbody><tr><td colspan="3" style="color:#7a86a3;padding:16px">Todavía no tenés contenidos. Creá el primero.</td></tr></tbody></table>'; },
      edit: function (S) {
        var k = S.k, tp = TYPES.map(function (n, i) { return '<span class="oc sm' + (k.type === i ? ' on' : '') + '" data-b="ty' + i + '">' + n + '</span>'; }).join('');
        return '<h2>' + (k.name ? esc(k.name) : 'Nuevo contenido') + '</h2><div class="pills"><span class="pl' + (!k.pre ? ' on' : '') + '" data-b="ed">Editor</span><span class="pl' + (k.pre ? ' on' : '') + '" data-b="pre">Vista previa</span><span class="pl' + (!k.mob ? ' on' : '') + '" data-b="desk">Escritorio</span><span class="pl' + (k.mob ? ' on' : '') + '" data-b="mob">Móvil</span></div>' +
          '<div class="two"><div class="fl">' + inp(S, 'k.name', 'k.name', 'Nombre (uso interno)', 'full') + inp(S, 'k.desc', 'k.desc', 'Descripción (uso interno)', 'full') +
          '<div class="lbl">Color de acento</div>' + sw(k.acc, 'ac') + tg(k.anim, 'Animaciones', 'anim') + tg(k.vis, 'Visible en mi web', 'vis') +
          '<div class="lbl">Tipo de contenido</div><div class="ocs wrap">' + tp + '</div><button class="btn" data-b="exm">Usar contenido de ejemplo</button></div><div class="pv-host">' + cprev(S) + '</div></div>';
      }
    },
    chapters: [
      { id: 'editor', title: 'El editor', steps: [
        { say: 'Entrá a <b>Sitio web › Contenidos</b> y tocá Nuevo contenido.', acts: [M('[data-n=sitio]'), C, F(function (S) { S.open = 'sitio'; }), M('[data-n=list]'), C, F(function (S) { S.screen = 'list'; }), M('[data-b=newc]'), C, F(function (S) { S.screen = 'edit'; })] },
        { say: 'Poné un <b>nombre y una descripción</b>: son solo de uso interno.', acts: [M('[data-t="k.name"]'), C, T('k.name', 'Nuestra experiencia'), M('[data-t="k.desc"]'), C, T('k.desc', 'Números de la agencia')] },
        { say: 'Elegí el <b>color de acento</b> y activá la visibilidad en tu web.', acts: [M('[data-b=ac2]'), C, F(function (S) { S.k.acc = 2; }), M('[data-b=vis]'), C, F(function (S) { S.k.vis = true; })] },
        { say: 'Elegí el <b>tipo de contenido</b> que más te guste.', acts: [M('[data-b=ty0]'), C, F(function (S) { S.k.type = 0; })] },
        { say: 'Con <b>Usar contenido de ejemplo</b> se rellena solo.', acts: [M('[data-b=exm]'), C, F(function (S) { S.k.ex = true; })] },
        { say: 'Cambiá a <b>Vista previa</b> y mirá cómo queda en el celular.', acts: [M('[data-b=pre]'), C, F(function (S) { S.k.pre = true; }), M('[data-b=mob]'), C, F(function (S) { S.k.mob = true; })] }
      ] },
      { id: 'tipos', title: 'Los 14 tipos', steps: [
        { say: '<b>Preguntas frecuentes</b>: las respuestas se despliegan al tocar.', acts: [F(function (S) { S.k.pre = false; S.k.mob = false; S.k.ex = true; }), M('[data-b=ty7]'), C, F(function (S) { S.k.type = 7; })] },
        { say: '<b>Testimonios</b>: un carrusel con lo que dicen tus viajeros.', acts: [M('[data-b=ty5]'), C, F(function (S) { S.k.type = 5; })] },
        { say: '<b>Equipo</b>: fotos y cargos de quienes te atienden.', acts: [M('[data-b=ty4]'), C, F(function (S) { S.k.type = 4; })] },
        { say: '<b>Destino destacado</b>: duración, precio y un botón.', acts: [M('[data-b=ty12]'), C, F(function (S) { S.k.type = 12; })] }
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
