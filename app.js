const photo=(name)=>`https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(name)}?width=900`;
const plans=[
{id:'caipirinha',name:'Caipirinha Tour',type:'pago',tag:'PAGADO · PLAN FIJO',fixed:true,image:photo('Lagoa Azul, Ilha Grande.jpg'),schedule:'Día 30 · 11:00–18:00 aprox.',desc:'Paseo en escuna con Abraão Tour. Praia do Amor (30 min), Praia de Fora (60 min, almuerzo aparte) y Lagoa Azul (60 min).',route:'Vila do Abraão → Praia do Amor → Praia de Fora → Lagoa Azul → Vila do Abraão',source:'https://abraaotour.com.br/angra-dos-reis/ilha-grande/caipirinha-tour/'},
{id:'guaxuma',name:'Praia da Guaxuma',type:'gratis',tag:'A PIE · GRATIS',image:photo('IlhaGrande-Abraao3.jpg'),desc:'Una caminata por la costa de Abraão. Desde Praia da Crena, Guaxuma queda a unos 4–5 minutos a pie.',route:'Vila do Abraão → Praia da Júlia → sector de Praia da Crena → Guaxuma',source:'https://www.ilhagrande.com.br/praias/enseada-do-abraao/praia-da-guaxuma/'},
{id:'aventureiro',name:'Praia do Aventureiro',type:'pago',tag:'EN BARCO · PAGO',image:photo('Praia do Aventureiro em Ilha Grande.jpg'),desc:'La playa del cocotero inclinado. Confirma que la Volta à Ilha haga parada y consulta el acceso a la reserva. La trilha T09 sale de Provetá.',route:'Desde Abraão en barco · confirma acceso, parada y precio',source:'https://visite.angra.rj.gov.br/acesso-a-vila-do-aventureiro'},
{id:'mirante',name:'Mirante da Praia Preta',type:'gratis',tag:'A PIE · GRATIS',image:photo('View Ilha Grande.JPG'),desc:'Una caminata corta desde Abraão para ver la ensenada desde el mirador.',route:'Vila do Abraão → Mirante da Praia Preta (T01)',source:'https://www.ilhagrande.com.br/atrativos/atividades/trilhas-da-ilha-grande/trilha-t01-circuito-na-vila-do-abraao/'},
{id:'feiticeira',name:'Cachoeira da Feiticeira',type:'gratis',tag:'A PIE · GRATIS',image:photo('Cachoeira da Feiticeira - Ilha Grande.JPG'),desc:'Una caminata por la selva hasta la cascada, con subidas y una bajada pronunciada.',route:'Vila do Abraão → Aqueduto → Cachoeira da Feiticeira (T01 + T02)',source:'https://www.ilhagrande.com.br/atrativos/cachoeira-da-feiticeira/'},
{id:'acaia',name:'Gruta do Acaiá en lancha',type:'pago',tag:'EN BARCO · PAGO',image:photo('Lagoa Azul, Ilha Grande.jpg'),desc:'Un paseo con paradas en las lagunas y en la gruta. El acceso a la gruta es estrecho y se cobra aparte. La foto muestra Lagoa Azul.',route:'Desde Abraão · confirma el itinerario y el precio con el operador',source:'https://cocoilhagrande.com.br/pt/coco-boat-passeios'},
{id:'paradisiacas',name:'Ilhas Paradisíacas',type:'pago',tag:'EN BARCO · PAGO',image:photo('Ilha Botinas (32200318795).jpg'),desc:'Un paseo de lancha por la bahía de Angra, con paradas para nadar y hacer snorkel.',route:'Desde Abraão · confirma el itinerario y el precio con el operador',source:'https://www.ilhagrandehiking.com/pt-br/tour/passeio-de-lancha-ilhas-paradisiacas'},
{id:'abraao',name:'Circuito de Abraão',type:'gratis',tag:'A PIE · GRATIS',image:photo('IlhaGrande-Abraao3.jpg'),desc:'Una caminata entre historia, bosque y pequeñas playas cerca de la villa.',route:'Vila do Abraão → Praia Preta → Aqueduto → Poção → Abraão (T01)',source:'https://www.ilhagrande.com.br/atrativos/atividades/trilhas-da-ilha-grande/trilha-t01-circuito-na-vila-do-abraao/'},
{id:'lopes',name:'Lopes Mendes',type:'gratis',tag:'A PIE · GRATIS',image:photo('Lopesmendes.jpg'),desc:'Una playa de arena blanca que recompensa una caminata larga entre la selva y el mar.',route:'Abraão → Palmas → Mangues → Pouso → Lopes Mendes (T10 + T11)',source:'https://www.ilhagrande.com.br/atrativos/atividades/trilhas-da-ilha-grande/trilha-t10-abraao-pouso/'},
{id:'abraaozinho',name:'Abraãozinho',type:'gratis',tag:'A PIE · GRATIS',image:photo('IlhaGrande-Abraao3.jpg'),desc:'Un paseo tranquilo por la costa para descubrir pequeñas playas y aguas calmadas.',route:'Abraão → Praia da Júlia → Praia da Crena → Abraãozinho',source:'https://www.ilhagrande.com.br/atrativos/atividades/trilhas-da-ilha-grande/trilha-t01-circuito-na-vila-do-abraao/'},
{id:'azul',name:'Lagoa Azul',type:'pago',tag:'EN BARCO · PAGO',image:photo('Lagoa Azul, Ilha Grande.jpg'),desc:'Agua clara, snorkel y paradas en la costa. Los recorridos dependen del operador.',route:'Desde Abraão · aproximadamente 4–5 horas · precio a consultar',source:'https://www.ilhagrande.com.br/atrativos/passeios/lagoa-azul-partindo-de-abraao/'},
{id:'meia',name:'Media vuelta a la isla',type:'pago',tag:'EN BARCO · PAGO',image:photo('Lagoa Azul e Barco.jpg'),desc:'Un día para descubrir lagunas, playas y rincones de la costa en lancha.',route:'Desde Abraão · aproximadamente 6–7 horas · precio a consultar',source:'https://www.ilhagrande.com.br/atrativos/passeios/passeios-nauticos-em-abraao/'},
{id:'barco',name:'Lopes Mendes en barco',type:'pago',tag:'BARCO + CAMINATA · PAGO',image:photo('IlhaGrande-LopesMendes1.jpg'),desc:'Una alternativa para llegar en barco a Pouso y terminar el camino a pie.',route:'Abraão → Pouso en barco → Lopes Mendes por T11 · precio a consultar',source:'https://www.ilhagrande.com.br/atrativos/atividades/trilhas-da-ilha-grande/trilha-t10-abraao-pouso/'}
];
const meals=['Cocinar juntos','Restaurante juntos','Desayunar juntos','Picnic o comida para llevar','Cada quien a su ritmo'];
const $=s=>document.querySelector(s);const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function renderCards(filter = 'todos') {
  const cards = plans.filter(plan => filter === 'todos' || plan.type === filter);
  const container = $('#cards');
  const opened = new Set([...container.querySelectorAll('.route-details[open]')].map(panel => panel.dataset.route));
  clearPlanMaps(container);
  container.innerHTML = cards.map(plan => `<article class="plan-card">
    <div class="card-image" style="background-image:url('${plan.image}')" role="img"
      aria-label="${esc(translate('Imagen de {place}', { place: translate(plan.name) }))}">
      <span class="badge">${esc(translate(plan.tag))}</span>
    </div>
    <div class="card-body">
      <h3>${esc(translate(plan.name))}</h3><p>${esc(translate(plan.desc))}</p>
      ${plan.schedule ? `<p><strong>${esc(translate(plan.schedule))}</strong><br>${translate('El folleto indica 11:30–17:30. Confirma el embarque con Abraão Tour.')}</p>` : ''}
      <div class="route"><b>${translate(plan.type === 'gratis' ? 'Ruta orientativa' : 'Detalles')}</b>${esc(translate(plan.route))}</div>
      <div class="card-links">
        <a href="${plan.source}" target="_blank" rel="noopener noreferrer">${translate('Más información ↗')}</a>
      </div>
      ${routeDetails(plan)}
    </div>
  </article>`).join('');
  container.querySelectorAll('.route-details').forEach(panel => {
    if (opened.has(panel.dataset.route)) panel.open = true;
  });
  connectPlanMaps(container);
}
const filters = document.querySelectorAll('[data-filter]');
filters.forEach(button => button.addEventListener('click', () => {
  filters.forEach(filter => filter.classList.toggle('active', filter === button));
  renderCards(button.dataset.filter);
}));

