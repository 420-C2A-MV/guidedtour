const URL_PAYS = 'https://raw.githubusercontent.com/vasturiano/globe.gl/master/example/datasets/ne_110m_admin_0_countries.geojson';

const fiche = document.getElementById('fiche');
const champRecherche = document.getElementById('recherche');
const listePays = document.getElementById('liste-pays');
const zoneGlobe = document.getElementById('globe');
let donneesPays = {};
let paysSurvole = null;

// Enlève les accents et les majuscules pour comparer
function sansAccents(texte) {
  return texte.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
}

// Charge les infos des pays et remplit les suggestions de la barre de recherche
fetch('data/pays.json')
  .then(reponse => reponse.json())
  .then(donnees => {
    donneesPays = donnees;
    for (const code in donneesPays) {
      const option = document.createElement('option');
      option.value = donneesPays[code].nom;
      listePays.appendChild(option);
    }
  });

// Affiche la fiche d'un pays
function afficherFiche(code, nomAnglais) {
  const pays = donneesPays[code];

  if (pays) {
    fiche.innerHTML = `
      <h2>${pays.nom}</h2>
      <p><strong>Capitale :</strong> ${pays.capitale}</p>
      <p><strong>Langue :</strong> ${pays.langue}</p>
      <p><strong>Monnaie :</strong> ${pays.monnaie}</p>
      <p><strong>Hôtels :</strong> à venir</p>
      <p><strong>Restos :</strong> à venir</p>
      <p><strong>Avis :</strong> à venir</p>
    `;
  } else {
    fiche.innerHTML = `
      <h2>${nomAnglais}</h2>
      <p>Pas encore d'informations pour ce pays.</p>
    `;
  }

  fiche.classList.add('visible');
}

const monGlobe = Globe()
  .globeImageUrl('https://unpkg.com/three-globe/example/img/earth-blue-marble.jpg')
  (zoneGlobe);

// NOUVEAU : le globe prend la taille de sa zone (et non de toute la fenêtre),
// pour laisser la place au menu latéral. On recalcule quand la fenêtre change.
function ajusterTailleGlobe() {
  monGlobe.width(zoneGlobe.clientWidth).height(zoneGlobe.clientHeight);
}
ajusterTailleGlobe();
window.addEventListener('resize', ajusterTailleGlobe);

fetch(URL_PAYS)
  .then(reponse => reponse.json())
  .then(pays => {
    monGlobe
      .polygonsData(pays.features)
      .polygonAltitude(p => (p === paysSurvole ? 0.04 : 0.01))
      .polygonCapColor(p => (p === paysSurvole ? 'rgba(74, 144, 217, 0.6)' : 'rgba(200, 200, 200, 0.15)'))
      .polygonSideColor(() => 'rgba(0, 100, 0, 0.1)')
      .polygonStrokeColor(() => '#ffffff')
      .polygonLabel(({ properties }) => properties.ADMIN)
      .onPolygonHover(p => {
        paysSurvole = p;
        // Rafraîchit l'affichage pour surligner le pays sous la souris
        monGlobe
          .polygonAltitude(monGlobe.polygonAltitude())
          .polygonCapColor(monGlobe.polygonCapColor());
      })
      .onPolygonClick(({ properties }) => {
        // Certains pays ont le code -99, on prend alors l'autre code
        let code = properties.ISO_A2;
        if (code === '-99') {
          code = properties.ISO_A2_EH;
        }
        afficherFiche(code, properties.ADMIN);
      });
  });

// Barre de recherche : s'active avec Entrée ou en choisissant une suggestion
champRecherche.addEventListener('change', () => {
  const recherche = sansAccents(champRecherche.value);
  if (recherche === '') {
    return;
  }

  let codeTrouve = null;
  for (const code in donneesPays) {
    if (sansAccents(donneesPays[code].nom) === recherche) {
      codeTrouve = code;
    }
  }

  if (codeTrouve) {
    const pays = donneesPays[codeTrouve];
    afficherFiche(codeTrouve, pays.nom);
    monGlobe.pointOfView({ lat: pays.lat, lng: pays.lng, altitude: 1.8 }, 1000);
  } else {
    fiche.innerHTML = '<h2>Pays introuvable</h2><p>Essaie un autre nom.</p>';
    fiche.classList.add('visible');
  }
});
