/* Presentation Controller — MT5 Simplified Guide (16 Slides) */
(function () {
  const SLIDES = window.MT5_SLIDES || [];
  let idx = 0;
  let autoTimer = null;

  const $ = id => document.getElementById(id);
  const stageContainer = $('slideContainer');
  const hudSection = $('hudSection');
  const hudCounter = $('hudCounter');
  const hudPill = $('hudPill');
  const progressBar = $('progressBar');
  const stepStatus = $('stepStatus');
  const notesDrawer = $('notesDrawer');
  const notesBody = $('notesBody');
  const gridModal = $('gridModal');
  const gridBody = $('gridBody');
  const btnAuto = $('btnAuto');

  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  function renderCards(cards) {
    const cls = cards.length === 2 ? 'grid-2' : 'grid-3';
    return `<div class="${cls}">
      ${cards.map(c => `
        <div class="card ${c.cls || 'blue'} reveal">
          <div class="card-label">${esc(c.label || '')}</div>
          <div class="card-title c-${c.cls || 'blue'}">${esc(c.title)}</div>
          <div class="card-text">${esc(c.text)}</div>
        </div>
      `).join('')}
    </div>`;
  }

  function renderSteps(steps) {
    return `<div class="steps-list">
      ${steps.map((st, i) => `
        <div class="step-row reveal">
          <span class="step-num ${st.cls || ''}">${i + 1}</span>
          <span>${esc(st.text)}</span>
        </div>
      `).join('')}
    </div>`;
  }

  function renderQuotes(quotes) {
    return quotes.map(q => `<div class="quote-box ${q.cls || ''} reveal">${esc(q.text)}</div>`).join('');
  }

  function renderBullets(bullets) {
    const cols = ['blue', 'yellow', 'green', 'red', 'blue'];
    return `<ul class="bullet-list">
      ${bullets.map(([h, b], i) => `
        <li class="bullet-item reveal">
          <span class="bullet-dot ${cols[i % cols.length]}"></span>
          <span><strong>${esc(h)}:</strong> ${esc(b)}</span>
        </li>
      `).join('')}
    </ul>`;
  }

  function renderTable(tbl) {
    return `<table class="data-table reveal">
      <thead><tr>${tbl.headers.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead>
      <tbody>${tbl.rows.map(r => `<tr>${r.map((cell, ci) => `<td class="${ci === 0 ? 'c-blue' : ''}">${esc(cell)}</td>`).join('')}</tr>`).join('')}</tbody>
    </table>`;
  }

  function renderSlideHTML(s) {
    const transCls = s.trans && s.trans !== 'fade' ? `trans-${s.trans}` : '';
    if (s.type === 'cover' || s.type === 'final') {
      return `
        <section class="slide ${transCls}">
          <div class="cover-center">
            <span class="cover-pill reveal">${s.type === 'cover' ? 'METATRADER 5 BEGINNER MASTERCLASS' : 'QUICK-START CHECKLIST'}</span>
            <h1 class="cover-title reveal">${esc(s.title)}</h1>
            <p class="cover-sub reveal">${esc(s.subtitle)}</p>
            ${s.badges ? `<div class="cover-badges reveal">${s.badges.map(b => `<span class="asset-badge ${b.cls}">${esc(b.text)}</span>`).join('')}</div>` : ''}
            ${s.flow ? `<div class="flow-chain reveal">${s.flow.map((f, i) => `${i > 0 ? '<span class="flow-arrow">→</span>' : ''}<span class="asset-badge ${f.cls}">${esc(f.text)}</span>`).join('')}</div>` : ''}
          </div>
          <footer class="slide-footer">
            <span>MT5 Simplified Guide • XM &amp; CMS Prime</span>
            <span class="footer-tag">Slide ${String(s.id).padStart(2, '0')} / ${SLIDES.length}</span>
          </footer>
        </section>`;
    }

    let bodyHTML = '';
    if (s.chart) bodyHTML += `<div class="chart-box reveal">${s.chart()}</div>`;
    if (s.steps) bodyHTML += renderSteps(s.steps);
    if (s.table) bodyHTML += renderTable(s.table);
    if (s.cards) bodyHTML += renderCards(s.cards);
    if (s.bullets) bodyHTML += renderBullets(s.bullets);
    if (s.quotes) bodyHTML += renderQuotes(s.quotes);

    return `
      <section class="slide ${transCls}">
        <header>
          <div class="slide-kicker"><span class="kicker-bar"></span>${esc(s.section)}</div>
          <h1 class="slide-title">${esc(s.title)}</h1>
          <p class="slide-subtitle">${esc(s.subtitle)}</p>
        </header>
        <div class="slide-body">${bodyHTML}</div>
        <footer class="slide-footer">
          <span>MT5 Simplified Guide • XM &amp; CMS Prime</span>
          <span class="footer-tag">Slide ${String(s.id).padStart(2, '0')} / ${SLIDES.length}</span>
        </footer>
      </section>`;
  }

  function showSlide(newIdx) {
    idx = (newIdx + SLIDES.length) % SLIDES.length;
    const s = SLIDES[idx];
    stageContainer.innerHTML = renderSlideHTML(s);
    hudSection.textContent = s.section;
    hudCounter.textContent = `${String(s.id).padStart(2, '0')} / ${SLIDES.length}`;
    progressBar.style.width = `${((idx + 1) / SLIDES.length) * 100}%`;
    stepStatus.textContent = `Slide ${s.id} of ${SLIDES.length}`;

    if (s.caption) { hudPill.textContent = s.caption; hudPill.classList.remove('hidden'); }
    else hudPill.classList.add('hidden');

    notesBody.textContent = s.notes || '';
    stageContainer.querySelectorAll('.reveal').forEach((el, i) => {
      setTimeout(() => el.classList.add('visible'), 50 + i * 70);
    });
  }

  function toggleAuto() {
    if (autoTimer) {
      clearInterval(autoTimer);
      autoTimer = null;
      btnAuto.classList.remove('active');
      btnAuto.textContent = '▶ Auto';
    } else {
      btnAuto.classList.add('active');
      btnAuto.textContent = '⏸ Pause';
      autoTimer = setInterval(() => showSlide(idx + 1), 3800);
    }
  }

  function buildGrid() {
    gridBody.innerHTML = SLIDES.map(s => `
      <div class="grid-tile ${s.id === SLIDES[idx].id ? 'current' : ''}" data-idx="${s.id - 1}">
        <div class="grid-tile-num">SLIDE ${String(s.id).padStart(2, '0')}</div>
        <div class="grid-tile-title">${esc(s.title)}</div>
        <div class="grid-tile-part">${esc(s.section)}</div>
      </div>
    `).join('');
    gridBody.querySelectorAll('.grid-tile').forEach(tile => {
      tile.addEventListener('click', () => {
        showSlide(Number(tile.getAttribute('data-idx')));
        gridModal.classList.add('hidden');
      });
    });
  }

  $('btnPrev').addEventListener('click', () => showSlide(idx - 1));
  $('btnNext').addEventListener('click', () => showSlide(idx + 1));
  $('btnReplay').addEventListener('click', () => showSlide(idx));
  $('btnNotes').addEventListener('click', () => notesDrawer.classList.toggle('hidden'));
  $('btnCloseNotes').addEventListener('click', () => notesDrawer.classList.add('hidden'));
  btnAuto.addEventListener('click', toggleAuto);
  $('btnGrid').addEventListener('click', () => { buildGrid(); gridModal.classList.remove('hidden'); });
  $('btnCloseGrid').addEventListener('click', () => gridModal.classList.add('hidden'));
  $('btnFull').addEventListener('click', () => {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen();
    else document.exitFullscreen();
  });

  window.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight' || e.key === ' ') { e.preventDefault(); showSlide(idx + 1); }
    else if (e.key === 'ArrowLeft') showSlide(idx - 1);
    else if (e.key.toLowerCase() === 'n') notesDrawer.classList.toggle('hidden');
    else if (e.key.toLowerCase() === 'g') {
      if (gridModal.classList.contains('hidden')) { buildGrid(); gridModal.classList.remove('hidden'); }
      else gridModal.classList.add('hidden');
    } else if (e.key.toLowerCase() === 'r') showSlide(idx);
    else if (e.key.toLowerCase() === 'p') toggleAuto();
    else if (e.key.toLowerCase() === 'f') {
      if (!document.fullscreenElement) document.documentElement.requestFullscreen();
      else document.exitFullscreen();
    } else if (e.key === 'Escape') {
      gridModal.classList.add('hidden');
      notesDrawer.classList.add('hidden');
    }
  });

  showSlide(0);
})();
