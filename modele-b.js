(() => {
  const D = window.MEMOIRE_DATA;
  if (!D) return;

  // 1. Livre d'Archives interactif + Fil d'or vertical lumineux
  const indexEl = document.getElementById('bookIndex');
  const threadFill = document.getElementById('bookThreadFill');
  const watermarkEl = document.getElementById('plateWatermark');
  const genEl = document.getElementById('plateGen');
  const titleEl = document.getElementById('plateTitle');
  const datesEl = document.getElementById('plateDates');
  const textEl = document.getElementById('plateText');
  const imgEl = document.getElementById('plateImg');
  let cur = 0;

  const btns = D.lignee.map((item, idx) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'chapter-btn';
    b.innerHTML = `<strong>${item.annee}</strong><span>${item.nom}</span>`;
    b.addEventListener('click', () => { cur = idx; renderPlate(); });
    indexEl.appendChild(b);
    return b;
  });

  function renderPlate() {
    const it = D.lignee[cur];
    watermarkEl.textContent = it.annee;
    genEl.textContent = it.generation;
    titleEl.textContent = it.nom;
    datesEl.textContent = it.dates;
    textEl.textContent = it.resume;
    imgEl.src = it.photo;
    imgEl.alt = it.nom;
    btns.forEach((b, i) => {
      b.classList.toggle('active', i === cur);
      b.classList.toggle('lit', i <= cur);
    });
    const pct = D.lignee.length > 1 ? (cur / (D.lignee.length - 1)) * 100 : 100;
    threadFill.style.height = `${pct}%`;
  }

  document.getElementById('prevChapter').addEventListener('click', () => {
    cur = (cur - 1 + D.lignee.length) % D.lignee.length;
    renderPlate();
  });
  document.getElementById('nextChapter').addEventListener('click', () => {
    cur = (cur + 1) % D.lignee.length;
    renderPlate();
  });
  renderPlate();

  // 2. Galerie Archives familiales (format Modèle 4 « Club Privé ») + Lightbox
  const mosaicEl = document.getElementById('mosaicGrid');
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lbImg');
  const lbCap = document.getElementById('lbCap');

  D.album.forEach((p) => {
    const fig = document.createElement('figure');
    fig.className = `m4-gal-tile ${p.tileClass || 'm4-gal-d'}`;
    fig.innerHTML = `<img src="${p.photo}" alt="${p.legende}" loading="lazy" /><figcaption>${p.legende}</figcaption>`;
    fig.addEventListener('click', () => {
      lbImg.src = p.photo;
      lbImg.alt = p.legende;
      lbCap.textContent = p.legende;
      lightbox.classList.add('open');
    });
    mosaicEl.appendChild(fig);
  });

  document.getElementById('lbClose').addEventListener('click', () => lightbox.classList.remove('open'));
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) lightbox.classList.remove('open'); });

  // 3. Blasons d'origine
  const blasonsGrid = document.getElementById('blasonsGrid');
  D.blasons.forEach((b) => {
    const card = document.createElement('article');
    card.className = 'blason-card';
    card.innerHTML = `
      <img src="${b.image}" alt="${b.famille}" loading="lazy" />
      <h3>${b.famille}</h3>
      <p>${b.armoiries}</p>
    `;
    blasonsGrid.appendChild(card);
  });
})();