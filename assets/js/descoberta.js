(() => {
  function nextMonths(date) {
    const end = new Date(date + 'T12:00:00Z');
    const day = end.getUTCDate();
    end.setUTCDate(1);
    end.setUTCMonth(end.getUTCMonth() + 3);
    const last = new Date(Date.UTC(end.getUTCFullYear(), end.getUTCMonth() + 1, 0)).getUTCDate();
    end.setUTCDate(Math.min(day, last));
    return end.toISOString().slice(0, 10);
  }

  function timingFit(entry, criteria, date) {
    if (entry.departure ? entry.departure < date : entry.month < date.slice(0, 7)) return 'past';
    if (criteria.period === 'data') {
      if (entry.departure) return entry.departure === criteria.day ? 'fits' : 'outside';
      return criteria.day.startsWith(entry.month) ? 'unknown' : 'outside';
    }
    if (criteria.period === 'ferias' && criteria.month) {
      return entry.month === criteria.month ? 'fits' : 'outside';
    }
    if (criteria.period === 'meses') {
      const limit = nextMonths(date);
      if (entry.departure) return entry.departure <= limit ? 'fits' : 'outside';
      if (entry.month > limit.slice(0, 7)) return 'outside';
      if (entry.month === limit.slice(0, 7)) return 'unknown';
    }
    return 'fits';
  }

  function rankDestinations(data, criteria, date) {
    const budget = data.budgets.find(([key]) => key === criteria.budget);
    const [, , low, high] = budget;
    return data.entries.map((entry) => {
      const timing = timingFit(entry, criteria, date);
      const offeredPrice = timing !== 'past' && entry.price !== null && (!entry.until || entry.until >= date)
        ? entry.price : null;
      const cost = criteria.budget === 'aberta' ? 'fits' : offeredPrice === null ? 'unknown'
        : offeredPrice >= low && (high === null || offeredPrice <= high) ? 'fits' : 'outside';
      const style = entry.styles.includes(criteria.style);
      const matches = entry.interests.filter((interest) => criteria.interests.includes(interest));
      const candidate = style && cost !== 'outside' && timing !== 'outside' && timing !== 'past';
      const group = candidate && cost === 'fits' && timing === 'fits' ? 0
        : candidate ? 1 : style && timing !== 'past' ? 2 : style ? 3 : 4;
      const score = matches.length * 4 + Number(timing === 'fits') * 2 + Number(cost === 'fits');
      return { entry, timing, cost, offeredPrice, style, matches, score, group };
    }).sort((a, b) => a.group - b.group || b.score - a.score ||
      (a.entry.departure || a.entry.month).localeCompare(b.entry.departure || b.entry.month));
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { rankDestinations };
    return;
  }

  const form = document.querySelector('[data-story-form]');
  if (!form) return;
  const data = JSON.parse(document.getElementById('discovery-data').textContent);
  const progress = document.querySelector('[data-story-progress]');
  const steps = [...form.querySelectorAll('[data-story-step]')];
  const date = new Intl.DateTimeFormat('sv-SE', { timeZone: 'America/Recife' }).format(new Date());
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const result = document.querySelector('[data-story-result]');
  const status = document.querySelector('[data-story-status]');
  const error = form.querySelector('[data-story-error]');
  const navigation = form.querySelector('[data-story-nav]');
  const advance = form.querySelector('[data-story-next]');
  const styleCards = [...form.querySelectorAll('[data-style]')];
  const dateInput = form.elements.namedItem('data');
  const monthInput = form.elements.namedItem('mes');
  let current = 1;
  let style = '';
  let styleTimer;
  let request = 0;
  dateInput.min = date;
  monthInput.min = date.slice(0, 7);
  form.hidden = false;
  progress.hidden = false;

  function showError(message = '') {
    error.textContent = message;
    error.hidden = !message;
  }

  function enterStep(index, move = true) {
    ++request;
    clearTimeout(styleTimer);
    current = index;
    form.hidden = false;
    result.hidden = true;
    navigation.hidden = index === 1;
    advance.disabled = false;
    advance.textContent = index === 4 ? 'Revelar meu destino' : 'Continuar';
    showError();
    const step = steps[index - 1];
    for (const page of steps) page.hidden = page !== step;
    progress.querySelector('progress').value = index;
    progress.querySelector('[data-story-count]').textContent = 'Etapa ' + index + ' de 5';
    const heading = step.querySelector('h2');
    if (move) heading.focus();
    if (move && !reduced.matches && window.gsap) {
      window.gsap.fromTo(step, { opacity: .45, y: 12 }, { opacity: 1, y: 0, duration: .35, ease: 'power2.out', clearProps: 'transform,opacity', overwrite: true });
    }
  }

  function periodFields() {
    const selected = new FormData(form).get('periodo');
    for (const group of form.querySelectorAll('[data-date-option]')) group.hidden = group.dataset.dateOption !== selected;
    dateInput.required = selected === 'data';
  }

  for (const card of styleCards) {
    card.addEventListener('click', () => {
      clearTimeout(styleTimer);
      style = card.dataset.style;
      for (const item of styleCards) item.setAttribute('aria-pressed', String(item === card));
      card.parentElement.classList.add('has-selection');
      styleTimer = setTimeout(() => enterStep(2), reduced.matches ? 0 : 400);
    });
  }

  navigation.querySelector('[data-story-back]').addEventListener('click', () => enterStep(current - 1));
  form.addEventListener('change', (event) => {
    if (event.target.name === 'periodo') periodFields();
    showError();
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (current === 1) return;
    const values = new FormData(form);
    if (current === 3 && !values.get('orcamento')) {
      showError('Escolha uma faixa de investimento para continuar.');
      return;
    }
    if (current < 4) {
      enterStep(current + 1);
      return;
    }
    const period = values.get('periodo');
    if (!period) {
      showError('Escolha um período para continuar.');
      return;
    }
    if (period === 'data' && !dateInput.reportValidity()) return;
    if (period === 'ferias' && monthInput.value &&
        (!/^\d{4}-(0[1-9]|1[0-2])$/.test(monthInput.value) || monthInput.value < monthInput.min)) {
      showError('Informe um mês futuro no formato ano-mês ou deixe o campo vazio.');
      return;
    }
    const criteria = { style, interests: values.getAll('interesses'), budget: values.get('orcamento'), period, day: dateInput.value, month: monthInput.value };
    const ranked = rankDestinations(data, criteria, date);
    showRecommendation(ranked, criteria);
  });

  function money(amount) {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(amount);
  }

  async function showRecommendation(ranked, criteria) {
    const attempt = ++request;
    const [lead, ...otherTrips] = ranked;
    const entry = lead.entry;
    advance.disabled = true;
    advance.textContent = 'Buscando seu destino…';
    const preload = new Image();
    preload.src = 'assets/img/' + entry.photo;
    await Promise.race([preload.decode().catch(() => {}), new Promise((done) => setTimeout(done, 750))]);
    if (attempt !== request) return;

    const budgetNote = lead.cost === 'outside' ? 'O valor anunciado está fora da faixa escolhida.'
      : lead.cost === 'unknown' ? 'O valor vigente precisa ser confirmado com a agência.' : '';
    const timingNote = lead.timing === 'outside' ? 'A saída anunciada fica fora do período escolhido.'
      : lead.timing === 'unknown' ? 'A data exata da saída precisa ser confirmada.'
      : lead.timing === 'past' ? 'A saída anunciada já passou. Consulte outras datas com a Sena Tur.' : '';
    const notes = [budgetNote, timingNote].filter(Boolean).join(' ');
    const unknownInterests = criteria.interests.filter((key) => !lead.matches.includes(key));
    const strictMatch = lead.group === 0;
    const alternate = otherTrips.slice(0, 3).map(({ entry: option }) => `
      <a class="story-alternative" href="${option.id}.html">
        <img src="assets/img/${option.photo}" alt="" loading="lazy" style="--position:${option.position}">
        <span><small>${option.country}</small><strong>${option.name}</strong></span>
      </a>`).join('');
    result.innerHTML = `
      <div class="story-result-cover" style="--position:${entry.position}">
        <img class="story-result-photo" src="assets/img/${entry.photo}" alt="${entry.alt}">
        <div class="story-result-title">
          <p>${strictMatch ? 'Encontramos um lugar que combina com sua próxima história.' : 'Um destino para inspirar sua próxima história.'}</p>
          <h2 tabindex="-1">${entry.name}</h2>
          <p>${entry.region} · ${entry.country}</p>
        </div>
      </div>
      <div class="story-result-details">
        <div>
          <h3>Por que vale conhecer</h3>
          <p>${entry.why}</p>
          ${lead.matches.length ? '<p class="story-match">Em comum com sua escolha: ' + lead.matches.map((key) => data.interests[key]).join(', ') + '.</p>' : ''}
          ${unknownInterests.length ? '<p class="story-note">Consulte a agência para confirmar estes interesses no roteiro: ' + unknownInterests.map((key) => data.interests[key]).join(', ') + '.</p>' : ''}
          ${notes ? '<p class="story-note">' + notes + '</p>' : ''}
          <ul class="story-experiences" aria-label="Experiências no destino">${entry.experiences.map((item) => '<li>' + item + '</li>').join('')}</ul>
          ${entry.secondary ? '<img class="story-result-secondary" src="assets/' + entry.secondary + '" alt="Rua do centro histórico de Cartagena" loading="lazy">' : ''}
        </div>
        <dl class="story-facts">
          <div><dt>Saída anunciada</dt><dd>${entry.date}</dd></div>
          <div><dt>Preço por pessoa</dt><dd>${lead.offeredPrice !== null ? money(lead.offeredPrice) + ' <small>(valor anunciado)</small>' : 'Consulte a Sena Tur'}</dd></div>
          ${entry.season ? '<div><dt>Melhor época</dt><dd>' + entry.season[0] + ' <a href="' + entry.season[1] + '">Fonte</a></dd></div>' : ''}
          <div><dt>Localização</dt><dd><a href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(entry.map)}">Ver no mapa</a></dd></div>
        </dl>
      </div>
      <div class="story-result-actions">
        <a class="button red" href="${entry.id}.html">Conhecer o destino</a>
        <button class="button outlined" type="button" data-other aria-expanded="false" aria-controls="story-alternatives">Explorar outras sugestões</button>
        <button class="button plain-button" type="button" data-change>Alterar minhas escolhas</button>
      </div>
      <section class="story-alternatives" id="story-alternatives" hidden><h3>Outros destinos do catálogo</h3><div>${alternate}</div></section>`;
    result.querySelector('[data-other]').addEventListener('click', (event) => {
      const suggestions = result.querySelector('.story-alternatives');
      suggestions.hidden = !suggestions.hidden;
      event.currentTarget.setAttribute('aria-expanded', String(!suggestions.hidden));
      event.currentTarget.textContent = suggestions.hidden ? 'Explorar outras sugestões' : 'Ocultar sugestões';
    });
    result.querySelector('[data-change]').addEventListener('click', () => enterStep(1));
    form.hidden = true;
    current = 5;
    progress.querySelector('progress').value = 5;
    progress.querySelector('[data-story-count]').textContent = 'Etapa 5 de 5';
    result.hidden = false;
    status.textContent = 'Destino recomendado: ' + entry.name + '.';
    result.querySelector('h2').focus({ preventScroll: true });
    result.scrollIntoView({ block: 'start' });
    if (!reduced.matches && window.gsap) {
      window.gsap.timeline({ defaults: { ease: 'power2.out', clearProps: 'opacity,transform' } })
        .from(result.querySelector('.story-result-photo'), { opacity: .18, scale: 1.065, duration: .8 })
        .from(result.querySelectorAll('.story-result-title > *'), { opacity: 0, y: 18, stagger: .1, duration: .4 }, .23)
        .from(result.querySelector('.story-result-details'), { opacity: .2, y: 10, duration: .4 }, .41);
    }
  }
})();
