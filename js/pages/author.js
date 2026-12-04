/* ==========================================================================
   VOCES DEL TERRITORIO | GÉNEROS PERIODÍSTICOS UNAD
   author.js — Renderizado dinámico y escalable de perfiles individuales
   ========================================================================== */

(function (global) {
  'use strict';

  const VP = (global.VocesPortal = global.VocesPortal || {});

  function renderAuthorProfile() {
    const authorId = document.body.getAttribute('data-author-id');
    const mount = document.getElementById('author-profile-mount');
    if (!authorId || !mount) return;

    const H = VP.helpers;
    const author = H.getAuthorById(authorId);
    if (!author) {
      mount.innerHTML = '<div class="container section"><p>Perfil no encontrado.</p></div>';
      return;
    }

    const pubs = H.getPublicationsByAuthor(author.id);
    const publishedCount = pubs.filter(function (p) { return p.status === 'published'; }).length;

    const avatarInner = author.photo
      ? '<img src="' + H.resolveUrl(author.photo) + '" alt="Retrato de ' + H.escapeHtml(author.name) + '">'
      : '<span aria-hidden="true">' + H.escapeHtml(author.initials) + '</span>';

    const topicsHtml = (author.focusTopics || []).map(function (t) {
      return '<span class="badge badge--forest">' + H.escapeHtml(t) + '</span>';
    }).join('');

    const indexLinksHtml = pubs.map(function (p) {
      return '<li><a href="#fase-' + p.phaseNumber + '"><strong>' + H.escapeHtml(p.phaseLabel + ' · ' + p.genre) + ':</strong> ' + H.escapeHtml(p.shortTitle) + '</a></li>';
    }).join('');

    const phasesHtml = pubs.map(function (p) {
      const isPending = p.status !== 'published';
      const badgeHtml = isPending
        ? '<span class="badge badge--pending">' + H.escapeHtml(p.statusLabel) + '</span>'
        : '<span class="badge badge--published">' + H.escapeHtml(p.statusLabel) + '</span>';

      return (
        '<article class="phase-row' + (isPending ? ' phase-row--pending' : '') + '" id="fase-' + p.phaseNumber + '">' +
          '<div>' +
            '<div class="phase-row__label">' + H.escapeHtml(p.phaseLabel) + '</div>' +
            '<div class="phase-row__genre">' + H.escapeHtml(p.genre) + '</div>' +
            '<div style="margin-top:0.45rem;">' + badgeHtml + '</div>' +
          '</div>' +
          '<div>' +
            '<h3 class="phase-row__title"><a href="' + H.resolveUrl(p.url) + '" style="text-decoration:none;color:var(--color-forest-deep);">' + H.escapeHtml(p.title) + '</a></h3>' +
            '<p class="phase-row__desc">' + H.escapeHtml(p.excerpt) + '</p>' +
            '<p style="font-size:0.78rem;color:var(--color-ink-muted);margin:0.55rem 0 0;">' + H.escapeHtml(p.territory + ' · ' + p.date + ' · ' + p.readingTime) + '</p>' +
          '</div>' +
          '<div>' +
            '<a class="btn ' + (isPending ? 'btn--outline' : 'btn--primary') + '" href="' + H.resolveUrl(p.url) + '">' + (isPending ? 'Ver estructura' : 'Abrir publicación') + '</a>' +
          '</div>' +
        '</article>'
      );
    }).join('');

    // Recursos multimedia consolidados del autor
    const mediaCards = [];
    pubs.forEach(function (p) {
      if (p.videoId) {
        mediaCards.push(
          '<div class="media-box" style="margin:0;">' +
            '<div class="media-box__header">' +
              '<div>' +
                '<span class="badge badge--terracotta" style="margin-bottom:0.3rem;">' + H.escapeHtml(p.phaseLabel + ' · Video YouTube') + '</span>' +
                '<h3 class="media-box__title">' + H.escapeHtml(p.shortTitle) + '</h3>' +
              '</div>' +
            '</div>' +
            '<div class="video-embed">' +
              '<iframe src="https://www.youtube-nocookie.com/embed/' + H.escapeHtml(p.videoId) + '" title="' + H.escapeHtml(p.title) + '" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>' +
            '</div>' +
            '<div class="media-box__footer">' +
              '<a href="' + H.resolveUrl(p.url) + '">Ir a la publicación completa</a>' +
              '<a href="' + H.escapeHtml(p.videoUrl) + '" target="_blank" rel="noopener noreferrer">Ver en YouTube ↗</a>' +
            '</div>' +
          '</div>'
        );
      }
      if (p.spotifyEpisodeId) {
        mediaCards.push(
          '<div class="media-box" style="margin:0;grid-column:1 / -1;">' +
            '<div class="media-box__header">' +
              '<div>' +
                '<span class="badge badge--forest" style="margin-bottom:0.3rem;">' + H.escapeHtml(p.phaseLabel + ' · Audio reportaje en Spotify') + '</span>' +
                '<h3 class="media-box__title">' + H.escapeHtml(p.title) + '</h3>' +
              '</div>' +
              '<a class="btn btn--subtle btn--sm" href="' + H.resolveUrl(p.url) + '">Leer reportaje escrito</a>' +
            '</div>' +
            '<div class="spotify-embed">' +
              '<iframe src="https://open.spotify.com/embed/episode/' + H.escapeHtml(p.spotifyEpisodeId) + '?utm_source=generator&amp;theme=0" title="Audio reportaje en Spotify: ' + H.escapeHtml(p.title) + '" loading="lazy" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"></iframe>' +
            '</div>' +
            '<div class="media-box__footer">' +
              '<span>Producción sonora territorial · Corregimiento de Bruselas, Pitalito</span>' +
              '<a href="' + H.escapeHtml(p.spotifyUrl) + '" target="_blank" rel="noopener noreferrer">Escuchar en Spotify ↗</a>' +
            '</div>' +
          '</div>'
        );
      }
      if (p.externalMediaUrl) {
        mediaCards.push(
          '<div class="media-box" style="margin:0;display:flex;flex-direction:column;justify-content:space-between;">' +
            '<div>' +
              '<span class="badge badge--forest" style="margin-bottom:0.45rem;">' + H.escapeHtml(p.phaseLabel + ' · ' + (p.externalMediaLabel || 'Producción digital')) + '</span>' +
              '<h3 class="media-box__title" style="margin-bottom:0.65rem;">' + H.escapeHtml(p.title) + '</h3>' +
              '<p style="font-size:0.88rem;color:var(--color-ink-secondary);margin-bottom:1rem;">' + H.escapeHtml(p.excerpt) + '</p>' +
            '</div>' +
            '<div class="media-box__footer" style="margin-top:auto;">' +
              '<a class="btn btn--subtle btn--sm" href="' + H.resolveUrl(p.url) + '">Abrir publicación</a>' +
              '<a class="btn btn--primary btn--sm" href="' + H.escapeHtml(p.externalMediaUrl) + '" target="_blank" rel="noopener noreferrer">Abrir en Canva ↗</a>' +
            '</div>' +
          '</div>'
        );
      }
    });

    // Referencias consolidadas por fase
    const refsAccordions = pubs.map(function (p) {
      const refItems = (p.references || []).map(function (r) {
        const link = r.url
          ? ' <a href="' + H.escapeHtml(r.url) + '" target="_blank" rel="noopener noreferrer">Consultar fuente ↗</a>'
          : '';
        return '<li>' + H.escapeHtml(r.citation) + link + '</li>';
      }).join('');

      return (
        '<details class="accordion">' +
          '<summary class="accordion__summary">' +
            '<span>' + H.escapeHtml(p.phaseLabel + '. ' + p.genre + ' — ' + p.shortTitle) + ' (' + (p.references || []).length + ')</span>' +
            '<svg class="accordion__chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><polyline points="6 9 12 15 18 9"></polyline></svg>' +
          '</summary>' +
          '<div class="accordion__content">' +
            '<ul class="references-list">' + refItems + '</ul>' +
          '</div>' +
        '</details>'
      );
    }).join('');

    mount.innerHTML =
      '<nav class="breadcrumbs" aria-label="Ruta de navegación">' +
        '<div class="container">' +
          '<ol class="breadcrumbs__list">' +
            '<li class="breadcrumbs__item"><a class="breadcrumbs__link" href="' + H.resolveUrl('index.html') + '">Inicio</a></li>' +
            '<li class="breadcrumbs__item"><a class="breadcrumbs__link" href="' + H.resolveUrl('index.html#directorio-integrantes') + '">Integrantes</a></li>' +
            '<li class="breadcrumbs__item"><span class="breadcrumbs__current">' + H.escapeHtml(author.name) + '</span></li>' +
          '</ol>' +
        '</div>' +
      '</nav>' +

      '<section class="profile-banner">' +
        '<div class="container profile-banner__inner">' +
          '<div class="profile-banner__avatar">' + avatarInner + '</div>' +
          '<div>' +
            '<span class="kicker" style="color:var(--color-ochre);">Perfil de autor · Portafolio periodístico</span>' +
            '<h1 class="profile-banner__name">' + H.escapeHtml(author.name) + '</h1>' +
            '<p class="profile-banner__subtitle">' + H.escapeHtml(author.bio) + '</p>' +
            '<div class="profile-banner__facts">' +
              '<span>' + H.escapeHtml(author.role) + '</span>' +
              '<span>· ' + H.escapeHtml(author.territory) + '</span>' +
              '<span>· Grupo ' + H.escapeHtml(author.courseGroup) + '</span>' +
              '<span>· ' + publishedCount + ' de 5 fases publicadas</span>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      '<section class="section section--compact">' +
        '<div class="container">' +
          '<div class="callout" style="margin-top:0;">' +
            '<p class="callout__title">Índice rápido de publicaciones del autor</p>' +
            '<ol style="margin-bottom:1rem;">' + indexLinksHtml + '</ol>' +
            '<div style="display:flex;flex-wrap:wrap;gap:0.45rem;">' + topicsHtml + '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      '<section class="section" style="padding-top:0;" aria-labelledby="fases-heading">' +
        '<div class="container">' +
          '<div class="section-header">' +
            '<span class="kicker">Recorrido académico</span>' +
            '<h2 id="fases-heading">Publicaciones organizadas por fases y géneros periodísticos</h2>' +
            '<p class="section-header__desc">Seleccione cualquier fase para consultar la pieza periodística completa, sus datos, recursos multimedia y fuentes verificables.</p>' +
          '</div>' +
          '<div class="phase-index">' + phasesHtml + '</div>' +
        '</div>' +
      '</section>' +

      '<section class="section section--alt" aria-labelledby="multimedia-heading">' +
        '<div class="container">' +
          '<div class="section-header">' +
            '<span class="kicker">Multimedialidad</span>' +
            '<h2 id="multimedia-heading">Recursos audiovisuales y sonoros</h2>' +
            '<p class="section-header__desc">Producciones originales en video y formato podcast elaboradas en el municipio de Pitalito y el corregimiento de Bruselas.</p>' +
          '</div>' +
          '<div class="publications-grid">' + mediaCards.join('') + '</div>' +
        '</div>' +
      '</section>' +

      '<section class="section" aria-labelledby="referencias-autor-heading">' +
        '<div class="container">' +
          '<div class="section-header">' +
            '<span class="kicker">Trazabilidad y fuentes</span>' +
            '<h2 id="referencias-autor-heading">Referencias bibliográficas consolidadas</h2>' +
            '<p class="section-header__desc">Fuentes académicas, documentales y periodísticas consultadas en cada una de las fases del curso.</p>' +
          '</div>' +
          '<div class="accordion-group">' + refsAccordions + '</div>' +
        '</div>' +
      '</section>';
  }

  document.addEventListener('DOMContentLoaded', function () {
    VP.shell.init();
    renderAuthorProfile();
  });
})(window);
