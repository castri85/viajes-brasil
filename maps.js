const walkColor = '#b34312';
const boatColor = '#135aa5';
const overviewPlaces = [
  'Vila do Abraão', 'Praia do Abraãozinho', 'Lopes Mendes', 'Lagoa Azul', 'Lagoa Verde',
  'Pico do Papagaio', 'Praia de Araçatiba', 'Aventureiro', 'Dois Rios', 'Praia da Feiticeira',
];

const mapPlans = {
  caipirinha: {
    stops: ['Vila do Abraão', 'Praia do Amor', 'Praia de Fora', 'Lagoa Azul', 'Vila do Abraão'],
    tracks: [],
  },
  guaxuma: {
    stops: ['Vila do Abraão', 'Praia da Júlia', 'Praia da Crena', 'Praia da Guaxuma'],
    tracks: [['guaxuma', walkColor]],
  },
  aventureiro: {
    stops: ['Vila do Abraão', 'Aventureiro'],
    tracks: [],
  },
  mirante: {
    stops: ['Vila do Abraão', 'Mirante da Praia Preta'],
    tracks: [['mirante', walkColor]],
  },
  feiticeira: {
    stops: ['Vila do Abraão', 'Aqueduto', 'Cachoeira da Feiticeira'],
    tracks: [['feiticeira', walkColor]],
  },
  acaia: {
    stops: ['Vila do Abraão', 'Lagoa Azul', 'Lagoa Verde', 'Gruta do Acaiá'],
    tracks: [],
  },
  paradisiacas: {
    stops: ['Vila do Abraão', 'Ilha de Cataguases', 'Ilhas Botinas'],
    tracks: [],
  },
  abraao: {
    stops: ['Vila do Abraão', 'Praia Preta', 'Aqueduto', 'Poção', 'Vila do Abraão'],
    tracks: [['abraao', walkColor]],
  },
  lopes: {
    stops: ['Vila do Abraão', 'Palmas', 'Praia do Mangue', 'Praia do Pouso', 'Lopes Mendes'],
    tracks: [['lopes', walkColor]],
  },
  abraaozinho: {
    stops: ['Vila do Abraão', 'Praia da Júlia', 'Praia da Crena', 'Praia do Abraãozinho'],
    tracks: [['abraaozinho', walkColor]],
  },
  azul: {
    stops: ['Vila do Abraão', 'Lagoa Azul', 'Freguesia de Santana', 'Praia do Japariz'],
    tracks: [],
  },
  meia: {
    stops: ['Vila do Abraão', 'Lagoa Verde', 'Aripeba', 'Lagoa Azul', 'Praia da Feiticeira'],
    tracks: [],
  },
  barco: {
    stops: ['Vila do Abraão', 'Praia do Pouso', 'Lopes Mendes'],
    tracks: [['pousoBoat', boatColor], ['pousoWalk', walkColor]],
  },
};

const mapViews = new WeakMap();
const mapAttribution = '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>';

function routeDetails(plan) {
  return `<details class="route-details" data-route="${plan.id}">
    <summary>${translate('Mapa del plan')}</summary>
    <div class="map-canvas" role="region" aria-label="${esc(translate('Mapa de {place}', { place: translate(plan.name) }))}"></div>
    ${stopList(mapPlans[plan.id])}
    <p class="map-note">${translate(mapPlans[plan.id].tracks.length
      ? 'Trazado orientativo. Sigue la señalización local.'
      : 'Paradas posibles. Confirma las paradas y el orden con el operador.')}</p>
  </details>`;
}

function stopList(route) {
  return `<ol class="map-stops">${route.stops.map(name => `<li>${esc(name)}</li>`).join('')}</ol>`;
}

function displayMap(element, id) {
  if (!window.L) {
    element.textContent = translate('El mapa no está disponible en este momento.');
    return;
  }
  let view = mapViews.get(element);
  if (!view) {
    const map = L.map(element, { scrollWheelZoom: false, maxBoundsViscosity: 1 });
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19, attribution: mapAttribution,
    }).addTo(map);
    L.control.scale({ imperial: false }).addTo(map);
    view = { map, features: L.featureGroup().addTo(map) };
    mapViews.set(element, view);
  }

  const { map, features } = view;
  const route = mapPlans[id];
  const stops = route?.stops ?? overviewPlaces;
  features.clearLayers();

  for (const [track, color] of route?.tracks ?? []) {
    const latLngs = islandGeography.tracks[track];
    L.polyline(latLngs, { color: '#fff', weight: 8, opacity: .9, interactive: false }).addTo(features);
    L.polyline(latLngs, {
      color, weight: 4, opacity: 1, dashArray: color === boatColor ? '8 7' : null,
    }).addTo(features).bindPopup(translate(color === boatColor ? 'Tramo en barco' : 'Recorrido a pie'));
  }

  [...new Set(stops)].forEach((name, index) => {
    const point = islandGeography.places[name];
    const marker = L.circleMarker(point, {
      radius: route && index === 0 ? 7 : 5,
      color: '#fff', weight: 2, fillColor: route && index === 0 ? '#b34312' : '#174b42', fillOpacity: 1,
    }).addTo(features).bindPopup(name);
    if (!route) marker.bindTooltip(name, { direction: 'top' });
  });

  map.invalidateSize();
  map.fitBounds(features.getBounds(), { padding: [24, 24], maxZoom: 16, animate: false });
}

function clearPlanMaps(container) {
  container.querySelectorAll('.map-canvas').forEach(element => mapViews.get(element)?.map.remove());
}

function connectPlanMaps(container) {
  container.querySelectorAll('.route-details').forEach(panel => {
    const show = () => {
      if (panel.open) displayMap(panel.querySelector('.map-canvas'), panel.dataset.route);
    };
    panel.addEventListener('toggle', show);
    show();
  });
}

function setupOverview(plans) {
  const select = document.querySelector('#map-plan');
  const selected = select.value;
  select.innerHTML = `<option value="">${translate('Lugares de Ilha Grande')}</option>` + plans.map(plan =>
    `<option value="${plan.id}">${esc(translate(plan.name))}</option>`).join('');
  select.value = selected || '';
  if (select.dataset.connected) return;
  select.addEventListener('change', showOverview);
  document.querySelector('#map-overview').addEventListener('toggle', showOverview);
  select.dataset.connected = 'true';
}

function showOverview() {
  if (!document.querySelector('#map-overview').open) return;
  const id = document.querySelector('#map-plan').value;
  document.querySelector('#map-overview-stops').innerHTML = mapPlans[id] ? stopList(mapPlans[id]) : '';
  displayMap(document.querySelector('#island-map'), id);
}
