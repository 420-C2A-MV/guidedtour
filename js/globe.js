const URL_PAYS = 'https://raw.githubusercontent.com/vasturiano/globe.gl/master/example/datasets/ne_110m_admin_0_countries.geojson';

const fiche = document.getElementById('fiche');
let donneesPays = {};

// Charge les infos des pays depuis notre fichier
fetch('data/pays.json')
  .then(reponse => reponse.json())
  .then(donnees => {
    donneesPays = donnees;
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
  (document.getElementById('globe'));

fetch(URL_PAYS)
  .then(reponse => reponse.json())
  .then(pays => {
    monGlobe
      .polygonsData(pays.features)
      .polygonCapColor(() => 'rgba(200, 200, 200, 0.3)')
      .polygonSideColor(() => 'rgba(0, 100, 0, 0.1)')
      .polygonLabel(({ properties }) => properties.ADMIN)
      .onPolygonClick(({ properties }) => {
        // Certains pays ont le code -99, on prend alors l'autre code
        let code = properties.ISO_A2;
        if (code === '-99') {
          code = properties.ISO_A2_EH;
        }
        afficherFiche(code, properties.ADMIN);
      });
  });