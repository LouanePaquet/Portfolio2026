// Animations au défilement, façon apple.com
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var tracked = [].slice.call(document.querySelectorAll('[data-track]'));

  // 1. Le manifeste : on découpe le texte en mots
  var highlight = ['envie', 'engager', 'want', 'involved', 'événements', 'events', 'contenus', 'content'];
  document.querySelectorAll('.words').forEach(function (p) {
    p.innerHTML = p.textContent.trim().split(/\s+/).map(function (w) {
      var clean = w.toLowerCase().replace(/[^a-zàâçéèêëîïôûùüÿ']/g, '');
      var hl = highlight.some(function (h) { return clean.indexOf(h) !== -1; });
      return '<span class="w' + (hl ? ' hl' : '') + '">' + w + '</span>';
    }).join(' ');
  });

  // 2. Projets : distance à parcourir horizontalement
  var track = document.querySelector('.track');
  function measure() {
    if (track) track.style.setProperty('--shift', Math.max(0, track.scrollWidth - window.innerWidth) + 'px');
  }

  // 3. À chaque défilement, on calcule la progression (0 → 1) de chaque section
  function update() {
    var vh = window.innerHeight;
    tracked.forEach(function (el) {
      var r = el.getBoundingClientRect();
      var total = el.classList.contains('journey') ? r.height + vh * .2 : r.height - vh;
      var start = el.classList.contains('journey') ? vh * .8 : 0;
      var p = total > 0 ? (start - r.top) / total : 0;
      p = Math.min(1, Math.max(0, p));
      el.style.setProperty('--p', p.toFixed(4));
      if (el.classList.contains('manifesto')) {
        var words = [].filter.call(el.querySelectorAll('.w'), function (w) { return w.offsetParent !== null; });
        var n = Math.round(p * 1.25 * words.length);
        words.forEach(function (w, i) { w.classList.toggle('on', i < n); });
      }
    });
    document.getElementById('nav').classList.toggle('scrolled', window.scrollY > 10);
  }

  // 4. Les blocs .reveal apparaissent en douceur
  var reveals = document.querySelectorAll('.reveal');
  if (reduce || !('IntersectionObserver' in window)) {
    reveals.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.15 });
    reveals.forEach(function (el, i) {
      if (el.parentNode.classList.contains('chips')) el.style.transitionDelay = (i % 6) * 0.08 + 's';
      io.observe(el);
    });
  }

  var ticking = false;
  function onScroll() {
    if (!ticking) { requestAnimationFrame(function () { update(); ticking = false; }); ticking = true; }
  }
  measure(); update();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', function () { measure(); update(); });
  document.addEventListener('langchange', function () { measure(); update(); });
  if (document.fonts) document.fonts.ready.then(function () { measure(); update(); });
})();
