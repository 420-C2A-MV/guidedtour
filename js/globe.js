const URL_PAYS = 'https://raw.githubusercontent.com/vasturiano/globe.gl/master/example/datasets/ne_110m_admin_0_countries.geojson';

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
        console.log('Pays cliqué :', properties.ADMIN, properties.ISO_A2);
      });
  });