const people = ['Lara', 'Tainá', 'Du', 'Sergio'];
const slots = ['Mañana', 'Almuerzo', 'Tarde', 'Cena'];
const days = [
  ['29', '29 · Llegada'], ['30', '30'], ['31', '31'],
  ['01', '1'], ['02', '2'], ['03', '3 · Salida'],
];
const storageKey = 'ilha-grande-respuestas-v2';
const config = window.tripConfig;
const online = Boolean(config?.supabaseUrl && config?.publishableKey);
const requireCode = config?.requireGroupCode !== false;
let answers = online ? {} : readLocalAnswers();
let person = '';
let code = '';
let statusMessage = '';
let chartPerson = '';

function readLocalAnswers() {
  try {
    const stored = localStorage.getItem(storageKey);
    if (stored) return JSON.parse(stored);
    const legacy = JSON.parse(localStorage.getItem('ilha-grande-respuestas-v1') || '{}');
    // The previous calendar allowed arbitrary dates, so keep those records in its original storage.
    return Object.fromEntries(people.filter(name => legacy[name]).map(name => [
      name, { ...legacy[name], days: {} },
    ]));
  } catch {
    return {};
  }
}

function choices(items, selected, kind) {
  return items.map(([value, label]) => `<label class="choice">
    <input type="checkbox" name="${kind}" value="${esc(value)}" ${selected.includes(value) ? 'checked' : ''}>
    <span data-label="${esc(label)}">${esc(translate(label))}</span></label>`).join('');
}

