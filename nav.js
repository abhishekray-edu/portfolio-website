// Marks the nav link for the section currently being read.
(function () {
  var links = Array.prototype.slice.call(document.querySelectorAll('.nav a[href^="#"]'));
  var sections = links.map(function (a) { return document.querySelector(a.getAttribute('href')); });
  var bar = document.querySelector('.bar');
  var ticking = false;

  function update() {
    ticking = false;
    var line = window.scrollY + bar.offsetHeight + window.innerHeight * 0.25;
    var current = -1;
    sections.forEach(function (s, i) {
      if (s && s.getBoundingClientRect().top + window.scrollY <= line) current = i;
    });
    var atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
    if (atBottom) current = sections.length - 1;
    links.forEach(function (a, i) {
      if (i === current) a.setAttribute('aria-current', 'location');
      else a.removeAttribute('aria-current');
    });
  }

  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
  }, { passive: true });
  window.addEventListener('resize', update);
  update();
})();
