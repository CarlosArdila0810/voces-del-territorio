/* ==========================================================================
   VOCES DEL TERRITORIO | GÉNEROS PERIODÍSTICOS UNAD
   charts.js — Visualizaciones de datos accesibles (Fase 2 y Fase 3)
   ========================================================================== */

(function (global) {
  'use strict';

  const VP = (global.VocesPortal = global.VocesPortal || {});

  function renderBarRows(items, showCount) {
    const H = VP.helpers;
    return items.map(function (item) {
      const valText = showCount
        ? item.count + ' (' + H.formatPercent(item.pct) + ')'
        : H.formatPercent(item.pct);

      return (
        '<div class="bar-row">' +
          '<div class="bar-row__meta">' +
            '<span class="bar-row__label">' + H.escapeHtml(item.label) + '</span>' +
            '<span class="bar-row__val">' + H.escapeHtml(valText) + '</span>' +
          '</div>' +
          '<div class="bar-row__track" role="progressbar" aria-valuenow="' + item.pct + '" aria-valuemin="0" aria-valuemax="100" aria-label="' + H.escapeHtml(item.label + ': ' + valText) + '">' +
            '<div class="bar-row__fill" style="width:' + item.pct + '%;background-color:' + item.color + ';"></div>' +
          '</div>' +
        '</div>'
      );
    }).join('');
  }

  function mountFase2Charts() {
    const mount = document.getElementById('fase2-charts-mount');
    if (!mount) return;

    const H = VP.helpers;
    const charts = VP.DATA.fase2Charts || [];

    mount.innerHTML = charts.map(function (chart) {
      return (
        '<section class="chart-panel" aria-label="' + H.escapeHtml(chart.title) + '">' +
          '<div class="chart-panel__header">' +
            '<div>' +
              '<h4 class="chart-panel__title">' + H.escapeHtml(chart.title) + '</h4>' +
              '<p class="chart-panel__sub">' + H.escapeHtml(chart.subtitle) + '</p>' +
            '</div>' +
          '</div>' +
          '<div class="bar-chart">' + renderBarRows(chart.items, true) + '</div>' +
        '</section>'
      );
    }).join('');
  }

  function mountFase3Survey() {
    const mount = document.getElementById('fase3-survey-mount');
    if (!mount) return;

    const H = VP.helpers;
    const survey = VP.DATA.fase3Survey;
    if (!survey || !survey.questions.length) return;

    const optionsHtml = survey.questions.map(function (q, idx) {
      return '<option value="' + idx + '">' + H.escapeHtml(q.question) + '</option>';
    }).join('');

    mount.innerHTML =
      '<div class="chart-panel">' +
        '<div class="chart-panel__header">' +
          '<div>' +
            '<h4 class="chart-panel__title">Explorador interactivo del sondeo de percepción vial</h4>' +
            '<p class="chart-panel__sub">Base verificada: ' + survey.respondents + ' respuestas recolectadas en el corregimiento de Bruselas (Pitalito, Huila).</p>' +
          '</div>' +
          '<div>' +
            '<label for="survey-question-select" class="sr-only">Seleccionar pregunta del sondeo</label>' +
            '<select id="survey-question-select" class="chart-select">' + optionsHtml + '</select>' +
          '</div>' +
        '</div>' +
        '<div id="survey-question-output" aria-live="polite"></div>' +
      '</div>';

    const select = document.getElementById('survey-question-select');
    const output = document.getElementById('survey-question-output');

    const renderQuestion = function (index) {
      const q = survey.questions[index] || survey.questions[0];
      const noteHtml = q.note
        ? '<p style="margin-top:1rem;padding:0.75rem 0.95rem;background:var(--color-cream);border-left:3px solid var(--color-terracotta);font-size:0.84rem;color:var(--color-ink-secondary);margin-bottom:0;"><strong>Lectura de datos:</strong> ' + H.escapeHtml(q.note) + '</p>'
        : '';

      output.innerHTML =
        '<p style="font-weight:700;color:var(--color-forest-deep);margin-bottom:1rem;">' + H.escapeHtml(q.question) + '</p>' +
        '<div class="bar-chart">' + renderBarRows(q.items, false) + '</div>' +
        noteHtml;
    };

    // Iniciar en la pregunta 4 (Estado actual de la vía, eje central del reportaje)
    select.value = '3';
    renderQuestion(3);

    select.addEventListener('change', function () {
      renderQuestion(parseInt(select.value, 10) || 0);
    });
  }

  function mountLorenaFase3Charts() {
    const mount = document.getElementById('lorena-fase3-charts-mount');
    if (!mount) return;

    const H = VP.helpers;
    const charts = VP.DATA.lorenaFase3Charts || [];

    mount.innerHTML = charts.map(function (chart) {
      return (
        '<section class="chart-panel" aria-label="' + H.escapeHtml(chart.title) + '">' +
          '<div class="chart-panel__header">' +
            '<div>' +
              '<h4 class="chart-panel__title">' + H.escapeHtml(chart.title) + '</h4>' +
              '<p class="chart-panel__sub">' + H.escapeHtml(chart.subtitle) + '</p>' +
            '</div>' +
          '</div>' +
          '<div class="bar-chart">' + renderBarRows(chart.items, true) + '</div>' +
        '</section>'
      );
    }).join('');
  }

  VP.charts = {
    mountFase2Charts: mountFase2Charts,
    mountFase3Survey: mountFase3Survey,
    mountLorenaFase3Charts: mountLorenaFase3Charts
  };
})(window);
