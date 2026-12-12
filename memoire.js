(() => {
  const items = Array.isArray(window.CHRONOLOGIE_DATA) ? window.CHRONOLOGIE_DATA : [];
  const listEl = document.getElementById('timelineList');
  const fillEl = document.getElementById('goldThreadFill');
  const wrapEl = document.getElementById('timelineWrap');
  const buttons = document.querySelectorAll('.variant-btn');
  const subtitleEl = document.getElementById('variantSubtitle');

  const descriptions = {
    'variant-1': 'Proposition 1 — Bandes latérales en Toile de Jouy semi-transparente encadrant une feuille Crème Papier d’Art, fil d’or à gauche.',
    'variant-2': 'Proposition 2 — Plein fond Crème avec motif botanique Dalia/Pavot en filigrane très léger (7,5 %), dates monumentales et fil d’or latéral.',
    'variant-3': 'Proposition 3 — Ambiance Boudoir Bleu Nuit (#001F3F) avec papier peint ancien inversé en filigrane doré subtil et fil d’or lumineux.'
  };

  function renderTimeline() {
    listEl.innerHTML = '';
    items.forEach((it) => {
      const art = document.createElement('article');
      art.className = 'timeline-item';
      art.innerHTML = `
        <div class="timeline-copy">
          <span class="timeline-year">${it.annee}</span>
          <h3>${it.titre}</h3>
          <p>${it.texte}</p>
        </div>
        <figure class="archive-frame">
          <img src="${it.photo}" alt="Archive historique — ${it.annee}" loading="lazy" />
        </figure>
      `;
      listEl.appendChild(art);
    });
  }

  function updateGoldThread() {
    if (!wrapEl || !fillEl) return;
    const rect = wrapEl.getBoundingClientRect();
    const viewH = window.innerHeight;
    const progress = Math.min(1, Math.max(0, (viewH * 0.62 - rect.top) / rect.height));
    fillEl.style.height = `${(progress * 100).toFixed(1)}%`;

    const cards = listEl.querySelectorAll('.timeline-item');
    cards.forEach((card) => {
      const cRect = card.getBoundingClientRect();
      if (cRect.top < viewH * 0.65) {
        card.classList.add('lit');
      } else {
        card.classList.remove('lit');
      }
    });
  }

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const v = btn.dataset.variant;
      document.body.className = v;
      buttons.forEach((b) => b.classList.toggle('active', b === btn));
      if (subtitleEl) subtitleEl.textContent = descriptions[v] || '';
      updateGoldThread();
    });
  });

  renderTimeline();
  updateGoldThread();
  window.addEventListener('scroll', updateGoldThread, { passive: true });
  window.addEventListener('resize', updateGoldThread);
})();
