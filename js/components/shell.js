/* ==========================================================================
   VOCES DEL TERRITORIO | GÉNEROS PERIODÍSTICOS UNAD
   shell.js — Encabezado, menú móvil, migas de pan, pie de página y modo iframe
   ========================================================================== */

(function (global) {
  'use strict';

  const VP = (global.VocesPortal = global.VocesPortal || {});

  function applyEmbedAwareness() {
    const H = VP.helpers;
    if (H.isEmbedParamActive() || H.isInIframe()) {
      document.body.classList.add('is-embedded');
      // Preservar ?embed=1 en enlaces internos estáticos del documento
      if (H.isEmbedParamActive()) {
        document.querySelectorAll('a[href]').forEach(function (link) {
          const href = link.getAttribute('href');
          if (!href || /^(https?:|mailto:|tel:|#)/i.test(href) || href.indexOf('embed=1') !== -1) {
            return;
          }
          if (href.indexOf('.html') !== -1) {
            const parts = href.split('#');
            const sep = parts[0].indexOf('?') !== -1 ? '&' : '?';
            link.setAttribute('href', parts[0] + sep + 'embed=1' + (parts[1] ? '#' + parts[1] : ''));
          }
        });
      }
      // Notificar altura al contenedor padre si escucha mensajes postMessage
      if (H.isInIframe()) {
        const notifyHeight = function () {
          try {
            global.parent.postMessage(
              { type: 'voces-territorio:resize', height: document.documentElement.scrollHeight },
              '*'
            );
          } catch (e) {
            // Silencioso ante políticas cross-origin
          }
        };
        global.addEventListener('load', notifyHeight);
        global.addEventListener('resize', notifyHeight);
        setTimeout(notifyHeight, 400);
      }
    }
  }

  function renderHeader() {
    const mount = document.getElementById('site-header-mount');
    if (!mount) return;

    const H = VP.helpers;
    const site = VP.DATA.site;
    const activeNav = document.body.getAttribute('data-nav-active') || 'inicio';

    const navItems = [
      { key: 'inicio', label: 'Inicio', href: H.resolveUrl('index.html') },
      { key: 'integrantes', label: 'Integrantes', href: H.resolveUrl('index.html#directorio-integrantes') },
      { key: 'publicaciones', label: 'Publicaciones', href: H.resolveUrl('index.html#archivo-publicaciones') },
      { key: 'perfil-yorly', label: 'Yorly Calderón', href: H.resolveUrl('autores/yorly-calderon.html') },
      { key: 'perfil-lorena', label: 'Lorena Cristancho', href: H.resolveUrl('autores/lorena-cristancho.html') }
    ];

    const desktopLinks = navItems.map(function (item) {
      const current = activeNav === item.key ? ' aria-current="page"' : '';
      return '<a class="site-nav__link" href="' + item.href + '"' + current + '>' + H.escapeHtml(item.label) + '</a>';
    }).join('');

    const mobileLinks = navItems.map(function (item) {
      const current = activeNav === item.key ? ' aria-current="page"' : '';
      return '<li><a class="mobile-nav__link" href="' + item.href + '"' + current + '>' + H.escapeHtml(item.label) + '</a></li>';
    }).join('');

    mount.innerHTML =
      '<div class="masthead-topbar">' +
        '<div class="container masthead-topbar__inner">' +
          '<span class="masthead-topbar__item"><span class="masthead-topbar__dot" aria-hidden="true"></span>' + H.escapeHtml(site.institution) + '</span>' +
          '<span class="masthead-topbar__item">' + H.escapeHtml(site.course) + ' (' + H.escapeHtml(site.courseCode) + ') · ' + H.escapeHtml(site.territory) + '</span>' +
        '</div>' +
      '</div>' +
      '<header class="site-header" role="banner">' +
        '<div class="container site-header__inner">' +
          '<a class="brand" href="' + H.resolveUrl('index.html') + '" aria-label="Voces del Territorio - Ir al inicio">' +
            '<span class="brand__monogram" aria-hidden="true">VT</span>' +
            '<span class="brand__text">' +
              '<span class="brand__title">' + H.escapeHtml(site.name) + '</span>' +
              '<span class="brand__subtitle">Géneros Periodísticos · UNAD</span>' +
            '</span>' +
          '</a>' +
          '<nav class="site-nav" aria-label="Navegación principal">' + desktopLinks + '</nav>' +
          '<button type="button" class="nav-toggle" id="nav-toggle-btn" aria-expanded="false" aria-controls="mobile-nav-panel">' +
            '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>' +
            '<span>Menú</span>' +
          '</button>' +
        '</div>' +
        '<nav class="mobile-nav" id="mobile-nav-panel" aria-label="Menú móvil">' +
          '<ul class="mobile-nav__list">' + mobileLinks + '</ul>' +
        '</nav>' +
      '</header>';

    const toggleBtn = document.getElementById('nav-toggle-btn');
    const mobilePanel = document.getElementById('mobile-nav-panel');
    if (toggleBtn && mobilePanel) {
      toggleBtn.addEventListener('click', function () {
        const isOpen = mobilePanel.classList.toggle('is-open');
        toggleBtn.setAttribute('aria-expanded', String(isOpen));
      });
      document.addEventListener('keydown', function (ev) {
        if (ev.key === 'Escape' && mobilePanel.classList.contains('is-open')) {
          mobilePanel.classList.remove('is-open');
          toggleBtn.setAttribute('aria-expanded', 'false');
          toggleBtn.focus();
        }
      });
      mobilePanel.querySelectorAll('a').forEach(function (a) {
        a.addEventListener('click', function () {
          mobilePanel.classList.remove('is-open');
          toggleBtn.setAttribute('aria-expanded', 'false');
        });
      });
    }
  }

  function renderFooter() {
    const mount = document.getElementById('site-footer-mount');
    if (!mount) return;

    const H = VP.helpers;
    const site = VP.DATA.site;
    const authors = VP.DATA.authors;

    const authorLinks = authors.map(function (a) {
      return '<li><a href="' + H.resolveUrl(a.profileUrl) + '">' + H.escapeHtml(a.name) + '</a></li>';
    }).join('');

    const phaseLinks = (VP.DATA.phases || [])
      .map(function (ph) {
        const baseHref = H.resolveUrl('index.html');
        const sep = baseHref.indexOf('?') !== -1 ? '&' : '?';
        const href = baseHref + sep + 'genero=' + encodeURIComponent(ph.genre) + '#archivo-publicaciones';
        return '<li><a href="' + href + '">' + H.escapeHtml(ph.label + '. ' + ph.genre) + '</a></li>';
      }).join('');

    mount.innerHTML =
      '<footer class="site-footer" role="contentinfo">' +
        '<div class="container">' +
          '<div class="footer-grid">' +
            '<div>' +
              '<p class="footer-title">' + H.escapeHtml(site.name) + '</p>' +
              '<p style="font-size:0.88rem;max-width:46ch;margin-bottom:0.75rem;">Portal académico de periodismo digital del curso <strong>' + H.escapeHtml(site.course) + '</strong> (Código ' + H.escapeHtml(site.courseCode) + '). Proyecto formativo orientado a la hipertextualidad, multimedialidad e interactividad desde el territorio.</p>' +
              '<p style="font-size:0.8rem;color:rgba(250,247,242,0.7);margin:0;">' + H.escapeHtml(site.institution) + '<br>' + H.escapeHtml(site.school) + ' · ' + H.escapeHtml(site.program) + '</p>' +
            '</div>' +
            '<div>' +
              '<p class="footer-heading">Fases y géneros</p>' +
              '<ul class="footer-links">' + phaseLinks + '</ul>' +
            '</div>' +
            '<div>' +
              '<p class="footer-heading">Directorio y navegación</p>' +
              '<ul class="footer-links">' +
                '<li><a href="' + H.resolveUrl('index.html') + '">Portada del portal</a></li>' +
                authorLinks +
                '<li><a href="' + H.resolveUrl('index.html#archivo-publicaciones') + '">Buscador y filtros por género</a></li>' +
                '<li><a href="' + H.resolveUrl('GOOGLE-SITES-INTEGRATION.html') + '">Guía de integración Google Sites</a></li>' +
              '</ul>' +
            '</div>' +
          '</div>' +
          '<div class="footer-bottom">' +
            '<span>' + H.escapeHtml(site.fullTitle) + ' · ' + H.escapeHtml(site.period) + '</span>' +
            '<span>Uso exclusivamente académico · Contenidos sujetos a revisión y aprobación estudiantil.</span>' +
          '</div>' +
        '</div>' +
      '</footer>';
  }

  function initReadingProgress() {
    const bar = document.getElementById('reading-progress-bar');
    if (!bar) return;

    const update = function () {
      const scrollTop = global.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      bar.style.width = pct.toFixed(1) + '%';
    };

    global.addEventListener('scroll', update, { passive: true });
    update();
  }

  function initShell() {
    renderHeader();
    renderFooter();
    applyEmbedAwareness();
    initReadingProgress();
  }

  VP.shell = {
    init: initShell
  };
})(window);
