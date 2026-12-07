(function () {
  'use strict';
  function init() {
    var root = document.getElementById('proveedores'); if (!root) return;
    var q = root.querySelector('#pq'), chips = [].slice.call(root.querySelectorAll('.pv-chip')),
      groups = [].slice.call(root.querySelectorAll('.prov-group')), empty = root.querySelector('.pv-empty'), cat = 'all';
    function norm(s) { return (s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }
    function apply() {
      var t = norm(q.value.trim()), any = false;
      groups.forEach(function (g) {
        var okCat = cat === 'all' || g.getAttribute('data-cat') === cat, shown = 0;
        [].forEach.call(g.querySelectorAll('.prov'), function (p) {
          var ok = okCat && (!t || (norm(p.getAttribute('data-name')).indexOf(t) > -1 || norm(p.getAttribute('data-q')).indexOf(t) > -1));
          p.hidden = !ok; if (ok) shown++;
        });
        g.hidden = !shown; if (shown) any = true;
      });
      empty.hidden = any;
    }
    chips.forEach(function (c) {
      c.addEventListener('click', function () {
        cat = c.getAttribute('data-cat');
        chips.forEach(function (x) { x.classList.toggle('is-on', x === c); });
        apply();
      });
    });
    q.addEventListener('input', apply);
  }
  try { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init(); } catch (e) { if (window.console) console.warn('prov', e); }
})();
