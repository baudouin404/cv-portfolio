/* ─────────────────────────────────────────
   portfolio-script.js — Portfolio Franck Baudouin
───────────────────────────────────────── */

// ─── THEME ───────────────────────────────
const html     = document.documentElement;
const btnDark  = document.getElementById('btn-dark');
const btnLight = document.getElementById('btn-light');
const STORAGE_KEY = 'fb-theme';

function setTheme(t) {
  html.setAttribute('data-theme', t);
  localStorage.setItem(STORAGE_KEY, t);
  btnLight.classList.toggle('active', t === 'light');
  btnDark.classList.toggle('active',  t === 'dark');
}
setTheme(localStorage.getItem(STORAGE_KEY) || 'dark');
btnDark.addEventListener('click',  () => setTheme('dark'));
btnLight.addEventListener('click', () => setTheme('light'));


// ─── FILTRES ─────────────────────────────
const filterBtns = document.querySelectorAll('.filter-btn');
const items      = document.querySelectorAll('.portfolio-item');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    // Activer le bouton cliqué
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const cat = btn.dataset.filter;

    items.forEach((item, i) => {
      const match = cat === 'all' || item.dataset.cat === cat;
      if (match) {
        item.classList.remove('hidden');
        // Ré-animer avec stagger
        item.style.opacity = '0';
        item.style.transform = 'translateY(16px)';
        setTimeout(() => {
          item.style.transition = 'opacity 0.4s ease, transform 0.4s ease, border-color 0.2s, box-shadow 0.2s';
          item.style.opacity    = '1';
          item.style.transform  = 'translateY(0)';
        }, i * 40);
      } else {
        item.classList.add('hidden');
      }
    });

    // Mettre à jour les items visibles pour la navigation modale
    updateVisibleItems();
  });
});


// ─── DONNÉES PORTFOLIO ───────────────────
// Array construit depuis les data-attributes des items HTML
let visibleItems = [];
let currentIndex = 0;

function updateVisibleItems() {
  visibleItems = Array.from(document.querySelectorAll('.portfolio-item:not(.hidden)'));
}
updateVisibleItems();


// ─── MODAL ───────────────────────────────
const backdrop   = document.getElementById('modal-backdrop');
const modalWindow= document.querySelector('.modal');
const modalTitle = document.getElementById('modal-title');
const modalSub   = document.getElementById('modal-subtitle');
const modalBody  = document.getElementById('modal-body');
const modalTags  = document.getElementById('modal-tags');
const iframeBar  = document.getElementById('iframe-bar');
const iframeUrl  = document.getElementById('iframe-url');
const btnPrev    = document.getElementById('modal-prev');
const btnNext    = document.getElementById('modal-next');
const btnClose   = document.getElementById('modal-close');
const btnNewTab  = document.getElementById('modal-newtab');

function openModal(item) {
  const type    = item.dataset.type;   // 'image' | 'web'
  const title   = item.dataset.title;
  const cat     = item.dataset.label;
  const src     = item.dataset.src;
  const url     = item.dataset.url     || '';
  const tagsRaw = item.dataset.tags    || '';

  // Titre & sous-titre
  modalTitle.textContent = title;
  modalSub.textContent   = cat;

  // Tags
  modalTags.innerHTML = tagsRaw
    .split(',')
    .map(t => `<span class="modal-tag">${t.trim()}</span>`)
    .join('');

  // Vider le body
  modalBody.innerHTML = '';
  modalBody.className = '';
  iframeBar.style.display = 'none';
  btnNewTab.style.display = 'none';

  if (type === 'web') {
    modalWindow.classList.add('modal-large');
    // Mode site web — barre navigateur + iframe
    modalBody.className = 'modal-body mode-web';
    iframeBar.style.display = 'flex';
    iframeUrl.textContent = url || src;
    btnNewTab.style.display = 'flex';
    btnNewTab.onclick = () => window.open(url || src, '_blank');

    if (src) {
      const iframe = document.createElement('iframe');
      iframe.src = src;
      iframe.title = title;
      iframe.setAttribute('loading', 'lazy');
      modalBody.appendChild(iframe);
    } else {
      // Pas d'URL disponible → afficher un placeholder
      modalBody.className = 'modal-body mode-image';
      modalBody.innerHTML = `
        <div style="text-align:center;padding:60px 20px;color:var(--muted2);">
          <div style="font-size:40px;margin-bottom:16px;">🌐</div>
          <div style="font-family:'JetBrains Mono',monospace;font-size:12px;letter-spacing:1px;">
            Aperçu non disponible<br>
            <a href="${url}" target="_blank" style="color:var(--accent);text-decoration:none;margin-top:8px;display:inline-block;">
              → Ouvrir dans un nouvel onglet
            </a>
          </div>
        </div>`;
    }
  } else {
    modalWindow.classList.remove('modal-large');
    // Mode image
    modalBody.className = 'modal-body mode-image';
    if (src) {
      const img = document.createElement('img');
      img.src = src;
      img.alt = title;
      modalBody.appendChild(img);
    } else {
      modalBody.innerHTML = `
        <div style="text-align:center;padding:60px 20px;color:var(--muted2);">
          <div style="font-size:40px;margin-bottom:16px;">🖼</div>
          <div style="font-family:'JetBrains Mono',monospace;font-size:12px;letter-spacing:1px;">
            Image non disponible<br>
            <span style="opacity:0.5;">Remplace data-src par le chemin de ton fichier</span>
          </div>
        </div>`;
    }
  }

  // Index courant
  currentIndex = visibleItems.indexOf(item);
  updateNavBtns();

  // Ouvrir
  backdrop.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  backdrop.classList.remove('open');
  document.body.style.overflow = '';
  // Vider l'iframe pour stopper le chargement
  setTimeout(() => { modalBody.innerHTML = ''; }, 300);
}

function navigate(dir) {
  const next = currentIndex + dir;
  if (next >= 0 && next < visibleItems.length) {
    currentIndex = next;
    openModal(visibleItems[currentIndex]);
  }
}

function updateNavBtns() {
  btnPrev.disabled = currentIndex <= 0;
  btnNext.disabled = currentIndex >= visibleItems.length - 1;
}

// Clic sur un item
items.forEach(item => {
  item.addEventListener('click', () => openModal(item));
});

// Boutons modal
btnClose.addEventListener('click', closeModal);
btnPrev.addEventListener('click', () => navigate(-1));
btnNext.addEventListener('click', () => navigate(+1));

// Clic backdrop
backdrop.addEventListener('click', e => {
  if (e.target === backdrop) closeModal();
});

// Clavier
document.addEventListener('keydown', e => {
  if (!backdrop.classList.contains('open')) return;
  if (e.key === 'Escape')      closeModal();
  if (e.key === 'ArrowLeft')   navigate(-1);
  if (e.key === 'ArrowRight')  navigate(+1);
});


// ─── BACK TO TOP ─────────────────────────
document.getElementById('back-top').addEventListener('click', e => {
  e.preventDefault();
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