function openSurvey() {
  const draft = answers[person] ?? { trips: [], meals: [], days: {}, notes: '' };
  $('#trip-choices').innerHTML = choices(plans.filter(plan => !plan.fixed).map(plan => [plan.id, plan.name]), draft.trips, 'trips');
  $('#meal-choices').innerHTML = choices(meals.map(meal => [meal, meal]), draft.meals, 'meals');
  $('#days').innerHTML = days.map(([id, label]) => `<fieldset class="day">
    <legend class="day-head" data-label="${esc(label)}">${esc(translate(label))}</legend>
    <div class="choices">${choices(slots.map(slot => [slot, slot]), draft.days[id] ?? [], 'day-' + id)}</div>
  </fieldset>`).join('');
  $('#notes').value = draft.notes;
  $('#access').hidden = true;
  $('#questions').hidden = false;
}

function compareTable(title, rows) {
  const columns = people.map(name => `<th scope="col">${name}${answers[name] ? '' : `<small>${translate('Pendiente')}</small>`}</th>`);
  const body = rows.map(([label, matches]) => `<tr><th scope="row">${esc(label)}</th>${people.map(name => {
    if (!answers[name]) return `<td class="pending" aria-label="${translate('Sin respuesta')}">—</td>`;
    return matches(answers[name]) ? `<td class="yes">${translate('Sí')}</td>` : `<td>${translate('No marcó')}</td>`;
  }).join('')}</tr>`);
  return `<div class="compare-scroll"><table class="compare-table"><caption>${translate(title)}</caption>
    <thead><tr><th scope="col">${translate('Opción')}</th>${columns.join('')}</tr></thead>
    <tbody>${body.join('')}</tbody></table></div>`;
}

