(function () {
  "use strict";

  var $ = function (sel, scope) { return (scope || document).querySelector(sel); };
  var $$ = function (sel, scope) { return Array.prototype.slice.call((scope || document).querySelectorAll(sel)); };
  var fineHover = matchMedia("(hover: hover) and (pointer: fine)").matches;
  var DONE_KEY = "gea-guia-vistos";

  function safe(fn, name) { try { fn(); } catch (e) { if (window.console) console.warn("[" + name + "]", e); } }
  function norm(s) { return String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, ""); }
  function toast(msg) {
    var t = $("#toast"); if (!t) return;
    t.textContent = msg; t.classList.add("show");
    clearTimeout(toast._t); toast._t = setTimeout(function () { t.classList.remove("show"); }, 2400);
  }

  /* ---------- Rotating phrase ---------- */
  function initRotator() {
    var spans = $$(".rot span"); if (spans.length < 2) return;
    var i = 0; spans[0].classList.add("on");
    setInterval(function () {
      var old = spans[i];
      old.classList.remove("on"); old.classList.add("out");
      setTimeout(function () { old.classList.remove("out"); }, 800);
      i = (i + 1) % spans.length;
      spans[i].classList.add("on");
    }, 2300);
  }

  /* ---------- Hero intro (GSAP, defensive) ---------- */
  function initHero() {
    if (!window.gsap) return;
    var lines = $$(".h-line"); if (!lines.length) return;
    gsap.fromTo(lines, { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, ease: "expo.out", stagger: 0.14, clearProps: "transform,opacity" });
    gsap.fromTo([".hero-sub", ".hero-sub2", ".search", ".chips", ".eyebrow.light"], { y: 26, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.9, ease: "power3.out", stagger: 0.1, delay: 0.35, clearProps: "transform,opacity" });
    gsap.fromTo(".chip", { y: 14, opacity: 0, scale: .9 }, { y: 0, opacity: 1, scale: 1, duration: .6, ease: "back.out(1.6)", stagger: 0.05, delay: 0.9, clearProps: "transform,opacity" });
  }
  function initParallax() {
    if (!window.gsap || !window.ScrollTrigger || !$(".hero")) return;
    gsap.registerPlugin(ScrollTrigger);
    gsap.to(".hero-arcs", { yPercent: 14, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
    $$(".dot").forEach(function (d, i) {
      gsap.to(d, { y: (i % 2 ? -1 : 1) * 70, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
    });
  }

  /* ---------- Reveal on scroll ---------- */
  function initReveal() {
    var els = $$(".reveal");
    var show = function (el) { el.classList.add("in"); };
    if (!("IntersectionObserver" in window)) { els.forEach(show); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { show(en.target); io.unobserve(en.target); } });
    }, { threshold: 0.04, rootMargin: "0px 0px -4% 0px" });
    els.forEach(function (el) { io.observe(el); });
    setTimeout(function () { els.forEach(show); }, 6000);
  }

  /* ---------- Card tilt ---------- */
  function initTilt() {
    if (!fineHover) return;
    $$(".card").forEach(function (c) {
      c.addEventListener("pointermove", function (e) {
        var r = c.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        c.style.transform = "perspective(800px) rotateX(" + (-y * 7) + "deg) rotateY(" + (x * 9) + "deg) translateY(-6px)";
      });
      c.addEventListener("pointerleave", function () { c.style.transform = ""; });
    });
  }

  /* ---------- Players (tabs + step by step) ---------- */
  var players = {};

  function getDone() { try { return JSON.parse(localStorage.getItem(DONE_KEY) || "{}"); } catch (e) { return {}; } }
  function setDone(id) { try { var d = getDone(); d[id] = 1; localStorage.setItem(DONE_KEY, JSON.stringify(d)); } catch (e) { /* noop */ } }

  function buildPlayer(topic) {
    var steps = $$(".step", topic);
    var gallery = topic.classList.contains("is-gallery");
    var st = { topic: topic, steps: steps, i: 0, timer: null };
    players[topic.id] = st;
    if (gallery || steps.length < 2) {
      steps.forEach(function (s) { s.classList.add("is-active"); });
      if (!gallery && steps.length === 1) { /* un solo paso: sin barra */ }
      st.show = function () {};
      return;
    }
    var bar = document.createElement("div");
    bar.className = "player-bar";
    bar.innerHTML =
      '<button type="button" class="pb-btn prev" aria-label="Paso anterior">←</button>' +
      '<div class="pb-dots" role="tablist"></div>' +
      '<span class="pb-count" aria-live="polite"></span>' +
      '<button type="button" class="pb-btn play" aria-pressed="false" aria-label="Reproducir solo">▶ Auto</button>' +
      '<button type="button" class="pb-btn next">Siguiente →</button>';
    var prog = document.createElement("div");
    prog.className = "pb-prog"; prog.innerHTML = "<i></i>";
    var done = document.createElement("p");
    done.className = "pb-done"; done.textContent = "¡Listo! Ya viste todos los pasos de este tema. 🎉";
    topic.appendChild(bar); topic.appendChild(prog); topic.appendChild(done);
    var dots = $(".pb-dots", bar);
    steps.forEach(function (s, idx) {
      var d = document.createElement("button");
      d.type = "button"; d.className = "pb-dot"; d.setAttribute("aria-label", "Ir al paso " + (idx + 1));
      d.addEventListener("click", function () { stopAuto(); show(idx); });
      dots.appendChild(d);
    });
    var btnPrev = $(".prev", bar), btnNext = $(".next", bar), btnPlay = $(".play", bar), count = $(".pb-count", bar), bar2 = $("i", prog);

    function show(idx) {
      idx = Math.max(0, Math.min(steps.length - 1, idx));
      st.i = idx;
      steps.forEach(function (s, k) { s.classList.toggle("is-active", k === idx); });
      $$(".pb-dot", bar).forEach(function (d, k) { d.classList.toggle("on", k === idx); });
      count.textContent = (idx + 1) + " / " + steps.length;
      btnPrev.disabled = idx === 0;
      btnNext.textContent = idx === steps.length - 1 ? "Terminé ✓" : "Siguiente →";
      bar2.style.width = ((idx + 1) / steps.length * 100) + "%";
      done.classList.remove("show");
    }
    function finish() {
      stopAuto(); done.classList.add("show"); setDone(topic.id);
      if (window.gsap) gsap.fromTo(done, { scale: .9 }, { scale: 1, duration: .5, ease: "back.out(2)" });
    }
    function stopAuto() { if (st.timer) { clearInterval(st.timer); st.timer = null; } btnPlay.setAttribute("aria-pressed", "false"); btnPlay.textContent = "▶ Auto"; }
    function startAuto() {
      btnPlay.setAttribute("aria-pressed", "true"); btnPlay.textContent = "❚❚ Pausa";
      st.timer = setInterval(function () {
        if (st.i >= steps.length - 1) { finish(); } else { show(st.i + 1); }
      }, 5500);
    }
    btnPrev.addEventListener("click", function () { stopAuto(); show(st.i - 1); });
    btnNext.addEventListener("click", function () { stopAuto(); if (st.i >= steps.length - 1) finish(); else show(st.i + 1); });
    btnPlay.addEventListener("click", function () { if (st.timer) stopAuto(); else { if (st.i >= steps.length - 1) show(0); startAuto(); } });

    // swipe
    var sx = null;
    topic.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; }, { passive: true });
    topic.addEventListener("touchend", function (e) {
      if (sx == null) return;
      var dx = e.changedTouches[0].clientX - sx; sx = null;
      if (Math.abs(dx) > 55) { stopAuto(); show(st.i + (dx < 0 ? 1 : -1)); }
    }, { passive: true });
    st.show = show; st.stop = stopAuto;
    show(0);
  }

  function activateTopic(guide, topicId, stepIdx) {
    var topics = $$(".topic", guide), tabs = $$(".tab", guide);
    topics.forEach(function (t) {
      var on = t.getAttribute("data-topic") === topicId;
      t.classList.toggle("is-active", on);
      if (!on && players[t.id] && players[t.id].stop) players[t.id].stop();
    });
    tabs.forEach(function (a) { a.classList.toggle("is-active", a.getAttribute("data-topic") === topicId); });
    var p = players[guide.getAttribute("data-guide") + "-" + topicId];
    if (p && typeof stepIdx === "number" && p.show) p.show(stepIdx);
  }

  function initGuides() {
    $$(".topic").forEach(function (t) { safe(function () { buildPlayer(t); }, "player"); });
    $$(".guide").forEach(function (g) {
      $$(".tab", g).forEach(function (a) {
        a.addEventListener("click", function (e) {
          e.preventDefault();
          activateTopic(g, a.getAttribute("data-topic"));
          try { history.replaceState(null, "", "#" + g.id + "-" + a.getAttribute("data-topic")); } catch (er) { /* noop */ }
        });
      });
    });
    $$(".zoom").forEach(function (b) {
      b.addEventListener("click", function () {
        var step = b.closest(".step"), img = $("img", step);
        openLightbox(img.getAttribute("src"), step.getAttribute("data-title"));
      });
    });
    $$(".step-fig img").forEach(function (img) {
      img.addEventListener("click", function () { var step = img.closest(".step"); openLightbox(img.getAttribute("src"), step.getAttribute("data-title")); });
      img.style.cursor = "zoom-in";
    });
  }

  /* ---------- Deep links (#guide-topic) ---------- */
  function goTo(hash, smooth) {
    if (!hash || hash.length < 2) return false;
    var id = hash.replace("#", "");
    var parts = id.split("-");
    var guide = document.getElementById(parts[0]);
    if (guide && guide.classList.contains("guide") && parts.length > 1) {
      var det = $("details.static-steps", guide); if (det) det.open = true;
      activateTopic(guide, parts.slice(1).join("-"), 0);
      guide.scrollIntoView({ behavior: smooth === false ? "auto" : "smooth", block: "start" });
      return true;
    }
    return false;
  }
  function words(t) { return norm(t).split(/[^a-z0-9]+/).filter(function (w) { return w.length > 3; }); }
  function learnJump(a) {
    var guide = $(".guide"), sim = guide && $(".sim", guide);
    if (!sim || !sim._sim) return false;
    var tw = words(a.textContent.replace(/^\d+/, "")), best = -1, bi = -1;
    $$(".sim-chip", sim).forEach(function (c, i) {
      var cw = words(c.textContent), n = tw.filter(function (w) { return cw.some(function (x) { return x.indexOf(w.slice(0, 5)) === 0; }); }).length;
      if (n > best) { best = n; bi = i; }
    });
    if (best < 1) return false;
    sim._sim.jumpChapter(bi);
    sim.scrollIntoView({ behavior: "smooth", block: "start" });
    return true;
  }
  function initLinks() {
    document.addEventListener("click", function (e) {
      var la = e.target.closest && e.target.closest(".learn a");
      if (la && learnJump(la)) { e.preventDefault(); return; }
      var a = e.target.closest && e.target.closest("a[href^='#']");
      if (!a || a.classList.contains("tab")) return;
      var h = a.getAttribute("href");
      if (goTo(h)) { e.preventDefault(); try { history.replaceState(null, "", h); } catch (er) { /* noop */ } var r = $("#results"); if (r) r.hidden = true; }
    });
    if (location.hash) setTimeout(function () { goTo(location.hash, false); }, 150);
  }

  /* ---------- Search (indice generado, sirve en todas las paginas) ---------- */
  function initSearch() {
    var q = $("#q"), list = $("#results"); if (!q || !list) return;
    var root = document.documentElement.getAttribute("data-root") || "";
    var index = (window.__INDEX || []).map(function (it) { it.h = norm(it.hay); it.t = norm(it.title + " " + it.where); return it; });
    function render(items) {
      list.innerHTML = "";
      if (!items.length) { list.innerHTML = '<li class="none">No encontramos eso. Probá con otra palabra, por ejemplo “logo” o “cliente”.</li>'; list.hidden = false; return; }
      items.slice(0, 7).forEach(function (it) {
        var li = document.createElement("li"), a = document.createElement("a");
        a.href = root + it.url; a.innerHTML = "<strong></strong><small></small>";
        a.firstChild.textContent = it.title; a.lastChild.textContent = it.where;
        li.appendChild(a); list.appendChild(li);
      });
      list.hidden = false;
    }
    q.addEventListener("input", function () {
      var v = norm(q.value).trim();
      if (v.length < 2) { list.hidden = true; return; }
      var words = v.split(/\s+/);
      var hits = index.filter(function (it) { return words.every(function (w) { return it.h.indexOf(w) > -1; }); });
      hits.sort(function (a, b) {
        var sa = words.every(function (w) { return a.t.indexOf(w) > -1; }) ? 0 : 1;
        var sb = words.every(function (w) { return b.t.indexOf(w) > -1; }) ? 0 : 1;
        return sa - sb;
      });
      render(hits);
    });
    q.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { list.hidden = true; q.blur(); }
      if (e.key === "Enter") { var f = $("a", list); if (f) f.click(); }
    });
    document.addEventListener("click", function (e) { if (!e.target.closest(".search")) list.hidden = true; });
  }

  /* ---------- Lightbox ---------- */
  function openLightbox(src, cap) {
    var lb = $("#lightbox"); if (!lb) return;
    $("#lb-img").src = src; $("#lb-img").alt = "Captura: " + cap; $("#lb-cap").textContent = cap;
    lb.hidden = false; document.body.style.overflow = "hidden";
    $(".lb-close", lb).focus();
  }
  function closeLightbox() { var lb = $("#lightbox"); if (!lb || lb.hidden) return; lb.hidden = true; document.body.style.overflow = ""; }
  function initLightbox() {
    var lb = $("#lightbox"); if (!lb) return;
    lb.addEventListener("click", function (e) { if (e.target === lb || e.target.classList.contains("lb-close")) closeLightbox(); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeLightbox();
      if (!lb.hidden) return;
      if (e.target && /input|textarea/i.test(e.target.tagName)) return;
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        var vis = $$(".guide").filter(function (g) { var r = g.getBoundingClientRect(); return r.top < innerHeight * .6 && r.bottom > innerHeight * .3; })[0];
        var act = vis && $(".topic.is-active", vis), p = act && players[act.id];
        if (p && p.show && !act.classList.contains("is-gallery")) { if (p.stop) p.stop(); p.show(p.i + (e.key === "ArrowRight" ? 1 : -1)); }
      }
    });
  }

  /* ---------- Share ---------- */
  function initShare() {
    var b = $("#share"); if (!b) return;
    b.addEventListener("click", function () {
      var data = { title: "Guía rápida para agencias · Grupo GEA", text: "Todo GEA, en un minuto: banners, tu web, contenidos y CRM.", url: location.href.split("#")[0] };
      if (navigator.share) { navigator.share(data).catch(function () { /* cancelado */ }); return; }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(data.url).then(function () { toast("Link copiado. ¡Pegalo donde quieras!"); }, function () { toast(data.url); });
      } else { toast(data.url); }
    });
  }

  /* ---------- Tamano de letra y ayuda ---------- */
  function initA11y() {
    var fs = $("#fs");
    if (fs) fs.addEventListener("click", function () {
      var cur = document.documentElement.getAttribute("data-fs") || "0";
      var nx = String((+cur + 1) % 3);
      document.documentElement.setAttribute("data-fs", nx);
      try { localStorage.setItem("gea-fs", nx); } catch (e) { /* noop */ }
      toast(["Letra normal", "Letra grande", "Letra extra grande"][+nx]);
    });
    var fab = $("#helpfab"), panel = $("#helppanel"); if (!fab || !panel) return;
    function set(open) { panel.hidden = !open; fab.setAttribute("aria-expanded", open); if (open) { var c = $(".hp-close", panel); if (c) c.focus(); } else fab.focus(); }
    fab.addEventListener("click", function () { set(panel.hidden); });
    $(".hp-close", panel).addEventListener("click", function () { set(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !panel.hidden) set(false); });
  }

  /* ---------- Current section in nav ---------- */
  function initSpy() {
    if (!("IntersectionObserver" in window)) return;
    var links = $$(".topnav a");
    var map = {}; links.forEach(function (a) { map[a.getAttribute("href").slice(1)] = a; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting && map[en.target.id]) { links.forEach(function (l) { l.classList.remove("is-current"); }); map[en.target.id].classList.add("is-current"); }
      });
    }, { rootMargin: "-35% 0px -55% 0px", threshold: 0 });
    Object.keys(map).forEach(function (id) { var el = document.getElementById(id); if (el) io.observe(el); });
  }

  function boot() {
    safe(initGuides, "initGuides");
    safe(initSearch, "initSearch");
    safe(initLightbox, "initLightbox");
    safe(initShare, "initShare");
    safe(initLinks, "initLinks");
    safe(initRotator, "initRotator");
    safe(initTilt, "initTilt");
    safe(initA11y, "initA11y");
    document.documentElement.classList.add("is-enhanced");
    safe(initReveal, "initReveal");
    safe(initHero, "initHero");
    safe(initParallax, "initParallax");
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
