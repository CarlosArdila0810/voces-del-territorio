/* ==========================================================================
   VOCES DEL TERRITORIO | GÉNEROS PERIODÍSTICOS UNAD
   publication.js — Migas de pan, TOC, hipertextualidad, paginación y gráficos
   ========================================================================== */

(function (global) {
  'use strict';

  const VP = (global.VocesPortal = global.VocesPortal || {});

  function renderPublicationBreadcrumbs(pub, author) {
    const mount = document.getElementById('breadcrumbs-mount');
    if (!mount || !pub || !author) return;
    const H = VP.helpers;

    mount.innerHTML =
      '<nav class="breadcrumbs" aria-label="Ruta de navegación">' +
        '<div class="container">' +
          '<ol class="breadcrumbs__list">' +
            '<li class="breadcrumbs__item"><a class="breadcrumbs__link" href="' + H.resolveUrl('index.html') + '">Inicio</a></li>' +
            '<li class="breadcrumbs__item"><a class="breadcrumbs__link" href="' + H.resolveUrl(author.profileUrl) + '">' + H.escapeHtml(author.name) + '</a></li>' +
            '<li class="breadcrumbs__item"><span class="breadcrumbs__current">' + H.escapeHtml(pub.phaseLabel + '. ' + pub.genre) + '</span></li>' +
          '</ol>' +
        '</div>' +
      '</nav>';
  }

  function buildSidebarToc() {
    const mount = document.getElementById('article-toc-mount');
    const article = document.getElementById('article-content');
    if (!mount || !article) return;

    const H = VP.helpers;
    const headings = article.querySelectorAll('h2[id]');
    if (!headings.length) {
      mount.style.display = 'none';
      return;
    }

    const items = Array.prototype.map.call(headings, function (h) {
      return '<li><a href="#' + H.escapeHtml(h.id) + '">' + H.escapeHtml(h.textContent.trim()) + '</a></li>';
    }).join('');

    mount.innerHTML =
      '<div class="sidebar-card">' +
        '<p class="sidebar-card__title">Contenido de esta fase</p>' +
        '<ul class="toc-list">' + items + '</ul>' +
      '</div>';
  }

  function renderSidebarPhaseNav(pub, author) {
    const mount = document.getElementById('sidebar-phases-mount');
    if (!mount || !pub || !author) return;

    const H = VP.helpers;
    const authorPubs = H.getPublicationsByAuthor(author.id);

    const items = authorPubs.map(function (item) {
      const isCurrent = item.id === pub.id;
      const style = isCurrent
        ? 'font-weight:700;color:var(--color-forest);border-left-color:var(--color-forest);'
        : '';
      return (
        '<li><a href="' + H.resolveUrl(item.url) + '" style="' + style + '"' +
        (isCurrent ? ' aria-current="page"' : '') + '>' +
          H.escapeHtml(item.phaseLabel + '. ' + item.genre) +
          (item.status !== 'published' ? ' (Pendiente)' : '') +
        '</a></li>'
      );
    }).join('');

    mount.innerHTML =
      '<div class="sidebar-card">' +
        '<p class="sidebar-card__title">Fases de ' + H.escapeHtml(author.shortName) + '</p>' +
        '<ul class="toc-list">' + items + '</ul>' +
        '<div style="margin-top:0.9rem;padding-top:0.75rem;border-top:1px solid var(--color-sand);">' +
          '<a class="btn btn--subtle btn--sm" style="width:100%;" href="' + H.resolveUrl(author.profileUrl) + '">← Volver al perfil</a>' +
        '</div>' +
      '</div>';
  }

  function renderPhasePager(pub, author) {
    const mount = document.getElementById('phase-pager-mount');
    if (!mount || !pub || !author) return;

    const H = VP.helpers;
    const authorPubs = H.getPublicationsByAuthor(author.id);
    const idx = authorPubs.findIndex(function (p) { return p.id === pub.id; });
    const prev = idx > 0 ? authorPubs[idx - 1] : null;
    const next = idx >= 0 && idx < authorPubs.length - 1 ? authorPubs[idx + 1] : null;

    const prevHtml = prev
      ? '<a class="phase-pager__link" href="' + H.resolveUrl(prev.url) + '">' +
          '<span class="phase-pager__dir">← Fase anterior</span>' +
          '<span class="phase-pager__title">' + H.escapeHtml(prev.phaseLabel + '. ' + prev.genre + ': ' + prev.shortTitle) + '</span>' +
        '</a>'
      : '<a class="phase-pager__link" href="' + H.resolveUrl(author.profileUrl) + '">' +
          '<span class="phase-pager__dir">← Perfil del autor</span>' +
          '<span class="phase-pager__title">' + H.escapeHtml(author.name) + '</span>' +
        '</a>';

    const nextHtml = next
      ? '<a class="phase-pager__link phase-pager__link--next" href="' + H.resolveUrl(next.url) + '">' +
          '<span class="phase-pager__dir">Siguiente fase →</span>' +
          '<span class="phase-pager__title">' + H.escapeHtml(next.phaseLabel + '. ' + next.genre + ': ' + next.shortTitle) + '</span>' +
        '</a>'
      : '<a class="phase-pager__link phase-pager__link--next" href="' + H.resolveUrl('index.html') + '">' +
          '<span class="phase-pager__dir">Volver al portal →</span>' +
          '<span class="phase-pager__title">Portada de Voces del Territorio</span>' +
        '</a>';

    mount.innerHTML = '<nav class="phase-pager" aria-label="Navegación entre fases">' + prevHtml + nextHtml + '</nav>';
  }

  document.addEventListener('DOMContentLoaded', function () {
    VP.shell.init();

    const pubId = document.body.getAttribute('data-publication-id');
    const H = VP.helpers;
    const pub = pubId ? H.getPublicationById(pubId) : null;
    const author = pub ? H.getAuthorById(pub.authorId) : null;

    if (pub && author) {
      renderPublicationBreadcrumbs(pub, author);
      renderSidebarPhaseNav(pub, author);
      renderPhasePager(pub, author);
    }

    buildSidebarToc();

    if (VP.charts) {
      VP.charts.mountFase2Charts();
      VP.charts.mountFase3Survey();
      VP.charts.mountLorenaFase3Charts();
    }
  });
})(window);