function renderComparison() {
  const canRead = !requireCode || Boolean(code);
  $('#refresh').hidden = !online || !canRead;
  $('#comparison-note').textContent = translate(online
    ? (canRead ? 'Compara las respuestas guardadas por los cuatro.' : 'Elige tu perfil e introduce el código del grupo para ver las respuestas.')
    : 'Respuestas de este navegador. El guardado compartido está pendiente de activar.');
  if (online && !canRead) {
    $('#comparison').replaceChildren();
    return;
  }
  const comments = people.filter(name => answers[name]?.notes?.trim()).map(name =>
    `<li><strong>${name}</strong> · ${esc(answers[name].notes)}</li>`);
  const trips = plans.filter(plan => !plan.fixed).map(plan => [translate(plan.name), answer => answer.trips.includes(plan.id)]);
  const mealOptions = meals.map(meal => [translate(meal), answer => answer.meals.includes(meal)]);
  const moments = days.flatMap(([id, label]) =>
    slots.map(slot => [`${translate(label)} · ${translate(slot)}`, answer => answer.days[id]?.includes(slot)]));
  if (!answers[chartPerson]) chartPerson = '';
  $('#comparison').innerHTML = [
    ...plans.filter(plan => plan.fixed).map(plan => `<section class="chart-card day-recap">
      <h3>${esc(plan.name)}</h3>
      <p><strong>${translate('Pagado y confirmado para los cuatro')}</strong> · ${esc(translate(plan.schedule))}</p>
      <p>${esc(choiceNames(people))}</p>
    </section>`),
    sharedDaysRecap(),
    renderCharts(),
    compareSummary([...trips, ...mealOptions, ...moments]),
    `<details class="result-tables"><summary>${translate('Ver tablas completas')}</summary>
      ${compareTable('Paseos', trips)}
      ${compareTable('Comidas', mealOptions)}
      ${compareTable('Momentos para compartir', moments)}</details>`,
    comments.length > 0 ? `<h3>${translate('Comentarios del grupo')}</h3><ul class="group-comments">${comments.join('')}</ul>` : '',
    invitationForm(),
  ].join('');
  $('#chart-person')?.addEventListener('change', event => {
    chartPerson = event.target.value;
    updateCharts(trips, mealOptions);
  });
  updateCharts(trips, mealOptions);
  connectInvitation();
}

function sharedDaysRecap() {
  const respondents = people.filter(name => answers[name]);
  if (respondents.length < 2) return '';
  const scores = days.map(([id, label]) => ({
    label: translate(label),
    score: slots.reduce((sum, slot) => {
      const count = respondents.filter(name => answers[name].days[id]?.includes(slot)).length;
      return sum + count * (count - 1) / 2;
    }, 0),
  }));
  const best = Math.max(...scores.map(day => day.score));
  const worst = Math.min(...scores.map(day => day.score));
  const sticker = (tone, icon, title, score, joke) => `<article class="day-sticker ${tone}">
    <span class="day-sticker-icon" aria-hidden="true">${icon}</span>
    <h4>${translate(title)}</h4>
    <ul class="day-sticker-dates">${scores.filter(day => day.score === score)
      .map(day => `<li>${esc(day.label)}</li>`).join('')}</ul>
    <p>${translate(joke)}</p>
  </article>`;
  return `<section class="chart-card day-recap">
    <h3>${translate('Días para compartir')}</h3>
    <p>${translate('Contamos las parejas que coinciden en cada horario del día.')}</p>
    ${best === worst
      ? `<p>${translate(best ? 'Todos los días empataron. Hasta el calendario pidió un desempate.' : 'Todavía no hay horarios en común. La isla ya cuenta con más vida social que este calendario.')}</p>`
      : `<div class="day-stickers">
         ${sticker('day-sticker-best', '☀', 'Más coincidencias', best, 'Milagro: el grupo consiguió ponerse de acuerdo.')}
         ${sticker('day-sticker-quiet', '☾', 'Menos coincidencias', worst, 'Ese día el plan grupal se tomó vacaciones.')}
       </div>`}
  </section>`;
}

function invitationForm() {
  const eligible = plans.filter(plan => plan.fixed || tripVoters(plan.id).length >= 2);
  return `<section class="chart-card trip-invitation">
    <h3>${translate('Preparar invitación')}</h3>
    ${eligible.length ? `<p>${translate('Elige un plan confirmado o un paseo con al menos dos votos.')}</p>
      <label for="invite-trip">${translate('Paseo para la invitación')}</label>
      <select id="invite-trip">${eligible.map(plan => `<option value="${plan.id}">${esc(translate(plan.name))}</option>`).join('')}</select>
      <label for="invite-slot">${translate('Día y momento propuestos')}</label>
      <select id="invite-slot"></select>
      <p id="invite-note" role="status"></p>
      <label for="invite-message">${translate('Mensaje de invitación')}</label>
      <textarea id="invite-message" rows="4" readonly></textarea>
      <button class="filter" id="invite-copy" type="button">${translate('Copiar invitación')}</button>
      <p id="invite-status" role="status"></p>`
      : `<p>${translate('La invitación se habilita cuando un paseo tiene al menos dos votos.')}</p>`}
  </section>`;
}

