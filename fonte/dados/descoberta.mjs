export const styles = [
  { id: 'praia', label: 'Relaxar em uma praia paradisíaca', image: 'destinos/bocagrande.webp', place: 'Cartagena, Colômbia', position: 'center 61%' },
  { id: 'cidade', label: 'Conhecer uma cidade extraordinária', image: 'destinos/brasilia.jpg', place: 'Brasília, Brasil', position: 'center 50%' },
  { id: 'aventura', label: 'Viver uma aventura', image: 'destinos/cachoeira.jpg', place: 'Mata Sul, Brasil', position: 'center 71%' },
  { id: 'romance', label: 'Fazer uma viagem romântica', image: 'destinos/monte-verde.jpg', place: 'Monte Verde, Brasil', position: 'center 56%' },
  { id: 'culturas', label: 'Explorar culturas diferentes', image: 'destinos/colombia.jpg', place: 'Cartagena, Colômbia', position: 'center 49%' },
  { id: 'rotina', label: 'Fugir da rotina', image: 'destinos/bariloche.jpg', place: 'Bariloche, Argentina', position: 'center 61%' },
];

export const interests = {
  natureza: 'Natureza',
  gastronomia: 'Gastronomia',
  cultura: 'Cultura',
  luxo: 'Luxo',
  aventura: 'Aventura',
  descanso: 'Descanso',
};

export const budgets = [
  ['economica', 'Até R$ 1 mil', 0, 1000],
  ['moderada', 'De R$ 1 mil a R$ 3 mil', 1000, 3000],
  ['ampliada', 'De R$ 3 mil a R$ 5 mil', 3000, 5000],
  ['especial', 'A partir de R$ 5 mil', 5000, null],
  ['aberta', 'Quero ver todas as faixas', 0, null],
];

export const periods = [
  ['logo', 'Assim que possível'],
  ['meses', 'Nos próximos meses'],
  ['ferias', 'Férias'],
  ['data', 'Data específica'],
  ['planejando', 'Ainda estou planejando'],
];

export const destinations = {
  'posse-presidencial-brasilia': {
    name: 'Brasília', country: 'Brasil', region: 'Centro-Oeste', departure: '2027-01-03',
    styles: ['cidade', 'culturas'], interests: ['cultura'],
    experiences: ['Arquitetura modernista', 'Esplanada dos Ministérios'],
    why: 'A cidade reúne arquitetura modernista e espaços cívicos em torno da Esplanada dos Ministérios.',
    map: 'Congresso Nacional, Brasília, DF', position: 'center 52%',
  },
  'rota-das-8-cachoeiras': {
    name: 'São Benedito do Sul', country: 'Brasil', region: 'Pernambuco', departure: '2027-02-28',
    styles: ['aventura', 'rotina'], interests: ['natureza', 'aventura'],
    experiences: ['Trilha de nível moderado', 'Cachoeiras', 'Guia local'],
    why: 'A Rota das 8 Cachoeiras coloca um dia de caminhada e banho de natureza na agenda, com guia local e transporte no passeio anunciado.',
    map: 'São Benedito do Sul, Pernambuco', position: 'center 67%',
  },
  'monte-verde': {
    name: 'Monte Verde', country: 'Brasil', region: 'Minas Gerais', departure: '2027-06-30',
    styles: ['romance', 'rotina'], interests: ['natureza', 'gastronomia', 'descanso'],
    experiences: ['Serra da Mantiqueira', 'Gastronomia de montanha', 'City tour'],
    why: 'O clima de vila de montanha, o fondue e os passeios pela Mantiqueira combinam com alguns dias a dois ou longe da rotina.',
    map: 'Monte Verde, Camanducaia, MG', position: 'center 55%',
  },
  'expedicao-amazone-se': {
    name: 'Amazônia', country: 'Brasil', region: 'Amazonas', departure: '2027-07-29',
    styles: ['aventura', 'culturas', 'rotina'], interests: ['natureza', 'cultura', 'aventura'],
    experiences: ['Encontro das Águas', 'Presidente Figueiredo', 'Cultura de Manaus'],
    why: 'O roteiro divulgado passa por Manaus e Presidente Figueiredo, ligando as paisagens dos rios à cultura da região.',
    map: 'Encontro das Águas, Manaus, AM', position: 'center 55%',
  },
  'bariloche': {
    name: 'Bariloche', country: 'Argentina', region: 'Patagônia',
    styles: ['romance', 'rotina', 'aventura'], interests: ['natureza', 'aventura', 'descanso'],
    experiences: ['Lagos e paisagens de montanha', 'Inverno na Patagônia'],
    why: 'Entre o lago Nahuel Huapi e as montanhas da Patagônia, Bariloche combina paisagens de inverno com tempo para desacelerar.',
    season: ['Para quem busca neve, o turismo local indica a temporada de junho a setembro.', 'https://www.barilocheturismo.gob.ar/es/esqui-y-nieve'],
    map: 'San Carlos de Bariloche, Argentina', position: 'center 61%',
  },
  colombia: {
    name: 'Cartagena', country: 'Colômbia', region: 'Caribe colombiano', departure: '2027-11-22',
    styles: ['praia', 'cidade', 'culturas', 'romance'], interests: ['cultura', 'gastronomia', 'descanso'],
    experiences: ['Cidade Amuralhada', 'Culinária caribenha', 'Orla de Bocagrande'],
    why: 'Cartagena combina a Cidade Amuralhada com o mar do Caribe. O roteiro anunciado também passa por Bogotá e Medellín. Confirme o tempo de praia com a equipe.',
    season: ['Para aproveitar a praia, dezembro a abril costuma ter menos chuva.', 'https://colombia.travel/es/cartagena'],
    photo: 'destinos/bocagrande.webp', secondary: 'destinos/colombia.jpg',
    map: 'Cartagena de Indias, Colombia', position: 'center 58%',
  },
};

