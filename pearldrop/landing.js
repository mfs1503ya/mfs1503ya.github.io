(function () {
  // Respect reduced motion: show the poster instead of a looping clip.
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var v = document.querySelector('.phone video');
    if (v) { v.removeAttribute('autoplay'); v.pause(); v.controls = true; }
  }
  // Put the visitor's own store first. Desktop keeps both in their default order.
  var ua = navigator.userAgent || '';
  var ios = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  var os = ios ? 'ios' : /Android/.test(ua) ? 'android' : '';
  if (!os) return;
  document.querySelectorAll('.store[data-os="' + os + '"]').forEach(function (a) { a.classList.add('first'); });
})();
