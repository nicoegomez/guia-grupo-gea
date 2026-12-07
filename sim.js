/* Simulador interactivo de la intranet — Guía Grupo GEA.
   Réplica animada de las pantallas reales: un cursor hace el recorrido
   (o lo hace la agencia en modo "Hacelo vos"). Sin dependencias. */
(function () {
  'use strict';

  var CANCEL = { cancel: true };
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

  var TAGCOL = ['#2554C7', '#F5A623', '#16A34A', '#DC2626'];
  var P = function (d) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + d + '</svg>'; };
  var ICON = {
    asist: P('<rect x="4" y="7" width="16" height="13" rx="3"/><path d="M9 7V5h6v2M12 11v5M9.5 13.5h5"/>'),
    comida: P('<path d="M7 3v8M5 3v5a2 2 0 004 0V3M7 11v10M17 3c-2 2-2 6 0 8v10"/>'),
    desay: P('<path d="M5 9h11v6a4 4 0 01-4 4H9a4 4 0 01-4-4zM16 10h2a2 2 0 010 4h-2M9 3c0 1.5 1 1.5 1 3M13 3c0 1.5 1 1.5 1 3"/>'),
    aloj: P('<path d="M3 18V8M3 14h18v4M21 14v-2a3 3 0 00-3-3h-7v5"/><circle cx="7" cy="11" r="1.6"/>'),
    trasl: P('<rect x="4" y="4" width="16" height="13" rx="2"/><path d="M4 12h16M8 20v-3M16 20v-3"/>'),
    vuelo: P('<path d="M2 13l8-1-3-8h2l6 8 6-1c1 0 1.5 1 0 1.5l-6 1.5-5 7H8l1-7-7-1z"/>'),
    activ: P('<path d="M3 9a2 2 0 002-2h14a2 2 0 002 2v2a2 2 0 000 4v2a2 2 0 00-2 2H5a2 2 0 00-2-2v-2a2 2 0 000-4zM14 7v10"/>'),
    beb: P('<path d="M4 4h16l-8 9zM12 13v7M8 20h8M17 4l3-2"/>'),
    equip: P('<rect x="5" y="7" width="14" height="14" rx="3"/><path d="M9 7V4h6v3M9 11v6M15 11v6"/>'),
    grupal: P('<circle cx="8" cy="8" r="2.5"/><circle cx="16" cy="8" r="2.5"/><path d="M3 19c0-3 2-5 5-5s5 2 5 5M13 15c1-.7 2-1 3-1 3 0 5 2 5 5"/>'),
    cruc: P('<path d="M3 15l2 4h14l2-4zM6 15V9h12v6M9 9V6h6v3M2 21c2 1 3 1 5 0s3-1 5 0 3 1 5 0 3-1 5 0"/>'),
    acomp: P('<circle cx="9" cy="6" r="2.5"/><path d="M4 20c0-4 2-7 5-7s5 3 5 7M15 4v7M15 4l5 1.5-5 1.5"/>')
  };
  var ICONKEYS = ['asist', 'comida', 'desay', 'aloj', 'trasl', 'vuelo', 'activ', 'beb', 'equip', 'grupal', 'cruc', 'acomp'];
  var ICONLBL = { asist: 'Asistencia', comida: 'Comidas', desay: 'Desayuno', aloj: 'Alojamiento', trasl: 'Traslados', vuelo: 'Vuelos', activ: 'Actividades', beb: 'Bebidas', equip: 'Equipaje', grupal: 'Salida grupal', cruc: 'Crucero', acomp: 'Grupal acompañada' };
  var TPLS = ['Plantilla 1 · Formato ficha clásica', 'Plantilla 2 · Formato vertical inmersivo', 'Plantilla 3 · Formato horizontal promocional'];
  var GRADS = ['Sin degradé', 'Suave', 'Medio', 'Intenso'];
  var NAVICO = {
    home: P('<path d="M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10"/>'),
    hand: P('<path d="M2 12l5-5 4 2 3-2 6 5M5 10l5 6c1 1 2 1 3 0l1-1M8 18c1 1 2 1 3 0M3 14l3 3"/>'),
    doc: P('<path d="M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h7"/>'),
    cap: P('<path d="M2 9l10-5 10 5-10 5zM6 11v5c3 2 9 2 12 0v-5"/>'),
    bulb: P('<path d="M9 18h6M10 21h4M12 3a6 6 0 00-4 10c1 1 1 2 1 3h6c0-1 0-2 1-3a6 6 0 00-4-10z"/>'),
    mega: P('<path d="M3 10v4h3l8 4V6L6 10zM17 9c2 1 2 5 0 6"/>'),
    store: P('<path d="M4 9l1-5h14l1 5M5 9v11h14V9M10 20v-5h4v5M4 9c0 2 4 2 4 0 0 2 4 2 4 0 0 2 4 2 4 0 0 2 4 2 4 0"/>'),
    gear: P('<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/>'),
    web: P('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 9h18M6 7h.01M9 7h.01M7 13h6"/>'),
    chat: P('<path d="M4 4h16v12H9l-5 4z"/>')
  };

  var PIN = '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="#2e9e5b" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-6-5.5-6-10a6 6 0 0112 0c0 4.5-6 10-6 10z"/><circle cx="12" cy="11" r="2"/></svg>';
  var FMTS = ['2-banner-ancho-total', 'banner-simple-ancho-total', 'carrusel-4-elementos', 'carrusel-3-elementos', 'galeria-ofertas', 'banner-hover-x4', 'video'];
  var SECS = ['Brasil', 'Cruceros', 'Caribe', 'Deportes y Eventos', 'Salidas Grupales', 'Grupales Internacional', 'Europa', 'Estados Unidos'];
  function locmodal(S) {
    if (S.loc < 0) return '';
    var rows = (S.lrows[S.loc] || []).map(function (r, i) {
      return '<tr><td>' + (7 + i) + '</td><td>' + r[0] + '</td><td>' + r[1] + '</td><td><span class="tgl on"><i></i></span></td><td class="act"><i class="r"></i></td></tr>';
    }).join('');
    var okf = !!S.lf, oks = !!S.ls;
    return '<div class="mdl"><div class="mbx"><b class="mt">' + esc(S.cats[S.loc].n) + '</b><i class="mx">×</i>' +
      '<span class="lb">FORMATO (VER FORMATO) *</span><div class="sel" data-b="lfmt"><span class="' + (okf ? 'v' : '') + '">' + (S.lf || 'Seleccione un Formato') + '</span><i>⌄</i></div>' +
      (S.ld === 'f' ? '<div class="dd">' + FMTS.map(function (f, i) { return '<div class="opt" data-b="lf' + i + '">' + f + '</div>'; }).join('') + '</div>' : '') +
      '<span class="lb">SECCIÓN</span><div class="sel' + (okf ? '' : ' dis') + '" data-b="lsec"><span class="' + (oks ? 'v' : '') + '">' + (S.ls || 'Seleccione una Sección') + '</span><i>⌄</i></div>' +
      (S.ld === 's' ? '<div class="dd">' + SECS.map(function (f, i) { return '<div class="opt" data-b="ls' + i + '">' + f + '</div>'; }).join('') + '</div>' : '') +
      '<div class="tbw"><table class="tb"><thead><tr><th>ID</th><th>Formato</th><th>Sección</th><th>Visible en home</th><th>Acciones</th></tr></thead><tbody>' + rows + '</tbody></table></div>' +
      '<div class="rowb"><span class="btn' + (okf && oks ? '' : ' dis') + '" data-b="lsave">Guardar</span><span class="btn out">Cancelar</span></div></div></div>';
  }

  function initial() {
    return {
      screen: 'dash', menu: false, sitio: false, dd: false, toast: '', justAdded: false,
      cats: [
        { n: 'Descubrí Europa', d: 'Circuitos clásicos', o: '3', on: true, df: true },
        { n: 'Playas soñadas', d: 'Caribe y Brasil', o: '4', on: true, df: true }
      ],
      c: { n: '', d: '', o: '', on: false },
      loc: -1, lf: '', ls: '', ld: '', lrows: [],
      cat: '', tpl: -1, grad: 0,
      b: { title: '', tg0: '', tg1: '', tg2: '', tbg: '#2554C7', tfg: '#FFFFFF', bl0: '', bl1: '', price: '', pdesc: '', detail: '', from: '03/12/2026', to: '', order: '', img: false, icons: [], icol: '#2554C7', fill: false, desc: '' },
      nums: false, saved: false, published: false, cdone: false
    };
  }

  /* ---------- Piezas de la intranet (medidas y colores relevados de la intranet real) ---------- */
  var MENU = [
    ['dash', 'Inicio', 'home'], ['x1', 'Acuerdos', 'hand', 1], ['x2', 'Administración Grupo GEA', 'doc', 1], ['x3', 'Administración Travel GEA', 'doc', 1],
    ['x4', 'Capacitación', 'cap', 1], ['x5', 'Marketing', 'bulb'], ['x6', 'Novedades', 'mega', 1], ['x7', 'Agencia', 'store', 1], ['x8', 'Configuración', 'gear', 1]
  ];
  function nav(S) {
    var h = '<div class="sim-nav">';
    MENU.forEach(function (m) {
      h += '<div class="n-it' + (S.screen === m[0] ? ' on' : '') + '" data-n="' + m[0] + '"><span class="n-ico">' + NAVICO[m[2]] + '</span><span class="n-l">' + m[1] + '</span>' + (m[3] ? '<span class="n-ar">›</span>' : (S.screen === m[0] ? '<span class="n-dot"></span>' : '')) + '</div>';
    });
    var inSite = S.screen === 'cats' || S.screen === 'create' || S.screen === 'content';
    h += '<div class="n-it' + (S.sitio ? ' open' : '') + (inSite && !S.sitio ? ' on' : '') + '" data-n="sitio"><span class="n-ico">' + NAVICO.web + '</span><span class="n-l">Sitio Web</span><span class="n-ar">' + (S.sitio ? '⌄' : '›') + '</span></div>';
    if (S.sitio) {
      h += '<div class="n-sub">' +
        '<div class="n-s">Secciones</div>' +
        '<div class="n-s' + (S.screen === 'cats' ? ' on' : '') + '" data-n="cats">Categorías</div>' +
        '<div class="n-s' + (S.screen === 'create' || S.screen === 'content' ? ' on' : '') + '" data-n="create"><span>Editor de banners</span><i class="n-new">NUEVO</i></div>' +
        '<div class="n-s">Listado de banners</div><div class="n-s">Menú</div><div class="n-s">Fee de aéreos</div></div>';
    }
    h += '<div class="n-it" data-n="x9"><span class="n-ico">' + NAVICO.chat + '</span><span class="n-l">Consultas</span></div></div>';
    return h;
  }

  function head(S) {
    return '<div class="sim-head"><button class="burger" data-n="burger" aria-hidden="true" tabindex="-1"><svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button><span class="logo" aria-hidden="true"></span><span class="hd-sp"></span>' +
      '<span class="hd-user" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="12" cy="9" r="3.5"/><path d="M5 20c1-4 4-6 7-6s6 2 7 6"/></svg></span><span class="pill">Ejecutivo</span><span class="hd-out" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M10 4H5v16h5M14 8l4 4-4 4M18 12H9"/></svg></span></div>';
  }

  function pv(S) {
    var b = S.b, t = S.tpl < 0 ? 0 : S.tpl;
    var n = function (k) { return S.nums ? '<i class="num">' + k + '</i>' : ''; };
    var tags = [0, 1, 2].map(function (i) {
      return b['tg' + i] ? '<span class="pv-tag" style="background:' + b.tbg + ';color:' + b.tfg + '">' + esc(b['tg' + i]) + '</span>' : '';
    }).join('');
    var bl = [0, 1].map(function (i) { return b['bl' + i] ? '<li>' + esc(b['bl' + i]) + '</li>' : ''; }).join('');
    var icons = b.icons.map(function (k) {
      return '<span class="pv-ic' + (b.fill ? ' f' : '') + '" style="' + (b.fill ? 'background:' + b.icol + ';color:#fff;border-color:' + b.icol : 'color:' + b.icol + ';border-color:' + b.icol) + '">' + ICON[k] + '</span>';
    }).join('');
    var vig = b.to ? '<small class="pv-vig">Vigencia ' + esc(b.from) + ' al ' + esc(b.to) + '</small>' : '';
    var price = b.price ? '<div class="pv-price"><b>' + esc(b.price) + '</b><span>' + esc(b.pdesc) + '</span></div>' + (b.detail ? '<small class="pv-vig">' + esc(b.detail) + '</small>' : '') : '';
    var gr = S.grad ? '<i class="grad" style="opacity:' + [0, .45, .75, 1][S.grad] + '"></i>' : '';
    var img = '<div class="pv-img' + (b.img ? ' has' : '') + '">' + (b.img ? '<i class="sun"></i><i class="hill"></i>' : '<em>Sin imagen</em>') + (b.img ? gr : '') + n(3) + '</div>';
    return '<div class="pv pv-t' + t + '">' + img +
      '<div class="pv-body">' + '<div class="pv-tags">' + tags + n(2) + '</div>' +
      '<h4 class="pv-title">' + (esc(b.title) || '<span class="ph">Título del paquete</span>') + n(1) + '</h4>' +
      '<ul class="pv-bl">' + bl + '</ul>' + (icons ? '<div class="pv-ics">' + icons + '</div>' : '') + price + vig + '</div></div>';
  }

  function getv(S, path) { var p = path.split('.'); return S[p[0]][p[1]] == null ? '' : S[p[0]][p[1]]; }
  function setv(S, path, val) { var p = path.split('.'); S[p[0]][p[1]] = val; }
  function inp(S, id, path, ph, extra) {
    var v = getv(S, path);
    return '<label class="f ' + (extra || '') + '"><span>' + ph + '</span><input data-t="' + id + '" readonly tabindex="-1" value="' + esc(v) + '" placeholder="' + ph + '"></label>';
  }
  function chkbox(on, label, b) { return '<span class="chk" data-b="' + b + '"><span class="cb' + (on ? ' on' : '') + '">' + (on ? '✓' : '') + '</span>' + label + '</span>'; }

  var SCREENS = {
    dash: function (S) {
      return '<div class="ttl"><h2>Inicio</h2><span class="btn out">Ver más noticias →</span></div>' +
        '<div class="newsbig"><div class="nimg a"><b>Importante</b><small>Actualizamos la seguridad de tus accesos</small></div><div class="ntx"><small>¡NOVEDAD!</small><b>Ya se encuentra activo el doble factor de autenticación exclusivamente a través de apps autenticadoras</b><small>Noticias</small></div></div>' +
        '<div class="cards2"><div class="newsc"><div class="nimg b"></div><b>Activá tu web en 24 hs</b><small>Novedades</small></div><div class="newsc"><div class="nimg c"></div><b>Gestioná los Fees Aéreos de tu web</b><small>Novedades</small></div></div>';
    },
    cats: function (S) {
      var rows = S.cats.map(function (c, i) {
        var last = i === S.cats.length - 1 && S.justAdded;
        return '<tr class="' + (last ? 'new' : '') + '"><td>' + (701 + i * 112) + '</td><td><b>' + esc(c.n) + '</b></td><td>' + esc(c.d || '—') + '</td><td>' + (c.on ? 'SI' : 'NO') + '</td><td>' + (c.df ? 'SI' : 'NO') + '</td><td>NO</td><td>' + esc(c.o) + '</td><td>' + (last ? '03-12-2026' : '13-06-2024') + '</td><td>—</td>' +
          '<td class="act"><i class="g pin" data-b="pin' + i + '" aria-hidden="true">' + PIN + '</i><span class="sl">Secciones Landing</span><i class="b"></i><i class="r"></i></td></tr>';
      }).join('');
      return locmodal(S) + '<div class="ttl"><h2>Categoría</h2></div><div class="pills"><span class="pl on">Categoría</span><span class="pl">Desactivar categorías</span></div>' +
        '<div class="bar">' + inp(S, 'c.n', 'c.n', 'Nombre', 'w2') + inp(S, 'c.d', 'c.d', 'Descripción', 'w3') + inp(S, 'c.o', 'c.o', 'Orden', 'w1') +
        '<span class="datebx">03/12/2026 <i>-</i> Fin</span>' + chkbox(S.c.on, 'active', 'activo') + chkbox(false, 'Es Default', 'x') + chkbox(false, 'Bloquear', 'y') +
        '<button class="round" data-b="savecat" tabindex="-1" aria-label="Guardar"><svg viewBox="0 0 24 24"><path d="M5 4h11l3 3v13H5zM8 4v5h7V4M8 20v-6h8v6"/></svg></button></div>' +
        '<div class="tbw"><table class="tb"><thead><tr><th>ID</th><th>Nombre</th><th>Descripción</th><th>Activo</th><th>Default</th><th>Bloqueado</th><th>Orden</th><th>Fecha inicio</th><th>Fecha fin</th><th>Acciones</th></tr></thead><tbody>' + rows + '</tbody></table></div>';
    },
    create: function (S) {
      var b = S.b, has = !!S.cat, ready = has && S.tpl >= 0 && b.img;
      var step = !has ? 1 : (S.tpl < 0 ? 2 : 3);
      var dot = function (k, l) { return '<span class="st' + (step === k ? ' on' : '') + '"><i>' + k + '</i>' + l + '</span>'; };
      var opts = S.cats.map(function (c, i) { return '<div class="opt" data-b="opt' + i + '">' + esc(c.n) + '</div>'; }).join('');
      var ics = ICONKEYS.map(function (k) { return '<span class="icd' + (b.icons.indexOf(k) > -1 ? ' on' : '') + '" data-b="ic-' + k + '">' + ICON[k] + '<em>' + ICONLBL[k] + '</em></span>'; }).join('');
      var tpl = TPLS.map(function (t, i) { return '<div class="tplc' + (S.tpl === i ? ' on' : '') + '" data-b="tpl' + i + '"><div class="wire w' + i + '"><i></i><i></i><i></i></div><b>' + t + '</b></div>'; }).join('');
      return '<div class="crumb">‹ Listado de banners</div><div class="ttl"><h2>Nueva publicación</h2><span class="btn out">Limpiar</span></div>' +
        '<p class="sub">Primero seleccioná la categoría, completá los datos y luego elegí una plantilla con previsualización en tiempo real.</p>' +
        '<div class="stepper">' + dot(1, 'Categoría') + dot(2, 'Datos') + dot(3, 'Plantilla') + '</div>' +
        '<section class="card"><h3>1. Seleccioná la categoría</h3><span class="lb">Categoría *</span>' +
        '<div class="sel" data-b="select"><span class="' + (has ? 'v' : '') + '">' + (esc(S.cat) || 'Seleccione una Categoría') + '</span><i>⌄</i></div>' + (S.dd ? '<div class="dd">' + opts + '</div>' : '') +
        '<small class="ht">Al seleccionar una categoría se habilitan la carga de datos y la elección de plantilla.</small></section>' +
        '<section class="card' + (has ? '' : ' lock') + '"><h3>2. Cargá los datos</h3>' +
        '<div class="g1"><div class="lh"><span class="lb">Título</span><span class="nm">☐ No mostrar en la imagen</span></div><input data-t="b.title" readonly tabindex="-1" value="' + esc(b.title) + '" placeholder="Título"></div>' +
        '<small class="ht">El check permite ocultar el título en la imagen del banner.</small>' +
        '<div class="g3">' + [0, 1, 2].map(function (i) { return '<div><div class="lh"><span class="lb">Tag ' + (i + 1) + '</span><span class="nm">☐ No mostrar en la imagen</span></div><input data-t="b.tg' + i + '" readonly tabindex="-1" value="' + esc(b['tg' + i]) + '" placeholder="Tag ' + (i + 1) + '"></div>'; }).join('') + '</div>' +
        '<small class="ht">Los tags se muestran cuando tienen información.</small>' +
        '<div class="panel"><div><span class="lb">Color de fondo de los tags</span><div class="cl"><i style="background:' + b.tbg + '"></i><span class="hex">' + b.tbg + '</span></div></div><div><span class="lb">Color de letra de los tags</span><div class="cl"><i style="background:' + b.tfg + ';border:1px solid #9aa6c2"></i><span class="hex">' + b.tfg + '</span></div></div></div>' +
        '<div class="g2">' + inp(S, 'b.bl0', 'b.bl0', 'Bullet 1 / beneficio') + inp(S, 'b.bl1', 'b.bl1', 'Bullet 2 / beneficio') + '</div>' +
        '<div class="g2">' + inp(S, 'b.price', 'b.price', 'Precio') + inp(S, 'b.pdesc', 'b.pdesc', 'Descripción del precio') + '</div>' +
        '<div class="g3b">' + inp(S, 'b.detail', 'b.detail', 'Detalle complementario del precio') + '<label class="f"><span>Vigencia</span><span class="datebx">' + esc(b.from) + ' <i>-</i> <b data-t="b.to" class="tt">' + (esc(b.to) || 'Fecha fin') + '</b></span></label>' + inp(S, 'b.order', 'b.order', 'Orden') + '</div>' +
        '<span class="lb">Imagen principal *</span><div class="imgrow"><span class="btn" data-b="upload">Seleccionar</span>' + (b.img ? '<span class="fname">✓ bariloche-invierno.jpg</span>' : '') + '</div>' +
        '<span class="lb">Íconos incluidos</span><div class="icgrid">' + ics + '</div>' +
        '<div class="seg"><span class="' + (b.fill ? '' : 'on') + '" data-b="nofill">Sin relleno</span><span class="' + (b.fill ? 'on' : '') + '" data-b="fill">Con relleno</span></div>' +
        '<div class="panel"><div><span class="lb">Color de íconos</span><div class="cl"><i style="background:' + b.icol + '"></i><span class="hex">' + b.icol + '</span></div></div><small class="ht" style="align-self:center">Seleccioná cualquier color o escribí su código hexadecimal.</small></div>' +
        '<small class="ht">Podés seleccionar hasta 4 íconos para la publicación.</small></section>' +
        '<section class="card2' + (has ? '' : ' lock') + '"><div class="tcol"><h3>3. Elegí una plantilla *</h3>' + tpl +
        '<span class="btn out' + (S.tpl >= 0 && b.img ? '' : ' dis') + '">✂ Ajustar imagen</span>' +
        '<div class="deg"><span class="lb">Degradé oscuro</span><div class="degr">' + GRADS.map(function (g, i) { return '<span class="dg' + (S.grad === i ? ' on' : '') + '" data-b="gr' + i + '">' + g + '</span>'; }).join('') + '</div></div></div>' +
        '<div class="pcol"><h3>Previsualización de la plantilla</h3><div class="pv-host">' + (S.tpl >= 0 ? pv(S) : '<p class="ht c">Elegí una plantilla para ver la vista previa.</p>') + '</div></div></section>' +
        '<div class="foot"><span class="btn' + (ready ? '' : ' dis') + '" data-b="save">Guardar publicación y continuar →</span><small class="ht">' + (ready ? 'Todo listo para guardar.' : 'Para continuar es obligatorio seleccionar la categoría, elegir una plantilla y cargar la imagen principal.') + '</small></div>';
    },
    content: function (S) {
      var pub = S.published, tabs = ['Descripción', 'Imágenes', '1. Itinerario', '2. Incluye', '3. No Incluye', '4. Hoteles', '5. Tarifas', '6. Salidas', '7. Detalles', 'Íconos de detalle'];
      var list = tabs.map(function (t, i) { return '<div class="ctab' + (i === 0 ? ' on' : '') + (i < 2 || i === 9 ? ' fx' : '') + '"><span>' + (i < 2 || i === 9 ? '🔒 ' : '⋮⋮ ') + t + '</span>' + (i < 2 || i === 9 ? '<em>Fija</em>' : '<em>↑ ↓</em>') + '</div>'; }).join('');
      var chips = tabs.map(function (t) { return '<span class="cchip">' + t.replace(/^\d\. /, '') + '</span>'; }).join('');
      return '<div class="ttl"><div><h2 class="t2">Contenido detallado de la publicación</h2><p class="sub s0">Completá las distintas pestañas con texto enriquecido, imágenes y el orden que tendrá la publicación.</p></div>' +
        '<div class="acts"><span class="btn">Nuevo banner</span><span class="btn out">← Volver a la publicación</span></div></div>' +
        '<div class="cchips">' + chips + '</div>' +
        '<div class="cwiz"><div class="card ctabs"><h3>Pestañas de contenido</h3><p class="ht">Arrastrá las pestañas o usá las flechas para modificar su orden.</p>' + list +
        '<span class="btn' + (S.cdone ? '' : '') + '" data-b="csave">Guardar contenido</span><span class="btn out">Previsualizar</span>' +
        (pub ? '<span class="btn red">Despublicar</span>' : '<span class="btn" data-b="pub">Publicar</span>') +
        (S.cdone ? '<div class="okmsg">Contenido guardado correctamente. Ya podés previsualizar o publicar.</div>' : '') + '</div>' +
        '<div class="card"><h3>Descripción</h3><p class="ht">Agregá la descripción general de la publicación.</p>' +
        '<div class="rte"><div class="rtb"><span>Sans Serif ⌄</span><span>Normal ⌄</span><b>B</b><i>I</i><u>U</u><s>S</s></div>' +
        '<textarea data-t="b.desc" readonly tabindex="-1" placeholder="Escribí acá la descripción">' + esc(S.b.desc) + '</textarea></div>' +
        '<div class="rtn"><span class="btn">Siguiente →</span><span class="btn out dis">← Anterior</span></div></div></div>';
    }
  };

  /* ---------- Guion: capítulos y pasos ---------- */
  var M = function (s) { return { m: s }; };
  var C = { c: 1 };
  function T(id, text) { return { t: [id, text] }; }
  function F(fn) { return { f: fn }; }
  function W(ms) { return { w: ms }; }

  var CHAPTERS = [
    { id: 'categorias', title: 'Categorías', steps: [
      { say: 'En el menú entrá a <b>Sitio Web › Categorías</b>.', acts: [M('[data-n=sitio]'), C, F(function (S) { S.sitio = true; }), M('[data-n=cats]'), C, F(function (S) { S.screen = 'cats'; S.menu = false; })] },
      { say: 'Escribí el <b>nombre</b>, la descripción y el orden.', acts: [M('[data-t="c.n"]'), C, T('c.n', 'Escapadas de invierno'), M('[data-t="c.d"]'), C, T('c.d', 'Salidas de junio a agosto'), M('[data-t="c.o"]'), C, T('c.o', '6')] },
      { say: 'Tildá <b>active</b> y tocá el botón azul de guardar.', acts: [M('[data-b=activo]'), C, F(function (S) { S.c.on = true; }), M('[data-b=savecat]'), C, F(function (S) { S.cats.push({ n: S.c.n, d: S.c.d, o: S.c.o, on: true, df: false }); S.justAdded = true; S.c = { n: '', d: '', o: '', on: false }; S.toast = 'Categoría guardada'; })] },
      { say: 'Ahora <b>ubicá la categoría en tu web</b>: tocá el <b>pin verde</b> de su fila.', acts: [F(function (S) { S.toast = ''; S.justAdded = false; }), M('[data-b=pin2]'), C, F(function (S) { S.loc = 2; S.lf = ''; S.ls = ''; S.ld = ''; })] },
      { say: 'Elegí el <b>formato</b> en que se muestra: carrusel de 4, galería de ofertas, video…', acts: [M('[data-b=lfmt]'), C, F(function (S) { S.ld = 'f'; }), M('[data-b=lf2]'), C, F(function (S) { S.lf = 'carrusel-4-elementos'; S.ld = ''; })] },
      { say: 'Después elegí la <b>sección</b> de tu web donde va, y tocá <b>Guardar</b>.', acts: [M('[data-b=lsec]'), C, F(function (S) { S.ld = 's'; }), M('[data-b=ls6]'), C, F(function (S) { S.ls = 'Europa'; S.ld = ''; }), M('[data-b=lsave]'), C, F(function (S) { S.lrows[2] = (S.lrows[2] || []).concat([[S.lf, S.ls]]); S.lf = ''; S.ls = ''; })] },
      { say: 'Queda en la lista con su formato y sección. Con el interruptor <b>Visible en home</b> elegís si aparece en el inicio. Cerrá con <b>Cancelar</b>.', acts: [M('.tgl'), W(1200), M('.mbx .btn.out'), C, F(function (S) { S.loc = -1; })] }
    ] },
    { id: 'nuevo', title: 'Nuevo banner', steps: [
      { say: 'Abrí <b>Editor de banners</b> desde Sitio Web.', acts: [F(function (S) { S.toast = ''; S.justAdded = false; }), M('[data-n=create]'), C, F(function (S) { S.screen = 'create'; S.menu = false; })] },
      { say: 'En el paso 1 elegí la <b>categoría</b>. Con eso se habilita el resto.', acts: [M('[data-b=select]'), C, F(function (S) { S.dd = true; }), M('[data-b=opt2]'), C, F(function (S) { S.cat = S.cats[2] ? S.cats[2].n : S.cats[0].n; S.dd = false; })] }
    ] },
    { id: 'armar', title: 'Armar el banner', steps: [
      { say: 'Escribí el <b>título</b> y hasta 3 <b>tags</b>.', acts: [M('[data-t="b.title"]'), C, T('b.title', 'Bariloche en invierno'), M('[data-t="b.tg0"]'), C, T('b.tg0', 'Aéreo incluido'), M('[data-t="b.tg1"]'), C, T('b.tg1', 'Hotel 4★')] },
      { say: 'Sumá los <b>bullets</b> con los beneficios.', acts: [M('[data-t="b.bl0"]'), C, T('b.bl0', '7 noches con desayuno'), M('[data-t="b.bl1"]'), C, T('b.bl1', 'Traslados incluidos')] },
      { say: 'Completá <b>precio</b>, su descripción, la vigencia y el orden.', acts: [M('[data-t="b.price"]'), C, T('b.price', 'USD 1.290'), M('[data-t="b.pdesc"]'), C, T('b.pdesc', 'por persona'), M('[data-t="b.detail"]'), C, T('b.detail', 'Impuestos incluidos'), M('[data-t="b.to"]'), C, T('b.to', '30/03/2027'), M('[data-t="b.order"]'), C, T('b.order', '1')] },
      { say: 'Tocá <b>Seleccionar</b> para cargar la imagen principal.', acts: [M('[data-b=upload]'), C, F(function (S) { S.b.img = true; })] },
      { say: 'Elegí hasta <b>4 íconos</b>. Podés usarlos con o sin relleno.', acts: [M('[data-b=ic-aloj]'), C, F(function (S) { S.b.icons.push('aloj'); }), M('[data-b=ic-trasl]'), C, F(function (S) { S.b.icons.push('trasl'); }), M('[data-b=ic-vuelo]'), C, F(function (S) { S.b.icons.push('vuelo'); }), M('[data-b=fill]'), C, F(function (S) { S.b.fill = true; })] },
      { say: 'En el paso 3 elegí la <b>plantilla</b>. La vista previa cambia sola.', acts: [M('[data-b=tpl1]'), C, F(function (S) { S.tpl = 1; }), W(800), M('[data-b=tpl0]'), C, F(function (S) { S.tpl = 0; })] },
      { say: 'Si querés, sumá un <b>degradé oscuro</b> sobre la imagen.', acts: [M('[data-b=gr1]'), C, F(function (S) { S.grad = 1; }), F(function (S) { S.nums = true; }), W(2200), F(function (S) { S.nums = false; })] }
    ] },
    { id: 'publicar', title: 'Publicar', steps: [
      { say: 'Tocá <b>Guardar publicación y continuar</b>.', acts: [M('[data-b=save]'), C, F(function (S) { S.screen = 'content'; S.saved = true; S.toast = ''; })] },
      { say: 'En <b>Descripción</b> escribí el texto general de la publicación.', acts: [M('[data-t="b.desc"]'), C, T('b.desc', 'Hotel 4★ frente al lago, con desayuno, traslados y excursiones incluidas.')] },
      { say: 'Tocá <b>Guardar contenido</b>. Si falta algo, la intranet te lo avisa.', acts: [M('[data-b=csave]'), C, F(function (S) { S.cdone = true; })] },
      { say: 'Tocá <b>Publicar</b>: el botón pasa a <b>Despublicar</b> y tu banner ya está en la web.', acts: [M('[data-b=pub]'), C, F(function (S) { S.published = true; S.toast = 'Banner publicado'; })] }
    ] }
  ];

  /* ---------- Motor ---------- */
  function Sim(root, sc) {
    var self = this, chapters = sc.chapters;
    this.sc = sc; this.root = root; this.chapters = chapters;
    this.flat = [];
    chapters.forEach(function (ch, ci) { ch.steps.forEach(function (st, si) { self.flat.push({ ch: ci, st: st, first: si === 0 }); }); });
    var sv = 0.6; try { sv = parseFloat(localStorage.getItem('simSpd')) || 0.6; } catch (e) {} this.spd = sv; this.n = 0; this.S = sc.initial(); this.tok = 0; this.auto = false; this.busy = false;
    this.build();
    this.render();
    this.fit();
    this.caption();
  }

  Sim.prototype.build = function () {
    var self = this, r = this.root;
    r.innerHTML =
      '<div class="sim-chips" role="tablist"></div>' +
      '<div class="sim-wrap"><div class="sim-stage" aria-label="Simulación de la intranet de Grupo GEA">' +
      '<div class="sim-bar"><i></i><i></i><i></i><span>Demostración animada · no es la intranet real</span></div>' +
      '<div class="sim-app"><div class="sim-side"></div><div class="sim-col"><div class="sim-hd"></div><div class="sim-main"></div></div></div>' +
      '<div class="sim-toast"></div><div class="sim-cursor" aria-hidden="true"><svg viewBox="0 0 24 24" width="26" height="26"><path d="M4 2l15 9-7 2 4 8-3 1-4-8-5 5z" fill="#0A1B45" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/></svg><b class="rip"></b></div>' +
      '</div></div>' +
      '<div class="sim-cap"><div class="sim-cap-t"><span class="sim-n"></span><p></p></div><div class="sim-prog"><i></i></div></div>' +
      '<div class="sim-ctl"><button data-a="prev" aria-label="Paso anterior">‹ Anterior</button><button data-a="play" class="main">▶ Ver</button><button data-a="next" aria-label="Paso siguiente">Siguiente ›</button><button data-a="redo" aria-label="Empezar de nuevo">↺ Repetir</button></div>' +
      '<div class="sim-spd" role="group" aria-label="Velocidad de la demostración"><span>Velocidad</span><button type="button" data-v="0.35">Muy lenta</button><button type="button" data-v="0.6">Lenta</button><button type="button" data-v="1">Normal</button></div>' +
      '<div class="sim-start" role="dialog" aria-label="Cómo se hace"><div class="sim-start-in"><strong>Mirá cómo se hace en la intranet</strong><p>Es una demostración animada con datos de ejemplo. No cambia nada de tu web.</p><button type="button" data-s="watch" class="go">▶ Mirar cómo se hace</button></div></div>';
    this.stage = r.querySelector('.sim-stage'); this.wrap = r.querySelector('.sim-wrap');
    this.side = r.querySelector('.sim-side'); this.hd = r.querySelector('.sim-hd'); this.main = r.querySelector('.sim-main');
    this.cursor = r.querySelector('.sim-cursor'); this.toast = r.querySelector('.sim-toast');
    var chips = r.querySelector('.sim-chips');
    this.chapters.forEach(function (ch, i) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'sim-chip'; b.textContent = (i + 1) + '. ' + ch.title; b.setAttribute('data-ch', i);
      b.addEventListener('click', function () { self.jumpChapter(i); }); chips.appendChild(b);
    });
    var spdBox = r.querySelector('.sim-spd');
    this.setSpd = function (v, keep) {
      self.spd = v; self.stage.style.setProperty('--sk', String(1 / v));
      [].forEach.call(spdBox.querySelectorAll('button'), function (b) { b.setAttribute('aria-pressed', String(parseFloat(b.getAttribute('data-v')) === v)); });
      if (!keep) { try { localStorage.setItem('simSpd', String(v)); } catch (e) {} }
    };
    spdBox.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) self.setSpd(parseFloat(b.getAttribute('data-v'))); });
    this.setSpd(this.spd, true);
    r.querySelector('.sim-ctl').addEventListener('click', function (e) {
      var a = e.target.closest('button'); if (!a) return; var k = a.getAttribute('data-a');
      if (k === 'play') self.togglePlay(); else if (k === 'next') self.step(1); else if (k === 'prev') self.step(-1);
      else if (k === 'redo') self.goto(0, true);
    });
    var st = r.querySelector('.sim-start'); this.wrap.appendChild(st);
    st.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return; var k = b.getAttribute('data-s');
      st.classList.add('gone'); setTimeout(function () { st.remove(); }, 300);
      self.togglePlay();
    });
    r.querySelector('.sim-ctl').addEventListener('click', function () { if (st.parentNode) { st.classList.add('gone'); setTimeout(function () { if (st.parentNode) st.remove(); }, 300); } }, true);
    var ro = window.ResizeObserver ? new ResizeObserver(function () { self.fit(); }) : null;
    if (ro) ro.observe(this.wrap); else window.addEventListener('resize', function () { self.fit(); });
  };

  Sim.prototype.fit = function () {
    var w = this.wrap.clientWidth || 360, narrow = w < 640;
    var lw = narrow ? 440 : Math.max(w, 820);
    var lh = narrow ? (this.sc.hn || 640) : Math.round(Math.min(this.sc.hd || 560, Math.max(500, lw * 0.44)));
    this.stage.className = 'sim-stage' + (narrow ? ' narrow' : '');
    this.stage.style.width = lw + 'px'; this.stage.style.height = lh + 'px';
    var sc = Math.min(1, w / lw); this.scale = sc;
    this.stage.style.transform = 'scale(' + sc + ')';
    this.wrap.style.height = Math.round(lh * sc) + 'px';
    this.narrow = narrow;
  };

  Sim.prototype.render = function () {
    var S = this.S;
    var sst = this.side.scrollTop;
    this.side.innerHTML = this.sc.nav(S); this.hd.innerHTML = head(S);
    this.side.scrollTop = sst;
    var op = this.side.querySelector('.n-it.open'); if (op && !this.narrow) this.side.scrollTop = Math.max(0, op.offsetTop - 12);
    this.main.innerHTML = this.sc.screens[S.screen](S);
    this.stage.classList.toggle('menu-open', !!S.menu);
    this.toast.textContent = S.toast || ''; this.toast.classList.toggle('on', !!S.toast);
  };
  Sim.prototype.refreshPv = function () {
    var sc = this.sc, h = this.main.querySelector('.pv-host');
    if (sc.live) sc.live(this.S, this.main); else if (h && (this.S.screen !== 'publish' || !this.S.published)) h.innerHTML = this.S.screen === 'template' && this.S.tpl < 0 ? '' : pv(this.S);
  };

  Sim.prototype.sl = function (ms) { return sleep(ms / (this.spd || 1)); };
  Sim.prototype.check = function (tok) { if (tok !== this.tok) throw CANCEL; };

  Sim.prototype.moveTo = async function (sel, tok, instant) {
    if (this.narrow && sel.indexOf('[data-n=') === 0 && !this.S.menu) { this.S.menu = true; this.render(); await this.sl(instant ? 0 : 450); this.check(tok); }
    var el = this.stage.querySelector(sel);
    if (!el) return null;
    if (instant) return el;
    var main = this.main;
    if (main.contains(el)) {
      var top = el.getBoundingClientRect().top - main.getBoundingClientRect().top;
      var h = main.clientHeight * this.scale;
      if (top > h - 70 || top < 10) { main.scrollTo({ top: main.scrollTop + (top - h / 2) / this.scale, behavior: 'smooth' }); await this.sl(420); this.check(tok); }
    }
    var sr = this.stage.getBoundingClientRect(), er = el.getBoundingClientRect(), sc = this.scale || 1;
    var x = (er.left - sr.left + Math.min(er.width * 0.5, 120)) / sc, y = (er.top - sr.top + er.height * 0.55) / sc;
    this.cursor.classList.add('on'); this.cursor.style.transform = 'translate(' + x + 'px,' + y + 'px)';
    await this.sl(720); this.check(tok);
    return el;
  };

  Sim.prototype.click = async function (el, tok, instant) {
    if (instant) return;
    this.cursor.classList.remove('rip-go'); void this.cursor.offsetWidth; this.cursor.classList.add('rip-go');
    await this.sl(220); this.check(tok);
  };

  Sim.prototype.type = async function (id, text, tok, instant) {
    var path = id, el = this.stage.querySelector('[data-t="' + id + '"]'), S = this.S;
    var set = function (v) { setv(S, path, v); if (el) el.value = v; this.refreshPv(); }.bind(this);
    if (instant) { set(text); return; }
    if (el) el.classList.add('typing');
    for (var i = 1; i <= text.length; i++) { set(text.slice(0, i)); await this.sl(48); this.check(tok); }
    if (el) el.classList.remove('typing');
    await this.sl(250); this.check(tok);
  };

  Sim.prototype.exec = async function (idx, instant, tok) {
    var acts = this.flat[idx].st.acts, last = null;
    for (var i = 0; i < acts.length; i++) {
      var a = acts[i];
      if (a.m) { last = await this.moveTo(a.m, tok, instant); }
      else if (a.c) { await this.click(last, tok, instant); }
      else if (a.t) { await this.type(a.t[0], a.t[1], tok, instant); }
      else if (a.w) { if (!instant) { await this.sl(a.w); this.check(tok); } }
      else if (a.f) { a.f(this.S); this.render(); if (!instant && last) { last = this.stage.querySelector('[data-n=__none]'); } }
    }
  };

  Sim.prototype.goto = async function (n, animate) {
    this.tok++; var tok = this.tok; this.auto = false; this.setPlay();
    this.S = this.sc.initial(); this.render(); this.cursor.classList.remove('on');
    try { for (var i = 0; i < n; i++) await this.exec(i, true, tok); } catch (e) {}
    this.render(); this.n = n; this.caption();
    if (animate && n === 0) this.cursor.classList.remove('on');
  };

  Sim.prototype.step = async function (d) {
    var t = Math.max(0, Math.min(this.flat.length, this.n + d));
    if (d > 0 && this.n < this.flat.length) { return this.playOne(); }
    await this.goto(t);
  };

  Sim.prototype.playOne = async function () {
    if (this.busy) return;
    this.tok++; var tok = this.tok; this.busy = true;
    try {
      var i = this.n;
      this.caption(i);
      await this.exec(i, false, tok);
      this.n = i + 1; this.caption();
    } catch (e) { if (e !== CANCEL) throw e; }
    this.busy = false;
  };

  Sim.prototype.togglePlay = async function () {
    if (this.auto) { this.auto = false; this.setPlay(); return; }
    if (this.n >= this.flat.length) await this.goto(0);
    this.auto = true; this.setPlay();
    while (this.auto && this.n < this.flat.length) {
      var before = this.tok;
      await this.playOne();
      if (!this.auto || this.tok !== before + 1) break;
      await this.sl(1100);
    }
    if (this.n >= this.flat.length) this.auto = false;
    this.setPlay();
  };

  Sim.prototype.setPlay = function () {
    var b = this.root.querySelector('[data-a=play]');
    b.textContent = this.auto ? '❚❚ Pausa' : (this.n >= this.flat.length ? '↺ Ver de nuevo' : '▶ Ver');
  };

  Sim.prototype.chapterStart = function (ci) { for (var i = 0; i < this.flat.length; i++) if (this.flat[i].ch === ci) return i; return 0; };
  Sim.prototype.jumpChapter = function (ci) { this.goto(this.chapterStart(ci)); };

  Sim.prototype.caption = function (running) {
    var i = running != null ? running : Math.min(this.n, this.flat.length - 1);
    var done = this.n >= this.flat.length && running == null;
    var f = this.flat[i];
    this.root.querySelector('.sim-n').textContent = done ? '✓' : (i + 1) + '/' + this.flat.length;
    this.root.querySelector('.sim-cap p').innerHTML = done ? '¡Listo! Tocá <b>↺ Repetir</b> si querés verlo de nuevo.' : f.st.say;
    this.root.querySelector('.sim-prog i').style.width = Math.round(100 * (running != null ? i : this.n) / this.flat.length) + '%';
    var cur = f.ch;
    [].forEach.call(this.root.querySelectorAll('.sim-chip'), function (c) { c.classList.toggle('on', +c.getAttribute('data-ch') === cur); });
    this.setPlay();
  };

  var SC = { banners: { initial: initial, nav: nav, screens: SCREENS, chapters: CHAPTERS } };
  window.__SIM = { esc: esc, inp: inp, getv: getv, setv: setv, M: M, C: C, T: T, F: F, W: W, TAGCOL: TAGCOL, ICON: ICON, head: head, NAVICO: NAVICO, register: function (k, sc) { SC[k] = sc; } };
  function boot() {
    [].forEach.call(document.querySelectorAll('[data-sim]'), function (el) {
      var sc = SC[el.getAttribute('data-sim')]; if (!sc) return;
      try { el._sim = new Sim(el, sc); el.classList.add('sim-ready'); } catch (e) { if (window.console) console.warn('sim', e); }
    });
  }
  if (document.readyState === 'complete') boot(); else document.addEventListener('DOMContentLoaded', boot);
})();
