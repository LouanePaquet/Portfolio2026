// Animations du portfolio : apparition au défilement + mots qui tournent
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Les éléments .reveal apparaissent quand on arrive dessus
  var els = document.querySelectorAll('.reveal');
  if (reduce || !('IntersectionObserver' in window)) {
    els.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.15 });
    els.forEach(function (el, i) {
      el.style.transitionDelay = (el.closest('.hero') ? i * 0.12 : 0) + 's';
      io.observe(el);
    });
  }

  // 2. Les mots du titre changent toutes les 2 secondes
  if (!reduce) {
    document.querySelectorAll('.rotate').forEach(function (el) {
      var words = el.dataset.words.split('|'), i = 0;
      setInterval(function () {
        el.classList.add('out');
        setTimeout(function () {
          i = (i + 1) % words.length;
          el.textContent = words[i];
          el.classList.remove('out');
        }, 300);
      }, 2200);
    });
  }

  // 3. La barre du haut change quand on descend
  var top = document.querySelector('.top');
  window.addEventListener('scroll', function () {
    top.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });
})();