function tripVoters(id) {
  return people.filter(name => answers[name]?.trips.includes(id));
}

function connectInvitation() {
  const trip = $('#invite-trip');
  if (!trip) return;
  const moment = $('#invite-slot');
  const message = $('#invite-message');
  let schedule = [];
  const updateMessage = () => {
    const plan = plans.find(item => item.id === trip.value);
    const option = schedule[Number(moment.value)];
    message.value = plan.schedule
      ? translate('¡Nos vemos para {trip}! {schedule} Ya está pagado y confirmado para los cuatro.', { trip: translate(plan.name), schedule: translate(plan.schedule) })
      : translate('¿Vamos a {trip}? Propongo el {day}, en el horario de {slot}. ¿Quién se apunta?', {
      trip: translate(plan.name), day: option.day, slot: option.slot,
    });
    $('#invite-status').textContent = '';
  };
  const suggest = () => {
    const voters = tripVoters(trip.value);
    const planned = plans.find(plan => plan.id === trip.value)?.schedule;
    if (planned) {
      moment.innerHTML = `<option value="0">${esc(translate(planned))}</option>`;
      moment.disabled = true;
      $('#invite-note').textContent = translate('Este paseo ya tiene un horario previsto.');
      updateMessage();
      return;
    }
    moment.disabled = false;
    schedule = days.flatMap(([id, label]) => slots.map(slot => ({
      day: translate(label), slot: translate(slot),
      count: voters.filter(name => answers[name].days[id]?.includes(slot)).length,
    })));
    const best = Math.max(...schedule.map(option => option.count));
    moment.innerHTML = schedule.map((option, index) =>
      `<option value="${index}">${esc(option.day)} · ${esc(option.slot)} (${option.count}/${voters.length})</option>`).join('');
    moment.selectedIndex = schedule.findIndex(option => option.count === best);
    $('#invite-note').textContent = translate(best >= 2
      ? 'Sugerencia según la disponibilidad de quienes votaron por el paseo.'
      : 'Aún no coinciden dos interesados en un horario. Elige uno para proponerlo al grupo.');
    updateMessage();
  };
  trip.addEventListener('change', suggest);
  moment.addEventListener('change', updateMessage);
  $('#invite-copy').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(message.value);
      $('#invite-status').textContent = translate('Invitación copiada.');
    } catch {
      message.select();
      $('#invite-status').textContent = translate('Seleccioné el texto para que puedas copiarlo.');
    }
  });
  suggest();
}

function renderCharts() {
  const respondents = people.filter(name => answers[name]);
  if (!respondents.length) {
    return `<p class="chart-empty">${translate('Los gráficos aparecerán cuando alguien guarde su respuesta.')}</p>`;
  }
  return `<section class="results-charts" aria-label="${translate('Gráficos de resultados')}">
    <div class="chart-toolbar">
      <p>${translate('Toca una barra o un horario para ver quién lo eligió.')}</p>
      <div>
        <label for="chart-person">${translate('Filtrar por persona')}</label>
        <select id="chart-person">
          <option value="">${translate('Todo el grupo')}</option>
          ${respondents.map(name => `<option value="${name}" ${chartPerson === name ? 'selected' : ''}>${name}</option>`).join('')}
        </select>
      </div>
    </div>
    <div id="chart-content"></div>
  </section>`;
}

function choiceNames(names) {
  return names.length
    ? new Intl.ListFormat(language).format(names)
    : translate('Nadie marcó esta opción.');
}

function chartBars(title, rows, respondents) {
  const ranked = rows.map(([label, matches]) => [label, respondents.filter(name => matches(answers[name]))]);
  ranked.sort((a, b) => b[1].length - a[1].length);
  return `<section class="chart-card">
    <h3>${translate(title)}</h3>
    <div class="chart-bars">${ranked.map(([label, names]) => {
      const share = 100 * names.length / respondents.length;
      const highlighted = title === 'Paseos' && !chartPerson && names.length >= 3;
      return `<details class="chart-bar${highlighted ? ' chart-bar-highlight' : ''}">
        <summary>
          <span class="chart-bar-label">${esc(label)} ${highlighted ? `<span class="chart-highlight-tag">${translate('Destacado')}</span>` : ''}</span>
          <strong class="chart-count">${names.length}/${respondents.length}</strong>
          <span class="chart-track" aria-hidden="true"><span style="width:${share}%"></span></span>
        </summary>
        <p>${esc(choiceNames(names))}</p>
      </details>`;
    }).join('')}</div>
  </section>`;
}

