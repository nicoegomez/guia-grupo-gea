/* Simulador interactivo de la intranet — Guía Grupo GEA.
   Réplica animada de las pantallas reales: un cursor hace el recorrido
   (o lo hace la agencia en modo "Hacelo vos"). Sin dependencias. */
(function () {
  'use strict';

  var CANCEL = { cancel: true };
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

  var TAGCOL = ['#F5A623', '#1650C0', '#16A34A', '#DC2626'];
  var ICON = {
    plane: '<svg viewBox="0 0 24 24"><path d="M3 13l18-8-5 15-4-6-6-1z"/></svg>',
    hotel: '<svg viewBox="0 0 24 24"><path d="M4 20V9l8-5 8 5v11zM10 20v-6h4v6"/></svg>',
    food: '<svg viewBox="0 0 24 24"><path d="M7 3v8M5 3v5a2 2 0 004 0V3M7 11v10M17 3c-2 2-2 6 0 8v10"/></svg>',
    bus: '<svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="13" rx="2"/><path d="M4 12h16M8 20v-3M16 20v-3"/></svg>'
  };
  var ICONKEYS = ['plane', 'hotel', 'food', 'bus'];
  var FORMATS = ['2 banners ancho total', 'Banner simple', 'Carrusel de 4', 'Carrusel de 3', 'Galería de ofertas', 'Banner hover x4', 'Video'];
  var TPLS = ['Ficha clásica', 'Vertical inmersivo', 'Horizontal promocional'];

  function initial() {
    return {
      screen: 'dash', menu: false, sitio: false, dd: false, toast: '',
      cats: [{ n: 'Escapadas de fin de semana', d: 'Salidas cortas', o: '1', on: true }],
      c: { n: '', d: '', o: '', on: false },
      fmt: [true, true, false, false, false, false, false],
      cat: '', tpl: -1, nums: false,
      b: { title: '', tg0: '', tg1: '', bl0: '', bl1: '', bl2: '', price: '', detail: '', from: '', to: '', order: '', img: false, icons: [], tc0: 0, tc1: 1, ic: 0, fill: false, grad: false },
      saved: false, published: false
    };
  }

  /* ---------- Piezas de la intranet ---------- */
  function nav(S) {
    function item(id, label, ico, extra) {
      return '<div class="n-it' + (S.screen === id || (extra && extra.on) ? ' on' : '') + '" data-n="' + id + '"><span class="n-ico">' + ico + '</span><span class="n-l">' + label + '</span>' + (extra && extra.arrow ? '<span class="n-ar">›</span>' : '') + '</div>';
    }
    var d = '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/></svg>';
    var sub = S.sitio
      ? '<div class="n-sub">' +
        '<div class="n-s' + (S.screen === 'formats' ? ' on' : '') + '" data-n="formats">Secciones</div>' +
        '<div class="n-s' + (S.screen === 'cats' ? ' on' : '') + '" data-n="cats">Categorías</div>' +
        '<div class="n-s' + (S.screen === 'newbanner' || S.screen === 'template' || S.screen === 'form' || S.screen === 'media' || S.screen === 'publish' ? ' on' : '') + '" data-n="banners">Nuevo banner</div>' +
        '</div>' : '';
    return '<div class="sim-nav">' +
      item('dash', 'Inicio', d) + item('x1', 'Acuerdos', d, { arrow: 1 }) + item('x2', 'Administración', d, { arrow: 1 }) +
      item('x3', 'Capacitación', d, { arrow: 1 }) + item('x4', 'Marketing', d) +
      '<div class="n-it' + (S.sitio ? ' open' : '') + '" data-n="sitio"><span class="n-ico">' + d + '</span><span class="n-l">Sitio Web</span><span class="n-ar">' + (S.sitio ? '⌄' : '›') + '</span></div>' + sub +
      item('x5', 'Consultas', d) + '</div>';
  }

  function head(S) {
    return '<div class="sim-head"><button class="burger" data-n="burger" aria-hidden="true">☰</button><span class="logo">GEA</span><span class="hd-t">Intranet de Grupo GEA</span><span class="pill">Mi agencia</span></div>';
  }

  function pv(S) {
    var b = S.b, t = S.tpl < 0 ? 0 : S.tpl;
    var n = function (k) { return S.nums ? '<i class="num">' + k + '</i>' : ''; };
    var tags = [0, 1].map(function (i) {
      return b['tg' + i] ? '<span class="pv-tag" style="background:' + TAGCOL[b['tc' + i] % 4] + '">' + esc(b['tg' + i]) + '</span>' : '';
    }).join('');
    var bl = [0, 1, 2].map(function (i) { return b['bl' + i] ? '<li>' + esc(b['bl' + i]) + '</li>' : ''; }).join('');
    var icons = b.icons.map(function (k) {
      var col = TAGCOL[b.ic % 4];
      return '<span class="pv-ic' + (b.fill ? ' f' : '') + '" style="' + (b.fill ? 'background:' + col + ';color:#fff' : 'color:' + col + ';border-color:' + col) + '">' + ICON[k] + '</span>';
    }).join('');
    var vig = b.from || b.to ? '<small class="pv-vig">Vigencia ' + esc(b.from || '…') + ' al ' + esc(b.to || '…') + '</small>' : '';
    var price = b.price ? '<div class="pv-price"><b>' + esc(b.price) + '</b><span>' + esc(b.detail) + '</span></div>' : '';
    var img = '<div class="pv-img' + (b.img ? ' has' : '') + '">' + (b.img ? '<i class="sun"></i><i class="hill"></i>' : '<em>Sin imagen</em>') + (b.img && b.grad ? '<i class="grad"></i>' : '') + n(3) + '</div>';
    return '<div class="pv pv-t' + t + '">' + img +
      '<div class="pv-body">' + '<div class="pv-tags">' + tags + n(2) + '</div>' +
      '<h4 class="pv-title">' + (esc(b.title) || '<span class="ph">Título de tu paquete</span>') + n(1) + '</h4>' +
      '<ul class="pv-bl">' + bl + '</ul>' + (icons ? '<div class="pv-ics">' + icons + '</div>' : '') + price + vig + '</div></div>';
  }

  function inp(S, id, path, ph, extra) {
    var v = getv(S, path);
    return '<label class="f ' + (extra || '') + '"><span>' + ph + '</span><input data-t="' + id + '" readonly value="' + esc(v) + '" placeholder="' + ph + '"></label>';
  }
  function getv(S, path) { var p = path.split('.'); return S[p[0]][p[1]] == null ? '' : S[p[0]][p[1]]; }
  function setv(S, path, val) { var p = path.split('.'); S[p[0]][p[1]] = val; }

  var SCREENS = {
    dash: function (S) {
      return '<h2>Inicio</h2><div class="cards2"><div class="newsc"><div class="nimg a"></div><b>Ya está activo el doble factor de autenticación</b><small>Noticias</small></div><div class="newsc"><div class="nimg b"></div><b>Activá tu web en 24 hs</b><small>Novedades</small></div></div><p class="hint">Elegí <b>Sitio Web</b> en el menú para empezar.</p>';
    },
    cats: function (S) {
      var rows = S.cats.map(function (c, i) {
        return '<tr class="' + (i === S.cats.length - 1 && S.justAdded ? 'new' : '') + '"><td>' + (700 + i * 7) + '</td><td><b>' + esc(c.n) + '</b></td><td>' + (c.on ? 'SI' : 'NO') + '</td><td>' + esc(c.o) + '</td><td class="act"><i></i><i></i></td></tr>';
      }).join('');
      return '<h2>Categoría</h2><div class="pills"><span class="pl on">Categoría</span><span class="pl">Desactivar categorías</span></div>' +
        '<div class="row">' + inp(S, 'c.n', 'c.n', 'Nombre', 'w2') + inp(S, 'c.d', 'c.d', 'Descripción', 'w3') + inp(S, 'c.o', 'c.o', 'Orden', 'w1') +
        '<label class="chk" data-b="activo"><span class="cb' + (S.c.on ? ' on' : '') + '">' + (S.c.on ? '✓' : '') + '</span>Activa</label>' +
        '<button class="btn sm" data-b="savecat">Guardar</button></div>' +
        '<table class="tb"><thead><tr><th>ID</th><th>Nombre</th><th>Activo</th><th>Orden</th><th></th></tr></thead><tbody>' + rows + '</tbody></table>';
    },
    formats: function (S) {
      var li = FORMATS.map(function (f, i) {
        return '<div class="fmt" data-b="fmt' + i + '"><span class="tg' + (S.fmt[i] ? ' on' : '') + '"><i></i></span>' + f + '</div>';
      }).join('');
      return '<h2>Secciones · Formatos</h2><p class="hint">Elegí los formatos de banner que querés en tu web.</p><div class="fmts">' + li + '</div><button class="btn" data-b="savefmt">Guardar</button>';
    },
    newbanner: function (S) {
      var opts = S.cats.map(function (c, i) { return '<div class="opt" data-b="opt' + i + '">' + esc(c.n) + '</div>'; }).join('');
      return '<h2>Nuevo banner</h2><div class="steps3"><span class="on">1 Categoría</span><span>2 Plantilla</span><span>3 Datos</span></div>' +
        '<div class="sel" data-b="select"><span>' + (esc(S.cat) || 'Seleccioná una categoría') + '</span><i>⌄</i></div>' +
        (S.dd ? '<div class="dd">' + opts + '</div>' : '') +
        '<button class="btn" data-b="next1"' + (S.cat ? '' : ' disabled') + '>Siguiente →</button>';
    },
    template: function (S) {
      var cards = TPLS.map(function (t, i) {
        return '<div class="tplc' + (S.tpl === i ? ' on' : '') + '" data-b="tpl' + i + '"><div class="wire w' + i + '"><i></i><i></i><i></i></div><b>' + t + '</b></div>';
      }).join('');
      return '<h2>Nuevo banner</h2><div class="steps3"><span>1 Categoría</span><span class="on">2 Plantilla</span><span>3 Datos</span></div>' +
        '<div class="tpls">' + cards + '</div><div class="pv-host">' + (S.tpl >= 0 ? pv(S) : '') + '</div><button class="btn" data-b="next2"' + (S.tpl >= 0 ? '' : ' disabled') + '>Siguiente →</button>';
    },
    form: function (S) {
      return '<h2>Datos del banner</h2><div class="steps3"><span>1 Categoría</span><span>2 Plantilla</span><span class="on">3 Datos</span></div>' +
        '<div class="two"><div class="fl">' +
        inp(S, 'b.title', 'b.title', 'Título del paquete', 'full') +
        '<div class="grp"><label class="f tagf"><span>Tag 1</span><input data-t="b.tg0" readonly value="' + esc(S.b.tg0) + '" placeholder="Tag 1"><i class="tgdot" data-b="col0" style="background:' + TAGCOL[S.b.tc0 % 4] + '"></i></label>' +
        '<label class="f tagf"><span>Tag 2</span><input data-t="b.tg1" readonly value="' + esc(S.b.tg1) + '" placeholder="Tag 2"><i class="tgdot" data-b="col1" style="background:' + TAGCOL[S.b.tc1 % 4] + '"></i></label></div>' +
        inp(S, 'b.bl0', 'b.bl0', 'Beneficio 1 (obligatorio)', 'full') + inp(S, 'b.bl1', 'b.bl1', 'Beneficio 2', 'full') + inp(S, 'b.bl2', 'b.bl2', 'Beneficio 3', 'full') +
        '<div class="grp2">' + inp(S, 'b.price', 'b.price', 'Precio') + inp(S, 'b.detail', 'b.detail', 'Detalle') + '</div>' +
        '<div class="grp2">' + inp(S, 'b.from', 'b.from', 'Vigencia desde') + inp(S, 'b.to', 'b.to', 'Vigencia hasta') + inp(S, 'b.order', 'b.order', 'Orden') + '</div>' +
        '</div><div class="pv-host">' + pv(S) + '</div></div>';
    },
    media: function (S) {
      var ics = ICONKEYS.map(function (k) { return '<span class="ics' + (S.b.icons.indexOf(k) > -1 ? ' on' : '') + '" data-b="ic-' + k + '">' + ICON[k] + '</span>'; }).join('');
      var cols = TAGCOL.map(function (c, i) { return '<i class="sw' + (S.b.ic === i ? ' on' : '') + '" data-b="sw' + i + '" style="background:' + c + '"></i>'; }).join('');
      return '<h2>Imagen e íconos</h2><div class="two"><div class="fl">' +
        '<div class="up" data-b="upload"><b>' + (S.b.img ? '✓ imagen-bariloche.jpg' : 'Subir imagen') + '</b><small>Elegí la imagen que prefieras</small></div>' +
        '<div class="lbl">Íconos (hasta 4)</div><div class="icrow">' + ics + '</div>' +
        '<div class="lbl">Color de los íconos</div><div class="icrow">' + cols + '</div>' +
        '<div class="fmt" data-b="fill"><span class="tg' + (S.b.fill ? ' on' : '') + '"><i></i></span>Íconos con relleno</div>' +
        '<div class="fmt" data-b="grad"><span class="tg' + (S.b.grad ? ' on' : '') + '"><i></i></span>Degradé oscuro sobre la imagen</div>' +
        '<button class="btn" data-b="next3">Continuar →</button>' +
        '</div><div class="pv-host">' + pv(S) + '</div></div>';
    },
    publish: function (S) {
      if (S.published) return site(S);
      return '<h2>Publicar</h2><div class="two"><div class="fl"><p class="hint">Revisá cómo queda. Primero guardá y después publicá.</p>' +
        '<button class="btn green" data-b="save">Guardar publicación</button>' +
        '<button class="btn" data-b="pub"' + (S.saved ? '' : ' disabled') + '>Publicar</button></div><div class="pv-host">' + pv(S) + '</div></div>';
    }
  };

  function site(S) {
    return '<div class="site"><div class="s-bar"><i></i><i></i><i></i><span>tuagencia.com</span></div><div class="s-nav"><b>Tu Agencia</b><span>Inicio</span><span>Paquetes</span><span>Contacto</span></div><div class="s-ok">¡Tu banner ya está en tu web!</div><div class="s-grid">' + pv(S) + '<div class="s-ph"></div></div></div>';
  }

  /* ---------- Guion: capítulos y pasos ---------- */
  var M = function (s) { return { m: s }; };
  var C = { c: 1 };
  function T(id, text) { return { t: [id, text] }; }
  function F(fn) { return { f: fn }; }
  function W(ms) { return { w: ms }; }

  var CHAPTERS = [
    { id: 'categorias', title: 'Categorías', steps: [
      { say: 'Entrá a <b>Sitio Web › Categorías</b>.', acts: [M('[data-n=sitio]'), C, F(function (S) { S.sitio = true; }), M('[data-n=cats]'), C, F(function (S) { S.screen = 'cats'; S.menu = false; })] },
      { say: 'Escribí el <b>nombre</b>, la descripción y el orden.', acts: [M('[data-t="c.n"]'), C, T('c.n', 'Ofertas de verano'), M('[data-t="c.d"]'), C, T('c.d', 'Salidas de enero y febrero'), M('[data-t="c.o"]'), C, T('c.o', '2')] },
      { say: 'Marcá <b>Activa</b> y tocá Guardar.', acts: [M('[data-b=activo]'), C, F(function (S) { S.c.on = true; }), M('[data-b=savecat]'), C, F(function (S) { S.cats.push({ n: S.c.n, d: S.c.d, o: S.c.o, on: true }); S.justAdded = true; S.c = { n: '', d: '', o: '', on: false }; S.toast = 'Categoría guardada'; })] },
      { say: 'En <b>Secciones</b> elegí los formatos que querés en tu web.', acts: [F(function (S) { S.toast = ''; S.justAdded = false; }), M('[data-n=formats]'), C, F(function (S) { S.screen = 'formats'; S.menu = false; }), M('[data-b=fmt2]'), C, F(function (S) { S.fmt[2] = true; }), M('[data-b=savefmt]'), C, F(function (S) { S.toast = 'Formatos guardados'; })] }
    ] },
    { id: 'nuevo', title: 'Nuevo banner', steps: [
      { say: 'Abrí <b>Nuevo banner</b> desde el menú.', acts: [F(function (S) { S.toast = ''; }), M('[data-n=banners]'), C, F(function (S) { S.screen = 'newbanner'; S.menu = false; })] },
      { say: 'Elegí una <b>categoría</b> ya cargada.', acts: [M('[data-b=select]'), C, F(function (S) { S.dd = true; }), M('[data-b=opt1]'), C, F(function (S) { S.cat = S.cats[1] ? S.cats[1].n : S.cats[0].n; S.dd = false; })] },
      { say: 'Tocá <b>Siguiente</b> y mirá las tres plantillas.', acts: [M('[data-b=next1]'), C, F(function (S) { S.screen = 'template'; }), M('[data-b=tpl1]'), C, F(function (S) { S.tpl = 1; }), W(700), M('[data-b=tpl2]'), C, F(function (S) { S.tpl = 2; })] },
      { say: 'Quedate con la <b>ficha clásica</b>. La vista previa cambia sola.', acts: [M('[data-b=tpl0]'), C, F(function (S) { S.tpl = 0; }), M('[data-b=next2]'), C, F(function (S) { S.screen = 'form'; })] }
    ] },
    { id: 'armar', title: 'Armar el banner', steps: [
      { say: 'Escribí el <b>título</b> de tu paquete.', acts: [M('[data-t="b.title"]'), C, T('b.title', 'Bariloche en invierno')] },
      { say: 'Sumá <b>tags</b> y elegí el color de cada uno.', acts: [M('[data-t="b.tg0"]'), C, T('b.tg0', 'Aéreo incluido'), M('[data-b=col0]'), C, F(function (S) { S.b.tc0 = 2; }), M('[data-t="b.tg1"]'), C, T('b.tg1', 'Hotel 4★')] },
      { say: 'Los <b>beneficios</b> son obligatorios.', acts: [M('[data-t="b.bl0"]'), C, T('b.bl0', '7 noches con desayuno'), M('[data-t="b.bl1"]'), C, T('b.bl1', 'Traslados incluidos'), M('[data-t="b.bl2"]'), C, T('b.bl2', 'Excursión al Cerro Catedral')] },
      { say: 'Indicá <b>precio</b>, detalle, vigencia y orden (el 1 sale primero).', acts: [M('[data-t="b.price"]'), C, T('b.price', 'USD 1.290'), M('[data-t="b.detail"]'), C, T('b.detail', 'por persona'), M('[data-t="b.from"]'), C, T('b.from', '01/06'), M('[data-t="b.to"]'), C, T('b.to', '30/08'), M('[data-t="b.order"]'), C, T('b.order', '1')] },
      { say: 'Mirá cómo queda: <b>cada número coincide con un campo</b>.', acts: [F(function (S) { S.nums = true; }), W(2600), F(function (S) { S.nums = false; })] },
      { say: 'Subí la <b>imagen</b> que prefieras.', acts: [F(function (S) { S.screen = 'media'; }), M('[data-b=upload]'), C, F(function (S) { S.b.img = true; })] },
      { say: 'Elegí hasta <b>4 íconos</b> y su color.', acts: [M('[data-b=ic-plane]'), C, F(function (S) { S.b.icons.push('plane'); }), M('[data-b=ic-hotel]'), C, F(function (S) { S.b.icons.push('hotel'); }), M('[data-b=ic-food]'), C, F(function (S) { S.b.icons.push('food'); }), M('[data-b=sw1]'), C, F(function (S) { S.b.ic = 1; })] },
      { say: 'Probá el <b>relleno</b> y el <b>degradé oscuro</b>.', acts: [M('[data-b=fill]'), C, F(function (S) { S.b.fill = true; }), M('[data-b=grad]'), C, F(function (S) { S.b.grad = true; })] }
    ] },
    { id: 'publicar', title: 'Publicar', steps: [
      { say: 'Guardá con el botón verde <b>Guardar publicación</b>.', acts: [M('[data-b=next3]'), C, F(function (S) { S.screen = 'publish'; }), M('[data-b=save]'), C, F(function (S) { S.saved = true; S.toast = 'Publicación guardada'; })] },
      { say: 'Tocá <b>Publicar</b>: ¡tu banner ya está en tu web!', acts: [F(function (S) { S.toast = ''; }), M('[data-b=pub]'), C, F(function (S) { S.published = true; S.toast = 'Publicado'; })] }
    ] }
  ];

  /* ---------- Motor ---------- */
  function Sim(root, sc) {
    var self = this, chapters = sc.chapters;
    this.sc = sc; this.root = root; this.chapters = chapters;
    this.flat = [];
    chapters.forEach(function (ch, ci) { ch.steps.forEach(function (st, si) { self.flat.push({ ch: ci, st: st, first: si === 0 }); }); });
    this.n = 0; this.S = sc.initial(); this.tok = 0; this.auto = false; this.manual = false; this.busy = false; this.pending = null;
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
      '<div class="sim-bar"><i></i><i></i><i></i><span>intranet.grupogea.la</span></div>' +
      '<div class="sim-app"><div class="sim-side"></div><div class="sim-col"><div class="sim-hd"></div><div class="sim-main"></div></div></div>' +
      '<div class="sim-toast"></div><div class="sim-cursor" aria-hidden="true"><svg viewBox="0 0 24 24" width="26" height="26"><path d="M4 2l15 9-7 2 4 8-3 1-4-8-5 5z" fill="#0A1B45" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/></svg><b class="rip"></b></div>' +
      '</div></div>' +
      '<div class="sim-cap"><div class="sim-cap-t"><span class="sim-n"></span><p></p></div><div class="sim-prog"><i></i></div></div>' +
      '<div class="sim-ctl"><button data-a="prev" aria-label="Paso anterior">‹ Anterior</button><button data-a="play" class="main">▶ Ver</button><button data-a="next" aria-label="Paso siguiente">Siguiente ›</button><button data-a="redo" aria-label="Empezar de nuevo">↺ Repetir</button><button data-a="manual" class="mode" aria-pressed="false">✋ Hacelo vos</button></div>' +
      '<div class="sim-start" role="dialog" aria-label="Cómo querés aprender"><div class="sim-start-in"><strong>Esta es una copia de la intranet</strong><p>Practicá tranquila/o: lo que toques acá no cambia nada en tu web.</p><button type="button" data-s="watch" class="go">▶ Mirar cómo se hace</button><button type="button" data-s="try" class="try">✋ Probarlo yo</button></div></div>';
    this.stage = r.querySelector('.sim-stage'); this.wrap = r.querySelector('.sim-wrap');
    this.side = r.querySelector('.sim-side'); this.hd = r.querySelector('.sim-hd'); this.main = r.querySelector('.sim-main');
    this.cursor = r.querySelector('.sim-cursor'); this.toast = r.querySelector('.sim-toast');
    var chips = r.querySelector('.sim-chips');
    this.chapters.forEach(function (ch, i) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'sim-chip'; b.textContent = (i + 1) + '. ' + ch.title; b.setAttribute('data-ch', i);
      b.addEventListener('click', function () { self.jumpChapter(i); }); chips.appendChild(b);
    });
    r.querySelector('.sim-ctl').addEventListener('click', function (e) {
      var a = e.target.closest('button'); if (!a) return; var k = a.getAttribute('data-a');
      if (k === 'play') self.togglePlay(); else if (k === 'next') self.step(1); else if (k === 'prev') self.step(-1);
      else if (k === 'redo') self.goto(0, true); else if (k === 'manual') self.toggleManual(a);
    });
    this.stage.addEventListener('click', function (e) { if (self.pending) self.pending(e); });
    var st = r.querySelector('.sim-start'); this.wrap.appendChild(st);
    st.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return; var k = b.getAttribute('data-s');
      st.classList.add('gone'); setTimeout(function () { st.remove(); }, 300);
      if (k === 'try') self.toggleManual(r.querySelector('[data-a=manual]'));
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
    this.side.innerHTML = this.sc.nav(S); this.hd.innerHTML = head(S);
    this.main.innerHTML = this.sc.screens[S.screen](S);
    this.stage.classList.toggle('menu-open', !!S.menu);
    this.toast.textContent = S.toast || ''; this.toast.classList.toggle('on', !!S.toast);
  };
  Sim.prototype.refreshPv = function () {
    var sc = this.sc, h = this.main.querySelector('.pv-host');
    if (sc.live) sc.live(this.S, this.main); else if (h && (this.S.screen !== 'publish' || !this.S.published)) h.innerHTML = this.S.screen === 'template' && this.S.tpl < 0 ? '' : pv(this.S);
  };

  Sim.prototype.check = function (tok) { if (tok !== this.tok) throw CANCEL; };

  Sim.prototype.moveTo = async function (sel, tok, instant) {
    var el = this.stage.querySelector(sel);
    if (!el && this.narrow && sel.indexOf('[data-n=') === 0) { this.S.menu = true; this.render(); el = this.stage.querySelector(sel); await sleep(instant ? 0 : 450); }
    if (!el) return null;
    if (instant) return el;
    var main = this.main;
    if (main.contains(el)) {
      var top = el.getBoundingClientRect().top - main.getBoundingClientRect().top;
      var h = main.clientHeight * this.scale;
      if (top > h - 70 || top < 10) { main.scrollTo({ top: main.scrollTop + (top - h / 2) / this.scale, behavior: 'smooth' }); await sleep(420); this.check(tok); }
    }
    var sr = this.stage.getBoundingClientRect(), er = el.getBoundingClientRect(), sc = this.scale || 1;
    var x = (er.left - sr.left + Math.min(er.width * 0.5, 120)) / sc, y = (er.top - sr.top + er.height * 0.55) / sc;
    this.cursor.classList.add('on'); this.cursor.style.transform = 'translate(' + x + 'px,' + y + 'px)';
    await sleep(720); this.check(tok);
    return el;
  };

  Sim.prototype.click = async function (el, tok, instant) {
    if (instant) return;
    if (this.manual && el) {
      var self = this;
      el.classList.add('sim-hint');
      await new Promise(function (res, rej) {
        self.pending = function (e) { if (el.contains(e.target) || e.target.closest('[data-n]') === el) { self.pending = null; res(); } };
        self.cancelPending = function () { self.pending = null; rej(CANCEL); };
      });
      el.classList.remove('sim-hint'); this.check(tok);
    }
    this.cursor.classList.remove('rip-go'); void this.cursor.offsetWidth; this.cursor.classList.add('rip-go');
    await sleep(220); this.check(tok);
  };

  Sim.prototype.type = async function (id, text, tok, instant) {
    var path = id, el = this.stage.querySelector('[data-t="' + id + '"]'), S = this.S;
    var set = function (v) { setv(S, path, v); if (el) el.value = v; this.refreshPv(); }.bind(this);
    if (instant) { set(text); return; }
    if (el) el.classList.add('typing');
    for (var i = 1; i <= text.length; i++) { set(text.slice(0, i)); await sleep(48); this.check(tok); }
    if (el) el.classList.remove('typing');
    await sleep(250); this.check(tok);
  };

  Sim.prototype.exec = async function (idx, instant, tok) {
    var acts = this.flat[idx].st.acts, last = null;
    for (var i = 0; i < acts.length; i++) {
      var a = acts[i];
      if (a.m) { last = await this.moveTo(a.m, tok, instant); }
      else if (a.c) { await this.click(last, tok, instant); }
      else if (a.t) { await this.type(a.t[0], a.t[1], tok, instant); }
      else if (a.w) { if (!instant) { await sleep(a.w); this.check(tok); } }
      else if (a.f) { a.f(this.S); this.render(); if (!instant && last) { last = this.stage.querySelector('[data-n=__none]'); } }
    }
  };

  Sim.prototype.goto = async function (n, animate) {
    this.tok++; var tok = this.tok; this.auto = false; this.setPlay();
    if (this.cancelPending) { try { this.cancelPending(); } catch (e) {} this.cancelPending = null; }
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
      await sleep(this.manual ? 200 : 1100);
    }
    if (this.n >= this.flat.length) this.auto = false;
    this.setPlay();
  };

  Sim.prototype.setPlay = function () {
    var b = this.root.querySelector('[data-a=play]');
    b.textContent = this.auto ? '❚❚ Pausa' : (this.n >= this.flat.length ? '↺ Ver de nuevo' : (this.manual ? '▶ Empezar' : '▶ Ver'));
  };

  Sim.prototype.toggleManual = function (btn) {
    this.manual = !this.manual; btn.setAttribute('aria-pressed', this.manual); btn.classList.toggle('on', this.manual);
    this.goto(this.chapterStart(this.flat[Math.min(this.n, this.flat.length - 1)].ch));
    this.root.setAttribute('data-mode', this.manual ? 'manual' : 'auto'); this.setPlay();
  };

  Sim.prototype.chapterStart = function (ci) { for (var i = 0; i < this.flat.length; i++) if (this.flat[i].ch === ci) return i; return 0; };
  Sim.prototype.jumpChapter = function (ci) { this.goto(this.chapterStart(ci)); };

  Sim.prototype.caption = function (running) {
    var i = running != null ? running : Math.min(this.n, this.flat.length - 1);
    var done = this.n >= this.flat.length && running == null;
    var f = this.flat[i];
    this.root.querySelector('.sim-n').textContent = done ? '✓' : (i + 1) + '/' + this.flat.length;
    this.root.querySelector('.sim-cap p').innerHTML = done ? '¡Listo! Ya sabés hacerlo. Tocá <b>↺ Repetir</b> para verlo de nuevo o probalo vos con <b>✋ Hacelo vos</b>.' : f.st.say;
    this.root.querySelector('.sim-prog i').style.width = Math.round(100 * (running != null ? i : this.n) / this.flat.length) + '%';
    var cur = f.ch;
    [].forEach.call(this.root.querySelectorAll('.sim-chip'), function (c) { c.classList.toggle('on', +c.getAttribute('data-ch') === cur); });
    this.setPlay();
  };

  var SC = { banners: { initial: initial, nav: nav, screens: SCREENS, chapters: CHAPTERS } };
  window.__SIM = { esc: esc, inp: inp, getv: getv, setv: setv, M: M, C: C, T: T, F: F, W: W, TAGCOL: TAGCOL, ICON: ICON, head: head, register: function (k, sc) { SC[k] = sc; } };
  function boot() {
    [].forEach.call(document.querySelectorAll('[data-sim]'), function (el) {
      var sc = SC[el.getAttribute('data-sim')]; if (!sc) return;
      try { el._sim = new Sim(el, sc); el.classList.add('sim-ready'); } catch (e) { if (window.console) console.warn('sim', e); }
    });
  }
  if (document.readyState === 'complete') boot(); else document.addEventListener('DOMContentLoaded', boot);
})();
