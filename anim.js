// Animations du portfolio
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Les pilules de la une se déplacent à la souris ou au doigt
  document.querySelectorAll('.pill').forEach(function (pill) {
    var startX, startY, baseX = 0, baseY = 0;
    pill.addEventListener('pointerdown', function (e) {
      pill.setPointerCapture(e.pointerId);
      pill.classList.add('dragging');
      startX = e.clientX - baseX; startY = e.clientY - baseY;
    });
    pill.addEventListener('pointermove', function (e) {
      if (!pill.classList.contains('dragging')) return;
      baseX = e.clientX - startX; baseY = e.clientY - startY;
      pill.style.setProperty('--dx', baseX + 'px');
      pill.style.setProperty('--dy', baseY + 'px');
    });
    ['pointerup', 'pointercancel'].forEach(function (t) {
      pill.addEventListener(t, function () { pill.classList.remove('dragging'); });
    });
  });

  // 2. Les blocs apparaissent quand on arrive dessus
  var targets = document.querySelectorAll('.edito .big, .section-head, .row, .interview > *, .ours li, .mail');
  if (!reduce && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    targets.forEach(function (el, i) {
      el.classList.add('reveal');
      if (el.matches('.row, .ours li')) el.style.transitionDelay = (Array.prototype.indexOf.call(el.parentNode.children, el) * 0.08) + 's';
      io.observe(el);
    });
  }

  // 3. Sur le sommaire, une vignette colorée suit la souris
  var peek = document.createElement('div');
  peek.className = 'peek';
  document.body.appendChild(peek);
  document.querySelectorAll('.row').forEach(function (row) {
    var summary = row.querySelector('summary');
    summary.addEventListener('mouseenter', function () {
      if (row.open) return;
      var v = row.querySelector('.visual');
      peek.innerHTML = v ? v.innerHTML : '';
      peek.style.background = getComputedStyle(row).getPropertyValue('--c');
      peek.classList.add('on');
    });
    summary.addEventListener('mouseleave', function () { peek.classList.remove('on'); });
    summary.addEventListener('click', function () { peek.classList.remove('on'); });
    summary.addEventListener('mousemove', function (e) {
      peek.style.transform = 'translate(' + (e.clientX + 24) + 'px,' + (e.clientY - 80) + 'px) rotate(-6deg)';
    });
  });
})();
