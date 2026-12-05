/* ==========================================================================
   VOCES DEL TERRITORIO | GÉNEROS PERIODÍSTICOS UNAD
   home.js — Directorio de integrantes, publicaciones destacadas, buscador y filtros
   ========================================================================== */

(function (global) {
  'use strict';

  const VP = (global.VocesPortal = global.VocesPortal || {});

  function renderPublicationCard(pub) {
    const H = VP.helpers;
    const author = H.getAuthorById(pub.authorId);
    const statusBadge = pub.status === 'published'
      ? '<span class="badge badge--published">' + H.escapeHtml(pub.statusLabel) + '</span>'
      : '<span class="badge badge--pending">' + H.escapeHtml(pub.statusLabel) + '</span>';

    const mediaBadges = (pub.multimedia || []).map(function (m) {
      return '<span class="badge badge--forest">' + H.escapeHtml(m.label) + '</span>';
    }).join('');

    const imgStyle = pub.coverPosition
      ? ' style="object-position:' + H.escapeHtml(pub.coverPosition) + ';"'
      : '';

    return (
      '<article class="pub-card">' +
        '<div class="pub-card__media">' +
          '<a href="' + H.resolveUrl(pub.url) + '" aria-label="Abrir ' + H.escapeHtml(pub.title) + '">' +
            '<img class="pub-card__img" src="' + H.resolveUrl(pub.coverImage) + '" alt="' + H.escapeHtml(pub.coverAlt) + '"' + imgStyle + ' loading="lazy" width="640" height="360">' +
          '</a>' +
          '<span class="pub-card__phase-tag">' + H.escapeHtml(pub.phaseLabel + ' · ' + pub.genre) + '</span>' +
        '</div>' +
        '<div class="pub-card__body">' +
          '<div class="pub-card__meta">' +
            statusBadge +
            '<span>' + H.escapeHtml(pub.date) + '</span>' +
            '<span>· ' + H.escapeHtml(pub.readingTime) + '</span>' +
          '</div>' +
          '<h3 class="pub-card__title"><a href="' + H.resolveUrl(pub.url) + '">' + H.escapeHtml(pub.title) + '</a></h3>' +
          '<p class="pub-card__excerpt">' + H.escapeHtml(pub.excerpt) + '</p>' +
          (mediaBadges ? '<div style="display:flex;flex-wrap:wrap;gap:0.35rem;margin-bottom:1rem;">' + mediaBadges + '</div>' : '') +
          '<div class="pub-card__footer">' +
            '<span class="pub-card__author">' + H.escapeHtml(author ? author.shortName : '') + '</span>' +
            '<a class="pub-card__cta" href="' + H.resolveUrl(pub.url) + '">Leer publicación →</a>' +
          '</div>' +
        '</div>' +
      '</article>'
    );
  }

  function renderAuthorsDirectory() {
    const mount = document.getElementById('authors-directory-mount');
    if (!mount) return;

    const H = VP.helpers;
    const authors = VP.DATA.authors || [];

    const cards = authors.map(function (author) {
      const pubs = H.getPublicationsByAuthor(author.id);
      const publishedCount = pubs.filter(function (p) { return p.status === 'published'; }).length;

      const avatarInner = author.photo
        ? '<img src="' + H.resolveUrl(author.photo) + '" alt="Fotografía de ' + H.escapeHtml(author.name) + '">'
        : '<span aria-hidden="true">' + H.escapeHtml(author.initials) + '</span>';

      const phaseChips = pubs.map(function (p) {
        return '<a class="phase-chip" href="' + H.resolveUrl(p.url) + '">' + H.escapeHtml(p.phaseLabel + ': ' + p.genre) + '</a>';
      }).join('');

      const pendingCount = pubs.length - publishedCount;
      const phasesSummary = pendingCount > 0
        ? 'Fases disponibles (' + publishedCount + ' publicadas · ' + pendingCount + ' en preparación)'
        : 'Portafolio completo (' + publishedCount + ' de ' + pubs.length + ' fases publicadas)';

      return (
        '<article class="author-card">' +
          '<div class="author-card__top">' +
            '<div class="author-avatar">' + avatarInner + '</div>' +
            '<div>' +
              '<span class="badge badge--forest" style="margin-bottom:0.35rem;">Integrante activo</span>' +
              '<h3 class="author-card__name">' + H.escapeHtml(author.name) + '</h3>' +
              '<p class="author-card__role">' + H.escapeHtml(author.role) + ' · ' + H.escapeHtml(author.territory) + '</p>' +
            '</div>' +
          '</div>' +
          '<p class="author-card__bio">' + H.escapeHtml(author.bio) + '</p>' +
          '<div>' +
            '<p style="font-size:0.75rem;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:var(--color-ink-muted);margin-bottom:0.5rem;">' + H.escapeHtml(phasesSummary) + '</p>' +
            '<div class="author-card__phases">' + phaseChips + '</div>' +
          '</div>' +
          '<div class="author-card__footer">' +
            '<span style="font-size:0.78rem;color:var(--color-ink-muted);">Grupo ' + H.escapeHtml(author.courseGroup) + '</span>' +
            '<a class="btn btn--primary" href="' + H.resolveUrl(author.profileUrl) + '">Consultar perfil y trabajos</a>' +
          '</div>' +
        '</article>'
      );
    }).join('');

    mount.innerHTML = cards;
  }

  function renderFeaturedPublications() {
    const mount = document.getElementById('featured-publications-mount');
    if (!mount) return;

    const featured = (VP.DATA.publications || []).filter(function (p) { return p.featured; });
    mount.innerHTML = featured.map(renderPublicationCard).join('');
  }

  function initArchiveSearchAndFilters() {
    const listMount = document.getElementById('archive-publications-mount');
    const chipsMount = document.getElementById('genre-filters-mount');
    const searchInput = document.getElementById('publication-search-input');
    const summaryEl = document.getElementById('archive-results-summary');

    if (!listMount || !chipsMount || !searchInput) return;

    const H = VP.helpers;
    const allPubs = VP.DATA.publications || [];
    const genres = ['Todos'].concat((VP.DATA.phases || []).map(function (ph) { return ph.genre; }));

    let activeGenre = 'Todos';
    let query = '';

    try {
      const urlGenre = new URLSearchParams(global.location.search).get('genero');
      if (urlGenre && genres.indexOf(urlGenre) !== -1) {
        activeGenre = urlGenre;
      }
    } catch (e) {
      // Ignorar si URLSearchParams no está disponible
    }

    chipsMount.innerHTML = genres.map(function (g) {
      const pressed = g === activeGenre ? 'true' : 'false';
      return '<button type="button" class="filter-chip" data-genre="' + H.escapeHtml(g) + '" aria-pressed="' + pressed + '">' + H.escapeHtml(g) + '</button>';
    }).join('');

    const renderFiltered = function () {
      const normQuery = H.normalizeText(query);

      const matched = allPubs.filter(function (pub) {
        const genreOk = activeGenre === 'Todos' || pub.genre === activeGenre;
        if (!genreOk) return false;
        if (!normQuery) return true;

        const author = H.getAuthorById(pub.authorId);
        const haystack = H.normalizeText([
          pub.title,
          pub.subtitle,
          pub.excerpt,
          pub.genre,
          pub.phaseLabel,
          pub.territory,
          pub.date,
          author ? author.name : '',
          (pub.keywords || []).join(' ')
        ].join(' '));

        return haystack.indexOf(normQuery) !== -1;
      });

      if (summaryEl) {
        summaryEl.textContent =
          'Mostrando ' + matched.length + ' de ' + allPubs.length + ' publicaciones' +
          (activeGenre !== 'Todos' ? ' en «' + activeGenre + '»' : '') +
          (query.trim() ? ' para «' + query.trim() + '»' : '') + '.';
      }

      if (!matched.length) {
        listMount.innerHTML =
          '<div class="empty-state" style="grid-column:1 / -1;">' +
            '<p style="margin-bottom:0.85rem;">No se encontraron publicaciones que coincidan con el criterio seleccionado.</p>' +
            '<button type="button" class="btn btn--outline btn--sm" id="reset-filters-btn">Restablecer búsqueda y filtros</button>' +
          '</div>';
        const resetBtn = document.getElementById('reset-filters-btn');
        if (resetBtn) {
          resetBtn.addEventListener('click', function () {
            activeGenre = 'Todos';
            query = '';
            searchInput.value = '';
            chipsMount.querySelectorAll('.filter-chip').forEach(function (btn) {
              btn.setAttribute('aria-pressed', btn.getAttribute('data-genre') === 'Todos' ? 'true' : 'false');
            });
            renderFiltered();
            searchInput.focus();
          });
        }
        return;
      }

      listMount.innerHTML = matched.map(renderPublicationCard).join('');
    };

    chipsMount.addEventListener('click', function (ev) {
      const btn = ev.target.closest('.filter-chip');
      if (!btn) return;
      activeGenre = btn.getAttribute('data-genre') || 'Todos';
      chipsMount.querySelectorAll('.filter-chip').forEach(function (b) {
        b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
      });
      renderFiltered();
    });

    searchInput.addEventListener('input', function () {
      query = searchInput.value;
      renderFiltered();
    });

    renderFiltered();
  }

  function initParticipationForm() {
    const form = document.getElementById('reader-participation-form');
    const statusEl = document.getElementById('reader-form-status');
    const submitBtn = document.getElementById('reader-submit-btn');
    if (!form || !statusEl || !submitBtn) return;

    const showStatus = function (type, message) {
      statusEl.className = 'form-status is-visible form-status--' + type;
      statusEl.textContent = message;
    };

    form.addEventListener('submit', function (ev) {
      ev.preventDefault();

      const originalLabel = submitBtn.textContent;
      submitBtn.disabled = true;
      submitBtn.textContent = 'Enviando aporte...';
      statusEl.className = 'form-status';

      const endpoint = form.action.replace('https://formsubmit.co/', 'https://formsubmit.co/ajax/');
      const formData = new FormData(form);

      fetch(endpoint, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: formData
      })
        .then(function (res) {
          return res.json().catch(function () { return {}; }).then(function (data) {
            return { ok: res.ok, data: data };
          });
        })
        .then(function (result) {
          const msg = String((result.data && result.data.message) || '');
          if (result.ok && (result.data.success === 'true' || result.data.success === true)) {
            showStatus('success', '¡Gracias por participar! Tu aporte fue enviado correctamente a la redacción de Voces del Territorio.');
            form.reset();
          } else if (msg.toLowerCase().indexOf('activat') !== -1) {
            showStatus('info', 'Se ha enviado el correo de activación inicial a la redacción. Una vez confirmado el enlace en el correo, los mensajes llegarán automáticamente.');
          } else {
            showStatus('error', 'No se pudo completar el envío en este momento. Verifica tu conexión e inténtalo nuevamente.');
          }
        })
        .catch(function () {
          showStatus('error', 'Error de conexión al enviar el mensaje. Inténtalo nuevamente en unos segundos.');
        })
        .finally(function () {
          submitBtn.disabled = false;
          submitBtn.textContent = originalLabel;
        });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    VP.shell.init();
    renderAuthorsDirectory();
    renderFeaturedPublications();
    initArchiveSearchAndFilters();
    initParticipationForm();
  });
})(window);
