// Publish the header height so anchors and the sticky sidebar clear it
(function () {
  var header = document.querySelector('.site-header');
  if (!header) return;

  function sync() {
    document.documentElement.style.setProperty('--site-header-height', header.offsetHeight + 'px');
  }

  sync();
  window.addEventListener('resize', sync);
  if (window.ResizeObserver) {
    new ResizeObserver(sync).observe(header);
  }

  // A fragment landing can happen before the height is known
  if (location.hash) {
    var id;
    try {
      id = decodeURIComponent(location.hash.slice(1));
    } catch (error) {
      return;
    }
    var target = document.getElementById(id);
    if (target && target.getBoundingClientRect().top < header.offsetHeight) {
      target.scrollIntoView({ block: 'start', behavior: 'instant' });
    }
  }
})();

// Close hamburger menu on link click / outside click / Escape
(function () {
  var toggle = document.getElementById('nav-toggle');
  if (!toggle) return;
  document.querySelectorAll('.nav-links a').forEach(function (a) {
    a.addEventListener('click', function () { toggle.checked = false; });
  });
  document.addEventListener('click', function (e) {
    if (!toggle.checked) return;
    var nav = document.querySelector('.site-header nav');
    if (nav && !nav.contains(e.target)) toggle.checked = false;
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') toggle.checked = false;
  });
})();

// Highlight the category you are scrolled to in the sidebar (categories page only)
(function () {
  var links = document.querySelectorAll('.sidebar-cats a[href*="#"]');
  var sections = document.querySelectorAll('.category-group[id]');
  if (!links.length || !sections.length) return;

  var byHash = {};
  Array.prototype.forEach.call(sections, function (section) {
    byHash['#' + section.id] = section;
  });

  function hashOf(link) {
    return new URL(link.href, location.href).hash;
  }

  function setActive(current) {
    Array.prototype.forEach.call(links, function (link) {
      var isCurrent = !!current && hashOf(link) === '#' + current.id;
      link.classList.toggle('is-active', isCurrent);
      if (isCurrent) {
        link.setAttribute('aria-current', 'true');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  var ticking = false;
  function update() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      ticking = false;
      var header = document.querySelector('.site-header');
      var offset = (header ? header.offsetHeight : 0) + 24;
      var current = null;
      for (var i = 0; i < sections.length; i++) {
        if (sections[i].getBoundingClientRect().top <= offset) {
          current = sections[i];
        } else {
          break;
        }
      }
      var atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      if (atBottom) current = sections[sections.length - 1];
      if (!current) current = sections[0];
      setActive(current);
    });
  }

  Array.prototype.forEach.call(links, function (link) {
    link.addEventListener('click', function (event) {
      var hash = hashOf(link);
      var target = byHash[hash];
      if (!target || location.hash !== hash) return;
      event.preventDefault();
      var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    });
  });

  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  window.addEventListener('hashchange', update);
  update();
})();
