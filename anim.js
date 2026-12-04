// Animations douces : les pages apparaissent quand on arrive dessus
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) return;
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.slide:not(.cover)').forEach(function (el) {
    el.classList.add('reveal');
    io.observe(el);
  });
})();

// Page d'entrée : on ouvre l'enveloppe au clic
(function () {
  var intro = document.getElementById('intro');
  var env = document.getElementById('open-envelope');
  if (!intro || !env) return;
  function open() {
    intro.classList.add('open');
    document.body.classList.remove('locked');
    setTimeout(function () { intro.remove(); }, 1800);
  }
  env.addEventListener('click', open);
})();
