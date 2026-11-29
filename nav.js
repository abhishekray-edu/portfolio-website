// Marks the nav link for the section being read, draws the reading
// progress line. The page works without it.
(function () {
  document.documentElement.classList.add('js');
  var links = Array.prototype.slice.call(document.querySelectorAll('.nav a[href^="#"]'));
  var sections = links.map(function (a) { return document.querySelector(a.getAttribute('href')); });
  var bar = document.querySelector('.bar');
  var progress = document.querySelector('.progress span');
  var plinks = Array.prototype.slice.call(document.querySelectorAll('.index a[href^="#"]'));
  var projects = plinks.map(function (a) { return document.querySelector(a.getAttribute('href')); });
  var projSection = document.getElementById('projects');
  var ticking = false;

  function update() {
    ticking = false;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    var line = window.scrollY + bar.offsetHeight + window.innerHeight * 0.25;
    var current = -1;
    sections.forEach(function (s, i) {
      if (s && s.getBoundingClientRect().top + window.scrollY <= line) current = i;
    });
    if (window.scrollY >= max - 2) current = sections.length - 1;
    links.forEach(function (a, i) {
      if (i === current) a.setAttribute('aria-current', 'location');
      else a.removeAttribute('aria-current');
    });
    var line2 = window.scrollY + bar.offsetHeight + window.innerHeight * 0.2;
    var inProjects = projSection &&
      projSection.getBoundingClientRect().top + window.scrollY <= line2 &&
      projSection.getBoundingClientRect().bottom + window.scrollY > line2;
    var cur = -1;
    if (inProjects) {
      projects.forEach(function (p, i) {
        if (p && p.getBoundingClientRect().top + window.scrollY <= line2) cur = i;
      });
      if (cur < 0) cur = 0;
    }
    plinks.forEach(function (a, i) {
      if (i === cur) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
    if (progress) {
      var p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      progress.style.transform = 'scaleX(' + p.toFixed(4) + ')';
    }
  }

  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
  }, { passive: true });
  window.addEventListener('resize', update);
  update();
})();
