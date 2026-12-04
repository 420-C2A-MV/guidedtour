// =========================================================
// Menu latéral : logo + anneau (adapté de la maquette Figma de Zak)
// =========================================================

const logoBtn = document.getElementById('logoBtn');
const hint = document.getElementById('hint');
const ringWrap = document.getElementById('ringWrap');
const ring = document.getElementById('ring');
const segRecherche = document.getElementById('segRecherche');

// 1) Clic sur le logo : l'anneau apparaît, le texte et la flèche disparaissent
logoBtn.addEventListener('click', () => {
  ringWrap.classList.add('visible');
  hint.classList.add('hidden');
});

// 2) Curseur (ou clavier) sur une partie : l'anneau arrête de tourner.
//    Quand le curseur part, l'anneau recommence à tourner.
ring.querySelectorAll('.seg').forEach(seg => {
  seg.addEventListener('mouseenter', () => ring.classList.add('paused'));
  seg.addEventListener('mouseleave', () => ring.classList.remove('paused'));
  seg.addEventListener('focus', () => ring.classList.add('paused'));
  seg.addEventListener('blur', () => ring.classList.remove('paused'));
});

// 3) « recherche » : on est déjà sur cette page,
//    alors on place le curseur dans la barre de recherche au lieu de recharger.
segRecherche.addEventListener('click', (evenement) => {
  evenement.preventDefault();
  document.getElementById('recherche').focus();
});

// 4) Les autres parties (avis, hotels, billets) suivent simplement leur lien (href).
