document.addEventListener('DOMContentLoaded', function () {
  var appShell = document.getElementById('app-shell');
  var navListEl = document.getElementById('nav-list');
  var markdownContent = document.getElementById('markdown-content');
  var logoLink = document.getElementById('logo-link');
  var logoImg = document.getElementById('logo-img');
  var breadcrumbEl = document.getElementById('breadcrumb');
  var tocEl = document.getElementById('toc');
  var tocListEl = document.getElementById('toc-list');
  var pageNavEl = document.getElementById('page-nav');
  var searchInput = document.getElementById('nav-search');
  var mobileMenuToggle = document.getElementById('mobile-menu-toggle');
  var sidebarOverlay = document.getElementById('sidebar-overlay');
  var themeToggle = document.getElementById('theme-toggle');
  var themeToggleIcon = document.getElementById('theme-toggle-icon');
  var themeToggleLabel = document.getElementById('theme-toggle-label');

  // --------------------------------------------------------------------
  // Sidebar: built from nav.json rather than hand-written HTML, so a new
  // chapter/page only needs an entry in that file (see
  // scripts/generate_nav.py, which can write it for you by scanning
  // pages/ for page directories) instead of hand-edited nav markup.
  // --------------------------------------------------------------------
  function buildNavDom(chapters) {
    navListEl.innerHTML = '';
    chapters.forEach(function (chapter, index) {
      var li = document.createElement('li');
      li.className = 'nav-item';

      var button = document.createElement('button');
      button.className = 'nav-button';
      button.setAttribute('data-target', chapter.id);

      var num = document.createElement('span');
      num.className = 'nav-num';
      num.textContent = String(index + 1).padStart(2, '0');

      var label = document.createElement('span');
      label.className = 'nav-label';
      label.textContent = chapter.title;

      button.appendChild(num);
      button.appendChild(label);
      button.insertAdjacentHTML('beforeend', '<svg class="icon chevron"><use href="#icon-chevron"></use></svg>');
      li.appendChild(button);

      var subNav = document.createElement('ul');
      subNav.className = 'sub-nav';
      (chapter.pages || []).forEach(function (page) {
        var subLi = document.createElement('li');
        var subButton = document.createElement('button');
        subButton.className = 'sub-nav-button';
        subButton.setAttribute('data-target', chapter.id + '/' + page.id);
        subButton.textContent = page.title;
        subLi.appendChild(subButton);
        subNav.appendChild(subLi);
      });
      li.appendChild(subNav);

      navListEl.appendChild(li);
    });
  }

  // --------------------------------------------------------------------
  // Build a flat, ordered map of every real page in the manual, straight
  // from the loaded nav.json. Chapters themselves have no page (no
  // landing/overview file) -- they're purely an expand/collapse grouping
  // -- so only their label is recorded, for breadcrumbs, keyed separately
  // from the navigable page list.
  // --------------------------------------------------------------------
  var pageOrder = [];
  var pageMeta = {};
  var chapterLabels = {};

  function registerPage(target, label, chapterLabel) {
    pageMeta[target] = { label: label, chapterLabel: chapterLabel };
    pageOrder.push(target);
  }

  function buildPageIndex(chapters) {
    registerPage('home', 'Home', null);
    chapters.forEach(function (chapter) {
      chapterLabels[chapter.id] = chapter.title;
      (chapter.pages || []).forEach(function (page) {
        registerPage(chapter.id + '/' + page.id, page.title, chapter.title);
      });
    });
  }

  var currentTarget = null;

  // --------------------------------------------------------------------
  // Markdown loading + rendering
  // --------------------------------------------------------------------
  function slugify(text) {
    return text
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-');
  }

  // A page's own images/videos live right next to its index.md. Plain
  // relative filenames ("screenshot.png") are resolved against the page's
  // own folder; anything already absolute (a URL, or a site-root path
  // starting with "/") is left untouched.
  function isBareRelativePath(src) {
    if (!src) return false;
    return !/^([a-z][a-z0-9+.-]*:)?\/\//i.test(src) && src.charAt(0) !== '/';
  }

  function resolvePageAssets(target) {
    var baseDir = 'pages/' + target + '/';
    ['img', 'video', 'source'].forEach(function (tag) {
      markdownContent.querySelectorAll(tag + '[src]').forEach(function (el) {
        var src = el.getAttribute('src');
        if (isBareRelativePath(src)) el.setAttribute('src', baseDir + src);
      });
    });
  }

  function postProcessContent(target) {
    resolvePageAssets(target);

    // Assign stable ids to headings so the "On this page" TOC can link to them.
    var seen = {};
    markdownContent.querySelectorAll('h2, h3').forEach(function (heading) {
      var base = 'sec-' + slugify(heading.textContent);
      var id = base;
      var i = 2;
      while (seen[id]) {
        id = base + '-' + i;
        i++;
      }
      seen[id] = true;
      heading.id = id;
    });
  }

  function buildToc() {
    var headings = markdownContent.querySelectorAll('h2');
    tocListEl.innerHTML = '';
    if (headings.length === 0) {
      tocEl.classList.add('is-empty');
      return;
    }
    tocEl.classList.remove('is-empty');
    headings.forEach(function (heading) {
      var li = document.createElement('li');
      var a = document.createElement('a');
      a.href = '#' + heading.id;
      a.textContent = heading.textContent;
      a.addEventListener('click', function (e) {
        e.preventDefault();
        heading.scrollIntoView({ behavior: 'smooth', block: 'start' });
        history.replaceState(null, '', '#' + currentTarget);
      });
      li.appendChild(a);
      tocListEl.appendChild(li);
    });
    setupScrollSpy(headings);
  }

  var scrollSpyObserver = null;
  function setupScrollSpy(headings) {
    if (scrollSpyObserver) scrollSpyObserver.disconnect();
    var tocLinks = Array.prototype.slice.call(tocListEl.querySelectorAll('a'));
    scrollSpyObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          var link = tocListEl.querySelector('a[href="#' + entry.target.id + '"]');
          if (!link) return;
          if (entry.isIntersecting) {
            tocLinks.forEach(function (l) { l.classList.remove('active'); });
            link.classList.add('active');
          }
        });
      },
      { rootMargin: '-15% 0px -70% 0px', threshold: 0 }
    );
    headings.forEach(function (h) { scrollSpyObserver.observe(h); });
  }

  function buildBreadcrumb(target) {
    var meta = pageMeta[target];
    breadcrumbEl.innerHTML = '';

    var crumbs = [{ label: 'Home', target: 'home' }];
    if (target !== 'home') {
      // The chapter itself has no page to link to — it's just a grouping.
      crumbs.push({ label: meta.chapterLabel, target: null });
      crumbs.push({ label: meta.label, target: null });
    }

    crumbs.forEach(function (crumb, i) {
      if (i > 0) {
        var sep = document.createElement('span');
        sep.className = 'sep';
        sep.textContent = '/';
        breadcrumbEl.appendChild(sep);
      }
      if (crumb.target) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.textContent = crumb.label;
        btn.addEventListener('click', function () { navigateTo(crumb.target); });
        breadcrumbEl.appendChild(btn);
      } else {
        var span = document.createElement('span');
        span.className = 'crumb-current';
        span.textContent = crumb.label;
        breadcrumbEl.appendChild(span);
      }
    });
  }

  function buildPageNav(target) {
    var idx = pageOrder.indexOf(target);
    pageNavEl.innerHTML = '';

    var prevTarget = idx > 0 ? pageOrder[idx - 1] : null;
    var nextTarget = idx >= 0 && idx < pageOrder.length - 1 ? pageOrder[idx + 1] : null;

    if (prevTarget) pageNavEl.appendChild(makePageNavLink(prevTarget, 'prev'));
    if (nextTarget) pageNavEl.appendChild(makePageNavLink(nextTarget, 'next'));
  }

  function makePageNavLink(target, direction) {
    var meta = pageMeta[target];
    var a = document.createElement('a');
    a.href = '#' + target;
    a.className = 'page-nav-link ' + direction;
    a.addEventListener('click', function (e) {
      e.preventDefault();
      navigateTo(target);
    });

    var dirLabel = document.createElement('span');
    dirLabel.className = 'page-nav-direction';
    var icon = direction === 'prev'
      ? '<svg class="icon"><use href="#icon-arrow-left"></use></svg> Previous'
      : 'Next <svg class="icon"><use href="#icon-arrow-right"></use></svg>';
    dirLabel.innerHTML = icon;

    var title = document.createElement('span');
    title.className = 'page-nav-title';
    title.textContent = target === 'home' ? meta.label : meta.chapterLabel + ': ' + meta.label;

    a.appendChild(dirLabel);
    a.appendChild(title);
    return a;
  }

  function setActiveNav(target) {
    document.querySelectorAll('.nav-button').forEach(function (btn) { btn.classList.remove('active'); });
    document.querySelectorAll('.sub-nav-button').forEach(function (btn) { btn.classList.remove('active'); });
    document.querySelectorAll('.nav-item').forEach(function (item) { item.classList.remove('expanded'); });

    if (target === 'home') return;

    var chapterTarget = target.split('/')[0];
    var chapterBtn = document.querySelector('.nav-button[data-target="' + chapterTarget + '"]');
    if (chapterBtn) {
      chapterBtn.classList.add('active');
      var item = chapterBtn.closest('.nav-item');
      if (item) {
        item.classList.add('expanded');
        item.scrollIntoView({ block: 'nearest' });
      }
    }
    var subBtn = document.querySelector('.sub-nav-button[data-target="' + target + '"]');
    if (subBtn) subBtn.classList.add('active');
  }

  function loadMarkdown(target) {
    return fetch('pages/' + target + '/index.md')
      .then(function (response) {
        if (!response.ok) throw new Error('File not found');
        return response.text();
      })
      .then(function (text) {
        markdownContent.innerHTML = marked.parse(text);
        postProcessContent(target);
        buildToc();
      })
      .catch(function (err) {
        console.error('Error loading markdown:', err);
        markdownContent.innerHTML = '<p>Error loading content: ' + err.message + '</p>';
        tocListEl.innerHTML = '';
        tocEl.classList.add('is-empty');
      });
  }

  function navigateTo(target) {
    if (!pageMeta[target]) target = 'home';
    var isFirstLoad = currentTarget === null;
    currentTarget = target;
    loadMarkdown(target).then(function () {
      document.querySelector('.content-wrapper').scrollTop = 0;
      window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
    });
    setActiveNav(target);
    buildBreadcrumb(target);
    buildPageNav(target);
    if (window.location.hash !== '#' + target) {
      // The first load corrects the URL in place; later page changes add a Back/Forward entry.
      history[isFirstLoad ? 'replaceState' : 'pushState'](null, '', '#' + target);
    }
    closeMobileNav();
  }

  // Back/Forward and edited URLs change only the hash. Hashes that aren't
  // pages (e.g. a heading anchor) are left to the browser.
  window.addEventListener('hashchange', function () {
    var target = window.location.hash.slice(1) || 'home';
    if (pageMeta[target] && target !== currentTarget) navigateTo(target);
  });

  // --------------------------------------------------------------------
  // Nav click wiring (event delegation -- works no matter how the sidebar
  // DOM was built or rebuilt).
  // --------------------------------------------------------------------
  navListEl.addEventListener('click', function (e) {
    var subButton = e.target.closest('.sub-nav-button');
    if (subButton) {
      navigateTo(subButton.getAttribute('data-target'));
      return;
    }
    // Chapters have no page of their own — clicking one only expands or
    // collapses its list of pages.
    var chapterButton = e.target.closest('.nav-button');
    if (chapterButton) {
      var item = chapterButton.closest('.nav-item');
      if (item) item.classList.toggle('expanded');
    }
  });

  if (logoLink) {
    logoLink.addEventListener('click', function (e) {
      e.preventDefault();
      navigateTo('home');
    });
  }

  // In-page content links like [Fields](#fields/charge-density) navigate via the SPA router
  // when the anchor matches a known page; anything else (e.g. TOC anchors,
  // or genuine external links) behaves normally.
  markdownContent.addEventListener('click', function (e) {
    var a = e.target.closest('a');
    if (!a) return;
    var href = a.getAttribute('href') || '';
    if (href.charAt(0) !== '#') return;
    var target = href.slice(1);
    if (pageMeta[target]) {
      e.preventDefault();
      navigateTo(target);
    }
  });

  // --------------------------------------------------------------------
  // Sidebar search filter
  // --------------------------------------------------------------------
  if (searchInput) {
    searchInput.addEventListener('input', function () {
      var query = this.value.trim().toLowerCase();
      document.querySelectorAll('.nav-item').forEach(function (item) {
        var mainLabel = item.querySelector('.nav-label').textContent.toLowerCase();
        var subButtons = Array.prototype.slice.call(item.querySelectorAll('.sub-nav-button'));
        var subMatches = subButtons.filter(function (b) {
          return b.textContent.toLowerCase().indexOf(query) !== -1;
        });
        var matches = query === '' || mainLabel.indexOf(query) !== -1 || subMatches.length > 0;

        item.classList.toggle('is-hidden', !matches);

        if (query !== '' && matches) {
          item.classList.add('expanded');
        } else if (query === '') {
          var btn = item.querySelector('.nav-button');
          item.classList.toggle('expanded', btn.classList.contains('active'));
        }
      });
    });
  }

  // --------------------------------------------------------------------
  // Mobile off-canvas nav
  // --------------------------------------------------------------------
  function closeMobileNav() { appShell.classList.remove('nav-open'); }

  if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', function () {
      appShell.classList.toggle('nav-open');
    });
  }
  if (sidebarOverlay) {
    sidebarOverlay.addEventListener('click', closeMobileNav);
  }

  // --------------------------------------------------------------------
  // Theme toggle (persisted in localStorage)
  // --------------------------------------------------------------------
  var THEME_KEY = 'crysviz-docs-theme';

  var LOGO_DARK = './data/CrysViz_logo_clear_back_beta.png';
  var LOGO_LIGHT = './data/CrysViz_logo_clear_back_black_lettering.png';

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    var isDark = theme === 'dark';
    themeToggleIcon.innerHTML = '<use href="#icon-' + (isDark ? 'sun' : 'moon') + '"></use>';
    themeToggleLabel.textContent = isDark ? 'Light mode' : 'Dark mode';
    if (logoImg) logoImg.src = isDark ? LOGO_DARK : LOGO_LIGHT;
  }

  var storedTheme = null;
  try { storedTheme = localStorage.getItem(THEME_KEY); } catch (e) { /* storage unavailable */ }
  applyTheme(storedTheme === 'light' ? 'light' : 'dark');

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      var current = document.documentElement.getAttribute('data-theme');
      var next = current === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      try { localStorage.setItem(THEME_KEY, next); } catch (e) { /* storage unavailable */ }
    });
  }

  // --------------------------------------------------------------------
  // Boot: load nav.json, build the sidebar from it, then load the
  // initial page (a deep link from the URL hash, else home).
  // --------------------------------------------------------------------
  fetch('nav.json')
    .then(function (response) {
      if (!response.ok) throw new Error('nav.json not found (' + response.status + ')');
      return response.json();
    })
    .then(function (data) {
      var chapters = data.chapters || [];
      buildNavDom(chapters);
      buildPageIndex(chapters);

      var initialTarget = window.location.hash ? window.location.hash.slice(1) : 'home';
      navigateTo(pageMeta[initialTarget] ? initialTarget : 'home');
    })
    .catch(function (err) {
      console.error('Failed to load navigation:', err);
      markdownContent.innerHTML = '<p>Failed to load the site navigation (nav.json). ' + err.message + '</p>';
    });
});