export function discoveryData(trips) {
  return trips.map((trip) => {
    const destination = destinations[trip.id];
    return {
      ...destination,
      id: trip.id,
      month: trip.month,
      date: trip.date,
      price: trip.price ?? null,
      until: trip.until ?? null,
      photo: destination.photo ?? trip.photo,
      alt: destination.photo ? 'Praia de Bocagrande em Cartagena' : trip.alt,
    };
  });
}

export function mapUrl(place) {
  return 'https://www.google.com/maps/search/?api=1&amp;query=' + encodeURIComponent(place);
}

export function editorialMarkup(entries) {
  const shortWhy = (entry) => entry.why.split('. ')[0].replace(/\.$/, '') + '.';
  return `
    <section class="world-section" id="destinos" aria-labelledby="world-title">
      <div class="wrap world-inner">
        <div class="section-head" data-reveal>
          <div><p class="kicker">Do Brasil ao mundo</p><h2 id="world-title">Explore novos destinos</h2></div>
          <p>Das trilhas de cachoeira às montanhas da Patagônia: os lugares que a Sena Tur leva você para conhecer.</p>
        </div>
        <div class="world-filters" role="group" aria-label="Filtrar destinos" data-world-filters hidden>
          <button type="button" class="pill" aria-pressed="true" data-world-filter="all">Todos</button>
          <button type="button" class="pill" aria-pressed="false" data-world-filter="nacional">Brasil</button>
          <button type="button" class="pill" aria-pressed="false" data-world-filter="internacional">Internacionais</button>
          <button type="button" class="pill" aria-pressed="false" data-world-filter="natureza">Natureza</button>
          <button type="button" class="pill" aria-pressed="false" data-world-filter="cultura">Cultura</button>
        </div>
        <div class="world-grid" data-world-grid>
        ${entries.map((entry, index) => {
          const file = entry.secondary ?? entry.photo;
          const alt = entry.secondary ? 'Rua colorida do centro histórico de Cartagena' : entry.alt;
          return `
          <article class="world-card" data-world-card data-slot="${index + 1}" data-world-tags="${entry.country === 'Brasil' ? 'nacional' : 'internacional'} ${entry.interests.join(' ')}">
            <a href="${entry.id}.html" class="world-card-link">
              <div class="world-photo" style="--position:${entry.position}"><img src="assets/img/${file}" alt="${alt}" loading="lazy" decoding="async"><h3>${entry.name}</h3><span class="world-go" aria-hidden="true"></span></div>
              <div class="world-card-content">
                <p class="world-place">${entry.region}, ${entry.country}</p>
                <p class="world-card-extra">${shortWhy(entry)}</p>
                <span class="world-card-action">Conhecer destino</span>
              </div>
            </a>
          </article>`;
        }).join('')}
        </div>
        <p class="sr-only" role="status" data-world-status></p>
      </div>
    </section>`;
}

