/* ==========================================================================
   VOCES DEL TERRITORIO | GÉNEROS PERIODÍSTICOS UNAD
   helpers.js — Utilidades puras para rutas relativas, búsqueda y formato seguro
   ========================================================================== */

(function (global) {
  'use strict';

  const VP = (global.VocesPortal = global.VocesPortal || {});

  function getBasePath() {
    const raw = document.body ? document.body.getAttribute('data-base-path') : '';
    if (!raw || raw === '.') return '';
    return raw.endsWith('/') ? raw : raw + '/';
  }

  function isEmbedParamActive() {
    try {
      const params = new URLSearchParams(global.location.search);
      return params.get('embed') === '1' || params.get('embed') === 'true';
    } catch (e) {
      return false;
    }
  }

  function isInIframe() {
    try {
      return global.self !== global.top;
    } catch (e) {
      return true;
    }
  }

  /**
   * Resuelve una ruta relativa desde la raíz del proyecto según el nivel actual
   * y conserva ?embed=1 cuando el portal se visualiza incrustado.
   */
  function resolveUrl(relativePath) {
    if (!relativePath) return '#';
    if (/^(https?:|mailto:|tel:|#)/i.test(relativePath)) return relativePath;

    const hashIndex = relativePath.indexOf('#');
    const pathPart = hashIndex >= 0 ? relativePath.slice(0, hashIndex) : relativePath;
    const hashPart = hashIndex >= 0 ? relativePath.slice(hashIndex) : '';

    const fullPath = getBasePath() + pathPart;
    const querySuffix = isEmbedParamActive() && pathPart.endsWith('.html') ? '?embed=1' : '';
    return fullPath + querySuffix + hashPart;
  }

  function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function normalizeText(str) {
    if (!str) return '';
    return String(str)
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .trim();
  }

  function getAuthorById(authorId) {
    return (VP.DATA && VP.DATA.authors || []).find(function (a) {
      return a.id === authorId;
    }) || null;
  }

  function getPublicationsByAuthor(authorId) {
    return (VP.DATA && VP.DATA.publications || [])
      .filter(function (p) { return p.authorId === authorId; })
      .sort(function (a, b) { return a.phaseNumber - b.phaseNumber; });
  }

  function getPublicationById(pubId) {
    return (VP.DATA && VP.DATA.publications || []).find(function (p) {
      return p.id === pubId;
    }) || null;
  }

  function formatPercent(val) {
    return String(val).replace('.', ',') + '%';
  }

  VP.helpers = {
    getBasePath: getBasePath,
    isEmbedParamActive: isEmbedParamActive,
    isInIframe: isInIframe,
    resolveUrl: resolveUrl,
    escapeHtml: escapeHtml,
    normalizeText: normalizeText,
    getAuthorById: getAuthorById,
    getPublicationsByAuthor: getPublicationsByAuthor,
    getPublicationById: getPublicationById,
    formatPercent: formatPercent
  };
})(window);