function availabilityChart(respondents) {
  const cells = days.map(([id, label]) => `<tr>
    <th scope="row">${esc(translate(label))}</th>
    ${slots.map(slot => {
      const names = respondents.filter(name => answers[name].days[id]?.includes(slot));
      const count = `${names.length}/${respondents.length}`;
      const slotLabel = `${translate(label)} · ${translate(slot)}`;
      return `<td><button class="heat-cell" type="button" data-level="${Math.ceil(4 * names.length / respondents.length)}"
        data-slot="${esc(slotLabel)}" data-names="${esc(choiceNames(names))}"
        aria-label="${esc(`${slotLabel}: ${count}`)}" aria-pressed="false">${count}</button></td>`;
    }).join('')}
  </tr>`).join('');

  return `<section class="chart-card chart-availability">
    <h3>${translate('Disponibilidad del grupo')}</h3>
    <p>${translate('El color más intenso indica más personas disponibles.')}</p>
    <div class="chart-heatmap-scroll">
      <table class="chart-heatmap" aria-label="${translate('Disponibilidad del grupo')}">
        <thead><tr><th scope="col">${translate('Día')}</th>
          ${slots.map(slot => `<th scope="col">${translate(slot)}</th>`).join('')}</tr></thead>
        <tbody>${cells}</tbody>
      </table>
    </div>
    <p class="chart-slot-details" role="status">${translate('Elige un horario para ver los nombres.')}</p>
  </section>`;
}

function updateCharts(trips, mealOptions) {
  const content = $('#chart-content');
  if (!content) return;
  const respondents = chartPerson ? [chartPerson] : people.filter(name => answers[name]);
  content.innerHTML = [
    chartBars('Paseos', trips, respondents),
    chartBars('Comidas', mealOptions, respondents),
    availabilityChart(respondents),
  ].join('');

  content.querySelector('.chart-heatmap').addEventListener('click', event => {
    const cell = event.target.closest('.heat-cell');
    if (!cell) return;
    content.querySelector('.heat-cell[aria-pressed="true"]')?.setAttribute('aria-pressed', 'false');
    cell.setAttribute('aria-pressed', 'true');
    content.querySelector('.chart-slot-details').textContent = `${cell.dataset.slot} · ${cell.dataset.names}`;
  });
}

function compareSummary(options) {
  const respondents = people.filter(name => answers[name]);
  const votes = options.map(([label, matches]) => [
    label, respondents.filter(name => matches(answers[name])),
  ]);
  const agreed = votes.filter(([, selected]) => selected.length === respondents.length && selected.length > 1);
  const mixed = votes.filter(([, selected]) => selected.length > 0 && selected.length < respondents.length);
  const list = (title, rows, emptyText) => `<div><h3>${translate(title)}</h3>${rows.length
    ? `<ul>${rows.map(([label, selected]) =>
      `<li><strong>${esc(label)}</strong> · ${selected.join(', ')}</li>`).join('')}</ul>`
    : `<p>${translate(emptyText)}</p>`}</div>`;

  return `<div class="compare-summary"><p><strong>${translate('{count} de {total} personas respondieron', { count: respondents.length, total: people.length })}</strong></p>
    ${respondents.length >= 2 ? `<div class="compare-summary-grid">
      ${list('Coincidencias entre quienes respondieron', agreed, 'Todavía no hay opciones en común.')}
      ${list('Preferencias diferentes', mixed, 'Todavía no hay diferencias.')}
    </div>` : `<p>${translate('Las coincidencias y diferencias aparecen cuando responden al menos dos personas.')}</p>`}
  </div>`;
}

