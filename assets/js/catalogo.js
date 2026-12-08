const today = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'America/Recife', year: 'numeric', month: '2-digit', day: '2-digit',
}).formatToParts(new Date());
const dateParts = Object.fromEntries(today.map(({ type, value }) => [type, value]));
const localDate = [dateParts.year, dateParts.month, dateParts.day].join('-');

for (const offer of document.querySelectorAll('[data-valid-until]')) {
  offer.hidden = localDate > offer.dataset.validUntil;
  const alternatePrice = offer.parentElement.querySelector('[data-expired-price]');
  if (alternatePrice) alternatePrice.hidden = !offer.hidden;
}

const filters = document.querySelector('[data-filters]');
if (filters) {
  const trips = [...document.querySelectorAll('[data-trip]')];
  const empty = document.querySelector('[data-empty]');
  const results = document.querySelector('[data-result]');
  const normalize = (text) => text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();

  function updateCatalog() {
    const criteria = new FormData(filters);
    const search = normalize(criteria.get('busca').trim());
    const month = criteria.get('mes');
    const type = criteria.get('tipo');
    let count = 0;
    for (const trip of trips) {
      const matches = normalize(trip.dataset.search).includes(search) &&
        (!month || trip.dataset.month === month) &&
        (!type || trip.dataset.type === type);
      trip.hidden = !matches;
      count += Number(matches);
    }
    empty.hidden = count > 0;
    results.textContent = count === 1 ? '1 saída' : count + ' saídas';
  }

  const params = new URLSearchParams(location.search);
  for (const name of ['busca', 'mes', 'tipo']) {
    const field = filters.elements.namedItem(name);
    const value = params.get(name);
    if (field && value) field.value = value;
    if (field && field.tagName === 'SELECT' && field.value !== (value ?? '')) field.value = '';
  }
  filters.hidden = false;
  filters.addEventListener('input', updateCatalog);
  filters.addEventListener('submit', (event) => event.preventDefault());
  filters.addEventListener('reset', () => requestAnimationFrame(updateCatalog));
  updateCatalog();
}

for (const form of document.querySelectorAll('[data-reservation]')) {
  form.hidden = false;
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const details = new FormData(form);
    const groupSize = Number(details.get('viajantes'));
    const passengers = groupSize === 1 ? '1 viajante' : groupSize + ' viajantes';
    const boarding = details.get('embarque');
    const message = [
      'Oi, Sena Tur! Quero consultar vagas para ' + form.dataset.tripTitle + ' (' + form.dataset.tripDate + ').',
      'Somos ' + passengers + '.',
      boarding && 'Embarque em ' + boarding + '.',
    ].filter(Boolean).join(' ');
    const target = new URL(form.dataset.contact);
    target.searchParams.set('text', message);
    window.location.assign(target.href);
  });
}

const mobileBooking = document.querySelector('.mobile-booking');
if (mobileBooking && 'IntersectionObserver' in window) {
  const submitButton = document.querySelector('.reserve-form button');
  const observer = new IntersectionObserver(([entry]) => {
    mobileBooking.classList.toggle('booking-action-visible', entry.isIntersecting);
  }, { rootMargin: '0px 0px -92px 0px' });
  observer.observe(submitButton);
}
