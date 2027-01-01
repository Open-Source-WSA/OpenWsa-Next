/* ==========================================================================
   OpenWsa Next — Documentation portal
   Vanilla JavaScript, no dependencies, no network requests.
   ========================================================================== */
(function () {
  'use strict';

  var doc = document;
  var root = doc.documentElement;
  var reduceMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  function $(sel, ctx) { return (ctx || doc).querySelector(sel); }
  function $all(sel, ctx) { return Array.prototype.slice.call((ctx || doc).querySelectorAll(sel)); }

  /* ----------------------------------------------------------------------
     Theme toggle (localStorage + prefers-color-scheme fallback)
     ---------------------------------------------------------------------- */
  var THEME_KEY = 'openwsa-docs-theme';
  var themeToggle = $('#theme-toggle');

  function currentTheme() {
    return root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
  }

  function applyTheme(theme, persist) {
    root.setAttribute('data-theme', theme);
    if (persist) {
      try { localStorage.setItem(THEME_KEY, theme); } catch (e) { /* ignore */ }
    }
    if (themeToggle) {
      var next = theme === 'dark' ? 'light' : 'dark';
      themeToggle.setAttribute('aria-label', 'Switch to ' + next + ' theme');
      themeToggle.setAttribute('title', 'Switch to ' + next + ' theme');
      themeToggle.setAttribute('aria-pressed', theme === 'light' ? 'true' : 'false');
    }
  }

  if (themeToggle) {
    applyTheme(currentTheme(), false);
    themeToggle.addEventListener('click', function () {
      applyTheme(currentTheme() === 'dark' ? 'light' : 'dark', true);
    });
  }

  /* ----------------------------------------------------------------------
     Mobile navigation
     ---------------------------------------------------------------------- */
  var navToggle = $('#nav-toggle');
  var siteNav = $('#site-nav');

  function setNav(open) {
    if (!navToggle || !siteNav) { return; }
    siteNav.classList.toggle('is-open', open);
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }

  if (navToggle && siteNav) {
    navToggle.addEventListener('click', function (event) {
      event.stopPropagation();
      setNav(!siteNav.classList.contains('is-open'));
    });

    $all('a', siteNav).forEach(function (link) {
      link.addEventListener('click', function () { setNav(false); });
    });

    doc.addEventListener('click', function (event) {
      if (!siteNav.classList.contains('is-open')) { return; }
      if (siteNav.contains(event.target) || navToggle.contains(event.target)) { return; }
      setNav(false);
    });

    doc.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && siteNav.classList.contains('is-open')) {
        setNav(false);
        navToggle.focus();
      }
    });
  }

  /* ----------------------------------------------------------------------
     Scroll progress + scroll spy
     ---------------------------------------------------------------------- */
  var progress = $('#scroll-progress');
  var navLinks = $all('#site-nav a[href^="#"]');
  var spySections = navLinks
    .map(function (link) { return doc.getElementById(link.getAttribute('href').slice(1)); })
    .filter(Boolean);

  function onScroll() {
    var height = doc.documentElement.scrollHeight - window.innerHeight;
    var ratio = height > 0 ? Math.min(1, Math.max(0, window.scrollY / height)) : 0;
    if (progress) { progress.style.width = (ratio * 100).toFixed(2) + '%'; }

    if (spySections.length) {
      var probe = window.scrollY + 130;
      var activeId = '';
      spySections.forEach(function (section) {
        if (section.offsetTop <= probe) { activeId = section.id; }
      });
      navLinks.forEach(function (link) {
        var isCurrent = link.getAttribute('href') === '#' + activeId;
        link.classList.toggle('is-current', isCurrent);
        if (isCurrent) { link.setAttribute('aria-current', 'location'); }
        else { link.removeAttribute('aria-current'); }
      });
    }
  }

  if ('requestAnimationFrame' in window) {
    var ticking = false;
    window.addEventListener('scroll', function () {
      if (ticking) { return; }
      ticking = true;
      window.requestAnimationFrame(function () {
        onScroll();
        ticking = false;
      });
    }, { passive: true });
    window.addEventListener('resize', onScroll);
    onScroll();
  }

  /* ----------------------------------------------------------------------
     Reveal-on-scroll
     The gentle rise-in is a CSS scroll-driven animation (see styles.css),
     so there is no JavaScript observer to fail: content is always visible
     without JS, in older browsers, and under prefers-reduced-motion.
     ---------------------------------------------------------------------- */

  /* ----------------------------------------------------------------------
     Diagram tabs (accessible tablist)
     ---------------------------------------------------------------------- */
  var diagramTabs = $all('.diagram-tabs [role="tab"]');
  var diagramImg = $('#diagram-img');
  var diagramCaption = $('#diagram-caption-text');
  var diagramDocLink = $('#diagram-doc-link');
  var diagramPanel = $('#diagram-panel');
  var DOC_BASE = 'https://github.com/Open-Source-WSA/OpenWsa-Next/blob/main/docs/';

  function selectDiagram(tab, focus) {
    if (!tab || !diagramImg) { return; }
    diagramTabs.forEach(function (item) {
      var active = item === tab;
      item.classList.toggle('is-active', active);
      item.setAttribute('aria-selected', active ? 'true' : 'false');
      item.tabIndex = active ? 0 : -1;
    });
    if (focus) { tab.focus(); }
    diagramImg.src = tab.dataset.src;
    diagramImg.alt = tab.dataset.alt || '';
    if (diagramCaption) { diagramCaption.textContent = tab.dataset.caption || ''; }
    if (diagramDocLink && tab.dataset.doc) { diagramDocLink.href = DOC_BASE + tab.dataset.doc; }
    if (diagramPanel) { diagramPanel.setAttribute('aria-labelledby', tab.id); }
  }

  if (diagramTabs.length) {
    diagramTabs.forEach(function (tab, index) {
      tab.addEventListener('click', function () { selectDiagram(tab, false); });
      tab.addEventListener('keydown', function (event) {
        var nextIndex = null;
        if (event.key === 'ArrowRight') { nextIndex = (index + 1) % diagramTabs.length; }
        else if (event.key === 'ArrowLeft') { nextIndex = (index - 1 + diagramTabs.length) % diagramTabs.length; }
        else if (event.key === 'Home') { nextIndex = 0; }
        else if (event.key === 'End') { nextIndex = diagramTabs.length - 1; }
        if (nextIndex !== null) {
          event.preventDefault();
          selectDiagram(diagramTabs[nextIndex], true);
        }
      });
    });
  }

  /* ----------------------------------------------------------------------
     Package chooser filter
     ---------------------------------------------------------------------- */
  var packageButtons = $all('[data-package-filter]');
  var packageCards = $all('#package-grid .package-card');
  var packageEmpty = $('#package-empty');

  function filterPackages(filter) {
    var shown = 0;
    packageCards.forEach(function (card) {
      var tags = (card.dataset.tags || '').split(/\s+/);
      var match = filter === 'all' || tags.indexOf(filter) !== -1;
      card.hidden = !match;
      if (match) { shown += 1; }
    });
    packageButtons.forEach(function (button) {
      var active = button.dataset.packageFilter === filter && button.classList.contains('chip');
      if (button.classList.contains('chip')) {
        button.classList.toggle('is-active', active);
        button.setAttribute('aria-pressed', active ? 'true' : 'false');
      }
    });
    if (packageEmpty) { packageEmpty.hidden = shown !== 0; }
  }

  packageButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      filterPackages(button.dataset.packageFilter);
    });
  });

  /* ----------------------------------------------------------------------
     Guide search + audience filter
     ---------------------------------------------------------------------- */
  var guideCards = $all('#guide-grid .guide-card');
  var guideSearch = $('#guide-search');
  var guideFilterButtons = $all('[data-guide-filter]');
  var guideCount = $('#guide-count');
  var guideEmpty = $('#guide-empty');
  var guideReset = $('#guide-reset');
  var activeAudience = 'all';
  var searchTerm = '';

  function applyGuideFilters() {
    var term = searchTerm.trim().toLowerCase();
    var shown = 0;

    guideCards.forEach(function (card) {
      var audiences = (card.dataset.audience || '').split(/\s+/);
      var audienceMatch = activeAudience === 'all' || audiences.indexOf(activeAudience) !== -1;
      var haystack = (card.textContent || '').toLowerCase();
      var searchMatch = !term || haystack.indexOf(term) !== -1;
      var visible = audienceMatch && searchMatch;
      card.hidden = !visible;
      if (visible) { shown += 1; }
    });

    guideFilterButtons.forEach(function (button) {
      var active = button.dataset.guideFilter === activeAudience;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    if (guideCount) {
      guideCount.textContent = 'Showing ' + shown + ' of ' + guideCards.length + ' guides';
    }
    if (guideEmpty) { guideEmpty.hidden = shown !== 0; }
  }

  if (guideSearch) {
    guideSearch.addEventListener('input', function () {
      searchTerm = guideSearch.value;
      applyGuideFilters();
    });
  }

  guideFilterButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      activeAudience = button.dataset.guideFilter;
      applyGuideFilters();
    });
  });

  if (guideReset) {
    guideReset.addEventListener('click', function () {
      activeAudience = 'all';
      searchTerm = '';
      if (guideSearch) { guideSearch.value = ''; }
      applyGuideFilters();
    });
  }

  if (guideCards.length) { applyGuideFilters(); }

  /* ----------------------------------------------------------------------
     Copy buttons for code blocks
     ---------------------------------------------------------------------- */
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      try {
        var area = doc.createElement('textarea');
        area.value = text;
        area.setAttribute('readonly', '');
        area.style.position = 'fixed';
        area.style.top = '-1000px';
        area.style.opacity = '0';
        doc.body.appendChild(area);
        area.select();
        var ok = doc.execCommand('copy');
        doc.body.removeChild(area);
        if (ok) { resolve(); } else { reject(new Error('Copy failed')); }
      } catch (error) {
        reject(error);
      }
    });
  }

  $all('.code-block').forEach(function (block) {
    var button = $('.copy-btn', block);
    var code = $('code', block);
    if (!button || !code) { return; }
    var original = button.textContent;
    var timer = null;

    button.addEventListener('click', function () {
      copyText(code.textContent).then(function () {
        button.textContent = 'Copied!';
        button.classList.add('is-copied');
        if (timer) { window.clearTimeout(timer); }
        timer = window.setTimeout(function () {
          button.textContent = original;
          button.classList.remove('is-copied');
        }, 1700);
      }).catch(function () {
        button.textContent = 'Select & copy';
        if (timer) { window.clearTimeout(timer); }
        timer = window.setTimeout(function () { button.textContent = original; }, 1900);
      });
    });
  });
})();
