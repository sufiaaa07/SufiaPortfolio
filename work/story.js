// Moves the ribbon text with the scroll, and fans the cards around the one in the middle.
(function () {
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var texts = still ? [] : [].slice.call(document.querySelectorAll('.ribbon textPath'));
  var fan = document.querySelector('.fan'), bar = document.querySelector('.track i');
  function ribbons() {
    texts.forEach(function (t) {
      var r = t.closest('.ribbon').getBoundingClientRect();
      if (r.bottom > 0 && r.top < innerHeight) t.setAttribute('startOffset', Math.round(-r.top * 0.35) - 330);
    });
  }
  function cards() {
    var mid = innerWidth / 2, on = null, best = 1e9;
    [].forEach.call(fan.children, function (c) {
      var x = c.offsetLeft - fan.scrollLeft + c.offsetWidth / 2 - mid, d = x / 348;
      if (!still) c.style.transform = 'translateY(' + Math.min(d * d * 9, 80) + 'px) rotate(' + Math.max(-14, Math.min(14, d * 4)) + 'deg)';
      if (Math.abs(x) < best) { best = Math.abs(x); on = c; }
    });
    [].forEach.call(fan.children, function (c) { c.classList.toggle('on', c === on); });
    var max = fan.scrollWidth - fan.clientWidth;
    if (bar) bar.style.width = 15 + 85 * (max ? fan.scrollLeft / max : 1) + '%';
  }
  function soon(fn) { var q; return function () { if (!q) q = requestAnimationFrame(function () { q = 0; fn(); }); }; }
  addEventListener('scroll', soon(ribbons), { passive: true }); ribbons();
  if (fan) {
    fan.addEventListener('scroll', soon(cards), { passive: true });
    addEventListener('resize', soon(cards));
    var first = fan.children[+fan.dataset.start || 0];
    fan.scrollLeft = first.offsetLeft + first.offsetWidth / 2 - innerWidth / 2; cards();
    fan.addEventListener('click', function (e) {
      var c = e.target.closest('article');
      if (c) fan.scrollTo({ left: c.offsetLeft + c.offsetWidth / 2 - innerWidth / 2, behavior: still ? 'auto' : 'smooth' });
    });
  }
})();