function optionMarkup(name, id, label, type = 'radio') {
  return `<label class="story-option"><input type="${type}" name="${name}" value="${id}"><span>${label}</span></label>`;
}

export function discoveryMarkup(entries) {
  const payload = JSON.stringify({ entries, interests, budgets }).replace(/</g, '\\u003c');
  return `
    <section class="page-hero page-hero--tall">
      <div class="page-hero-media" style="--position:center 58%"><img src="assets/img/destinos/bocagrande.webp" alt="Ondas e entardecer alaranjado na praia de Bocagrande, em Cartagena" width="1280" height="858" fetchpriority="high" decoding="async"></div>
      <div class="wrap page-hero-inner" data-hero-anim>
        <p class="kicker">Descubra sua próxima viagem</p>
        <h1>Qual será sua próxima história?</h1>
        <p class="lead">Conte o que você quer viver. A gente encontra um destino no catálogo da Sena Tur que combine com a sua ideia de viagem.</p>
        <p class="hero-credit-line">Cartagena, Colômbia</p>
      </div>
    </section>
    <section class="wrap story-workspace" id="experiencia" aria-label="Descoberta de destinos">
      <noscript><p>Ative o JavaScript para usar a experiência interativa ou <a href="pacotes.html">veja os pacotes da Sena Tur</a>.</p></noscript>
      <div class="story-progress" data-story-progress hidden>
        <p data-story-count>Etapa 1 de 5</p>
        <progress max="5" value="1" aria-label="Progresso na descoberta da viagem"></progress>
      </div>
      <form data-story-form novalidate hidden>
        <section data-story-step="1">
          <h2 tabindex="-1">O que você quer viver?</h2>
          <p class="story-help">Escolha um card para continuar.</p>
          <div class="style-grid" aria-label="Estilo da viagem" role="group">
            ${styles.map((style) => `
              <button class="style-card" type="button" data-style="${style.id}" aria-pressed="false" style="--position:${style.position}">
                <img src="assets/img/${style.image}" alt="" decoding="async">
                <span class="style-card-copy"><small>${style.place}</small><strong>${style.label}</strong></span>
              </button>`).join('')}
          </div>
        </section>
        <section data-story-step="2" hidden>
          <h2 tabindex="-1">O que espera encontrar?</h2>
          <p class="story-help">Escolha os interesses que quiser ou siga sem preferência.</p>
          <div class="story-options story-interests" role="group" aria-label="Experiências de interesse">${Object.entries(interests).map(([id, label]) => optionMarkup('interesses', id, label, 'checkbox')).join('')}</div>
        </section>
        <section data-story-step="3" hidden>
          <h2 tabindex="-1">Quanto quer investir?</h2>
          <p class="story-help">Escolha uma faixa por pessoa. Vamos usar os valores anunciados no catálogo que ainda estiverem vigentes.</p>
          <div class="story-options" role="group" aria-label="Faixa por pessoa">${budgets.map(([id, label]) => optionMarkup('orcamento', id, label)).join('')}</div>
        </section>
        <section data-story-step="4" hidden>
          <h2 tabindex="-1">Quando pretende viajar?</h2>
          <div class="story-options" role="group" aria-label="Período da viagem">${periods.map(([id, label]) => optionMarkup('periodo', id, label)).join('')}</div>
          <div class="story-date" data-date-option="data" hidden><label for="story-date">Data de saída desejada</label><input id="story-date" type="date" name="data"></div>
          <div class="story-date" data-date-option="ferias" hidden><label for="story-month">Mês das férias <small>(opcional)</small></label><input id="story-month" type="month" name="mes"></div>
        </section>
        <p class="story-error" data-story-error role="alert" hidden></p>
        <div class="story-navigation" data-story-nav hidden>
          <button class="button outlined" type="button" data-story-back>Voltar</button>
          <button class="button red" type="submit" data-story-next>Continuar</button>
        </div>
      </form>
      <section class="story-result" data-story-result hidden aria-label="Destino recomendado"></section>
      <p class="sr-only" role="status" data-story-status></p>
    </section>
    <script type="application/json" id="discovery-data">${payload}</script>`;
}