async function sharedRequest(name, accessCode, answer = null) {
  const response = await fetch(new URL('/rest/v1/rpc/ilha_grande_poll', config.supabaseUrl), {
    method: 'POST',
    headers: { apikey: config.publishableKey, 'Content-Type': 'application/json' },
    body: JSON.stringify({ p_person: name, p_code: accessCode, p_answer: answer }),
  });
  if (response.status === 401 || response.status === 403) {
    throw new Error('No se pudo validar el acceso. Revisa el código o inténtalo más tarde.');
  }
  if (!response.ok) throw new Error('No se pudo conectar con las respuestas compartidas. Inténtalo de nuevo.');
  return response.json();
}

function showStatus(message) {
  statusMessage = message;
  $('#saved').textContent = translate(message);
}

$('#person').addEventListener('change', event => {
  person = event.target.value;
  code = '';
  $('#code').value = '';
  $('#questions').hidden = true;
  $('#hint').hidden = Boolean(person);
  $('#access').hidden = !online || !person || !requireCode;
  showStatus('');
  if (person && !online) openSurvey();
  if (person && online && !requireCode) withProfileLocked(async () => {
    answers = await sharedRequest(person, '');
    openSurvey();
    renderComparison();
  });
  renderComparison();
});

async function withProfileLocked(work) {
  const controls = ['#person', '#code', '#access button', '#submit-answer', '#refresh'];
  controls.forEach(selector => { $(selector).disabled = true; });
  try {
    await work();
  } catch (error) {
    showStatus(error.message);
  } finally {
    controls.forEach(selector => { $(selector).disabled = false; });
  }
}

$('#access').addEventListener('submit', event => {
  event.preventDefault();
  withProfileLocked(async () => {
    const candidate = $('#code').value.trim();
    showStatus('Abriendo las respuestas…');
    answers = await sharedRequest(person, candidate);
    code = candidate;
    $('#code').value = '';
    openSurvey();
    renderComparison();
    showStatus('');
  });
});

$('#questions').addEventListener('change', event => {
  if (event.target.matches('input, textarea')) showStatus('Cambios sin guardar.');
});
$('#notes').addEventListener('input', () => showStatus('Cambios sin guardar.'));

$('#submit-answer').addEventListener('click', () => {
  const selected = name => [...document.querySelectorAll(`input[name="${name}"]:checked`)].map(input => input.value);
  const answer = {
    trips: selected('trips'),
    meals: selected('meals'),
    days: Object.fromEntries(days.map(([id]) => [id, selected('day-' + id)])),
    notes: $('#notes').value.trim(),
  };
  withProfileLocked(async () => {
    if (online) {
      showStatus('Guardando la respuesta…');
      answers = await sharedRequest(person, code, answer);
    } else {
      const updated = { ...readLocalAnswers(), [person]: answer };
      localStorage.setItem(storageKey, JSON.stringify(updated));
      answers = updated;
    }
    renderComparison();
    showStatus(online ? 'Tu respuesta ya está visible para el grupo.' : 'Respuesta guardada en este navegador.');
  });
});

$('#refresh').addEventListener('click', () => withProfileLocked(async () => {
  answers = await sharedRequest(person || people[0], code);
  renderComparison();
  showStatus('Respuestas del grupo actualizadas.');
}));

$('#export').addEventListener('click', () => {
  const blob = new Blob([JSON.stringify({ version: 2, respuestas: answers }, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'ilha-grande-respuestas.json';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});

$('#notes').maxLength = 1000;
if (online) $('#storage-note').textContent = requireCode
  ? 'Al guardar, tus preferencias y comentarios quedan visibles para el grupo.'
  : 'Cualquiera con el enlace puede ver las respuestas y editar un perfil.';
const pageTranslations = collectPageTranslations();

function renderLanguage() {
  document.documentElement.lang = language;
  document.title = translate('Ilha Grande · Nuestro viaje');
  $('#language').value = language;
  pageTranslations.forEach(update => update());
  $('#questions').querySelectorAll('[data-label]').forEach(element => {
    element.textContent = translate(element.dataset.label);
  });
  showStatus(statusMessage);
  renderCards($('[data-filter].active').dataset.filter);
  setupOverview(plans);
  showOverview();
  renderComparison();
}

$('#language').addEventListener('change', event => {
  language = event.target.value;
  try {
    localStorage.setItem('ilha-grande-language', language);
  } catch {
    // The preference still applies for this visit.
  }
  renderLanguage();
});
renderLanguage();
if (online && !requireCode) $('#refresh').click();
