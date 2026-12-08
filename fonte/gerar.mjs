import { writeFileSync } from 'node:fs';
import { trips, videos, questions, instagram, whatsapp, alternate, consultants, cc3 } from './dados/viagens.mjs';
import { destinations, discoveryData, discoveryMarkup, editorialMarkup, mapUrl } from './dados/descoberta.mjs';
import { existsSync } from 'node:fs';
import { heroSlides } from './dados/hero.mjs';
import { root, link, sizes, img, header, footer, price, tripCard, tripUrl, postUrl, waLink, pageHero, icons } from './componentes.mjs';

const monthName = new Intl.DateTimeFormat('pt-BR', { month: 'long', year: 'numeric', timeZone: 'UTC' });
const entries = discoveryData(trips);
const editorialEntries = [...entries].sort((a, b) => Number(b.id === 'colombia') - Number(a.id === 'colombia'));
const tripMessage = (trip) => 'Oi, Sena Tur! Quero consultar vagas para ' + trip.title + ' (' + trip.date + ').';
const esc = (text) => text.replace(/"/g, '&quot;');

const fonts = '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>' +
  '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500&display=swap">';
const boot = '<script>document.documentElement.classList.add("js");setTimeout(function(){document.documentElement.classList.add("motion-fail")},2600)</script>';
const organization = JSON.stringify({
  '@context': 'https://schema.org', '@type': 'TravelAgency', name: 'Sena Tur',
  description: 'Excursões em grupo, pacotes nacionais e internacionais e roteiros personalizados.',
  areaServed: 'BR', sameAs: [instagram], telephone: ['+55 81 99525-4232', '+55 81 99799-6007'],
}).replace(/</g, '\\u003c');

function save(file, title, description, content, { active = file, motion = [], extra = '', image = '' } = {}) {
  const scripts = [...motion, 'assets/js/catalogo.js', 'assets/js/interface.js'].map((src) => '<script defer src="' + src + '"></script>').join('');
  const page = '<!doctype html>\n<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">' +
    '<meta name="description" content="' + esc(description) + '"><meta property="og:title" content="' + esc(title) + '"><meta property="og:description" content="' + esc(description) + '"><meta property="og:type" content="website"><meta property="og:locale" content="pt_BR"><meta name="theme-color" content="#102B40">' +
    '<title>' + title + '</title><link rel="icon" href="assets/img/marca/marca.jpg">' + boot + fonts + '<link rel="stylesheet" href="assets/css/style.css"><link rel="stylesheet" href="assets/css/experiencia.css">' + extra + scripts + '</head>' +
    '<body><a href="#conteudo" class="skip">Ir ao conteúdo</a>' + header(active) + '<main id="conteudo">' + content + '</main>' + footer() + '</body></html>\n';
  writeFileSync(new URL(file, root), page.replace(/[ \t]+$/gm, ''));
}

const homeMotion = ['assets/js/vendor/gsap.min.js', 'assets/js/vendor/ScrollTrigger.min.js', 'assets/js/movimento.js'];
const reelUrl = (video) => instagram + 'reel/' + video.id + '/';

function reelCard(video, variant) {
  return '<article class="reel reel--' + variant + '"><a class="reel-cover" href="' + reelUrl(video) + '" aria-label="Assistir no Instagram: ' + esc(video.title) + '" style="--position:' + video.position + '">' +
    img(video.cover, video.alt) + '<span class="play" aria-hidden="true"></span></a><div class="reel-body"><p class="reel-kind">' + video.kind + '</p><h3>' + video.title + '</h3>' +
    link(reelUrl(video), 'Assistir no Instagram', 'text-link') + '</div></article>';
}

function faqs(id = 'duvidas') {
  return '<section class="wrap faq" id="' + id + '"><h2>Dúvidas frequentes</h2><div>' + questions.map(([q, a]) => '<details><summary>' + q + '</summary><p>' + a + '</p></details>').join('') + '</div></section>';
}

/* ---------- Página inicial ---------- */
const months = [...new Set(trips.map((trip) => trip.month))];
const types = [...new Set(trips.map((trip) => trip.type))];

/* ---------- Slides do hero ---------- */
const slides = heroSlides.filter((slide) => existsSync(new URL('assets/img/' + slide.file, root))).map((slide) => {
  const trip = trips.find((item) => item.id === slide.trip);
  return { ...slide, trip, title: trip.title, alt: slide.alt ?? trip.alt, detail: /^sa[ií]da/i.test(trip.date) ? trip.date : 'Saída em ' + trip.date };
});
const heroMedia = '<div class="hero-media" data-hero-media data-hero-slides>' + slides.map((slide, index) => {
  const [w, h] = sizes[slide.file] ?? [];
  return '<figure class="hero-slide' + (index === 0 ? ' is-active' : '') + '" data-slide data-place="' + esc(slide.title) + '" data-detail="' + esc(slide.detail) + '" data-href="' + tripUrl(slide.trip) + '" style="--position:' + slide.position + '"><img src="assets/img/' + slide.file + '"' + (w ? ' width="' + w + '" height="' + h + '"' : '') + ' alt="' + esc(slide.alt) + '"' + (index === 0 ? ' fetchpriority="high"' : ' loading="lazy"') + ' decoding="async"></figure>';
}).join('') + '</div>';
const heroCaption = '<a class="hero-caption" href="' + tripUrl(slides[0].trip) + '" data-hero-anim data-hero-caption><small>Viagem</small><strong data-caption-place>' + slides[0].title + '</strong><span data-caption-detail>' + slides[0].detail + '</span></a>';
const heroControls = slides.length > 1 ? '<div class="hero-controls" data-hero-anim role="group" aria-label="Fotos dos destinos"><div class="hero-dots">' + slides.map((slide, index) => '<button type="button" class="hero-dot' + (index === 0 ? ' is-active' : '') + '" data-dot aria-label="Mostrar ' + esc(slide.title) + '"' + (index === 0 ? ' aria-current="true"' : '') + '><span></span></button>').join('') + '</div><button type="button" class="hero-pause" data-hero-pause aria-label="Pausar a sequência de fotos"><span aria-hidden="true"></span></button></div>' : '';

const searchForm = `
  <section class="search-band" aria-label="Buscar viagens">
    <form class="search-form" action="pacotes.html" method="get" role="search">
      <label>Destino<input type="search" name="busca" list="lista-destinos" placeholder="Ex.: Bariloche" autocomplete="off"></label>
      <datalist id="lista-destinos">${trips.map((trip) => '<option value="' + trip.title + '">').join('')}</datalist>
      <label>Período<select name="mes"><option value="">Qualquer mês</option>${months.map((m) => '<option value="' + m + '">' + monthName.format(new Date(m + '-01T12:00:00Z')) + '</option>').join('')}</select></label>
      <label>Tipo de experiência<select name="tipo"><option value="">Todas as viagens</option>${types.map((t) => '<option>' + t + '</option>').join('')}</select></label>
      <button type="submit" class="btn btn-terra">Buscar viagens</button>
    </form>
  </section>`;

const galleryPhotos = [
  ['mural/grupo-praca.webp', 610, 289, 'Grupo da Sena Tur reunido na praça, entre casarões coloridos', 'wide'],
  ['mural/cristo-redentor.webp', 650, 880, 'Viajante com a bandeira de Pernambuco aos pés do Cristo Redentor', 'tall'],
  ['mural/grupo-natal.webp', 652, 471, 'Grupo da Sena Tur em frente à decoração de Natal', 'std'],
  ['mural/grupo-forte.webp', 614, 399, 'Grupo com a bandeira da Sena Tur em frente a um forte', 'std'],
  ['mural/bandeiras-forte.webp', 637, 333, 'Viajantes com as bandeiras da Sena Tur e de Pernambuco em frente ao forte', 'wide'],
  ['mural/bandeira-praca.webp', 634, 518, 'Viajantes com a bandeira de Pernambuco em frente aos casarões', 'std'],
];

const lightbox = `
  <dialog class="lightbox" data-lightbox aria-label="Galeria de fotos das viagens">
    <div class="lb-stage"><img alt="" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" data-lb-image></div>
    <p class="lb-caption" data-lb-caption></p>
    <p class="lb-count" data-lb-count aria-live="polite"></p>
    <button type="button" class="lb-btn lb-close" data-lb-close aria-label="Fechar galeria"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/></svg></button>
    <button type="button" class="lb-btn lb-prev" data-lb-prev aria-label="Foto anterior"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M15 5l-7 7 7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg></button>
    <button type="button" class="lb-btn lb-next" data-lb-next aria-label="Próxima foto"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M9 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg></button>
  </dialog>`;

const routePath = 'M120 0 C 120 220, 880 260, 860 560 S 140 820, 180 1180 S 860 1500, 820 1860 S 300 2160, 500 2400';
const routeSvg = '<svg class="route" viewBox="0 0 1000 2400" preserveAspectRatio="none" aria-hidden="true" focusable="false"><defs><mask id="route-mask" maskUnits="userSpaceOnUse" x="-200" y="-50" width="1400" height="2500"><path data-route-mask d="' + routePath + '" fill="none" stroke="#fff" stroke-width="60"/></mask></defs><path d="' + routePath + '" mask="url(#route-mask)" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="3 11" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg>';

save('index.html', 'Sena Tur | Viagens saindo de Pernambuco', 'Excursões, viagens nacionais e internacionais com a Sena Tur. Encontre sua próxima viagem.', `
  <section class="hero" data-hero>
    ${heroMedia}
    <div class="hero-inner">
      <p class="hero-kicker" data-hero-anim>Viagens nacionais e internacionais</p>
      <h1 class="hero-title"><span class="line" data-hero-line><span>O mundo é</span></span> <span class="line" data-hero-line><span>seu próximo</span></span> <span class="line" data-hero-line><span>destino.</span></span></h1>
      <p class="hero-lead" data-hero-anim>Descubra lugares incríveis, viva novas experiências e crie histórias que merecem ser lembradas.</p>
      <div class="hero-actions" data-hero-anim>${link('pacotes.html', 'Encontre sua próxima viagem', 'btn btn-terra btn-lg')}${link('descubra.html', 'Descobrir meu destino', 'btn btn-ghost btn-lg')}</div>
    </div>
    ${heroCaption}
    ${heroControls}
  </section>
  ${searchForm}
  <div class="journey">
    ${routeSvg}
    <section class="section wrap" id="pacotes" aria-labelledby="trips-title">
      <div class="section-head" data-reveal><div><p class="kicker">Agenda de viagens</p><h2 id="trips-title">Próximas viagens</h2></div><div><p>Datas, o que está incluso e valores de cada saída. Escolha uma viagem e peça sua reserva pelo WhatsApp.</p>${link('pacotes.html', 'Ver todas as viagens', 'text-link')}</div></div>
      <div class="trip-mosaic">${trips.slice(0, 3).map((trip, i) => tripCard(trip, i === 0 ? 'feature' : 'row')).join('')}</div>
    </section>
    ${editorialMarkup(editorialEntries)}
  </div>
  <section class="experience" aria-labelledby="exp-title">
    <div class="wrap exp-grid">
      <div class="exp-photos" aria-hidden="false">
        <figure class="exp-photo exp-photo--main" data-speed="0.92"><img src="assets/img/equipe/equipe.webp" width="1080" height="1350" alt="Dois integrantes da equipe da Sena Tur, de braços cruzados, com avião e praia ao fundo" loading="lazy" decoding="async"></figure>
        <figure class="exp-photo exp-photo--side" data-speed="1.18"><img src="assets/img/mural/grupo-forte.webp" width="614" height="399" alt="Grupo com a bandeira da Sena Tur em frente a um forte" loading="lazy" decoding="async"></figure>
      </div>
      <div class="exp-copy" data-reveal>
        <p class="kicker">Experiência Sena Tur</p>
        <h2 id="exp-title">Não são apenas destinos. São histórias que vivemos juntos.</h2>
        <p>Há 14 anos a Sena Tur leva grupos para conhecer o Brasil e o mundo, em excursões, pacotes nacionais e internacionais e roteiros personalizados.</p>
        <ul class="exp-points">
          <li><strong>A equipe viaja com o grupo</strong><span>Dependendo da saída, o grupo conta com coordenador, guia local, guia acompanhante ou filmmaker. A ficha de cada viagem mostra o que está incluso.</span></li>
          <li><strong>Atendimento direto, antes e durante</strong><span>Você fala com a equipe pelo WhatsApp. Ela confirma vaga, valores, pagamento e o ponto de embarque.</span></li>
          <li><strong>Roteiros do seu jeito</strong><span>Quer outro destino ou outras datas? As consultoras montam a viagem com você.</span></li>
        </ul>
        ${link('quem-somos.html', 'Conheça a Sena Tur', 'btn btn-line')}
      </div>
    </div>
  </section>
  <section class="reels" id="videos" aria-labelledby="reels-title">
    <div class="wrap">
      <div class="section-head section-head--dark" data-reveal><div><p class="kicker">Depoimentos e vídeos</p><h2 id="reels-title">Quem viajou conta como foi</h2></div><div><p>Os relatos dos passageiros e os registros das excursões são publicados no Instagram da Sena Tur.</p>${link('videos.html', 'Ver todos os vídeos', 'text-link')}</div></div>
      <div class="reel-row">${reelCard(videos[1], 'portrait')}${reelCard(videos[0], 'wide')}</div>
    </div>
  </section>
  <section class="gallery section wrap" id="galeria" aria-labelledby="gallery-title">
    <div class="section-head" data-reveal><div><p class="kicker">Registros reais das excursões</p><h2 id="gallery-title">Momentos que a turma levou para casa</h2></div><p>Toque em uma foto para ampliar. Use as setas do teclado ou deslize para ver as outras.</p></div>
    <div class="gallery-grid" data-gallery>
      ${galleryPhotos.map(([file, w, h, alt, shape], i) => '<button type="button" class="gallery-item gallery-item--' + shape + '" data-gallery-item data-index="' + i + '" aria-label="Ampliar foto: ' + esc(alt) + '"><img src="assets/img/' + file + '" width="' + w + '" height="' + h + '" alt="' + esc(alt) + '" loading="lazy" decoding="async"></button>').join('')}
    </div>
  </section>
  <section class="final-cta" aria-labelledby="cta-title">
    <div class="final-media" data-cta-media><img src="assets/img/destinos/catimbau.jpg" width="960" height="717" alt="Vale do Catimbau ao entardecer, com paredões de arenito e vegetação de caatinga" loading="lazy" decoding="async"></div>
    <div class="wrap final-inner" data-reveal>
      <h2 id="cta-title">Sua próxima história pode começar agora.</h2>
      <p>Escolha a próxima saída ou fale com a equipe para montar a sua viagem.</p>
      <div class="hero-actions">${link('pacotes.html', 'Encontrar uma viagem', 'btn btn-terra btn-lg')}${link(waLink(), 'Falar no WhatsApp', 'btn btn-ghost btn-lg')}</div>
    </div>
  </section>
  ${lightbox}
  <script type="application/ld+json">${organization}</script>`, { motion: homeMotion });

/* ---------- Descoberta ---------- */
save('descubra.html', 'Qual será sua próxima história? | Sena Tur', 'Descubra uma viagem da Sena Tur de acordo com seu estilo, interesses, investimento e período.', discoveryMarkup(entries), { motion: ['assets/js/vendor/gsap.min.js', 'assets/js/descoberta.js'] });

/* ---------- Catálogo ---------- */
save('pacotes.html', 'Pacotes e próximas saídas | Sena Tur', 'Encontre excursões e pacotes nacionais e internacionais da Sena Tur por destino, mês ou tipo de viagem.',
  pageHero({ kicker: 'Agenda de viagens', title: 'Próximas viagens', lead: 'Escolha o destino e veja as datas, o que está incluso e como pedir a sua reserva.', image: 'marca/banner-pacotes-com-mascote.webp', alt: 'Mascote da Sena Tur com uma boia e o polegar levantado, em uma praia com avião ao fundo', position: 'right center' }) + `
  <section class="wrap section catalog-section" aria-label="Catálogo de viagens">
    <form class="filters" data-filters hidden><label>Buscar destino<input type="search" name="busca" placeholder="Ex.: Bariloche" autocomplete="off"></label><label>Mês da saída<select name="mes"><option value="">Todos os meses</option>${months.map((m) => '<option value="' + m + '">' + monthName.format(new Date(m + '-01T12:00:00Z')) + '</option>').join('')}</select></label><label>Tipo de viagem<select name="tipo"><option value="">Todos os tipos</option>${types.map((t) => '<option>' + t + '</option>').join('')}</select></label><button type="reset" class="btn btn-line">Limpar filtros</button></form>
    <p class="result" data-result role="status" aria-live="polite"></p>
    <div class="trips" data-trips>${trips.map((trip) => tripCard(trip)).join('')}</div>
    <div class="empty" data-empty hidden><h2>Nenhuma saída encontrada</h2><p>Experimente outro destino, mês ou tipo de viagem, ou fale com a equipe para montar uma viagem nas suas datas.</p>${link(waLink('Oi, Sena Tur! Não encontrei a viagem que procuro no site. Podem me ajudar?'), 'Falar com a equipe', 'btn btn-terra')}</div>
  </section>`);

/* ---------- Vídeos ---------- */
save('videos.html', 'Vídeos das viagens | Sena Tur', 'Veja registros e depoimentos do Vale do Catimbau publicados pela Sena Tur no Instagram.',
  pageHero({ kicker: 'Viagens em grupo', title: 'De volta ao Catimbau', lead: 'Um passeio pelo sertão pernambucano, contado pela turma que esteve lá.', image: 'destinos/catimbau.jpg', alt: 'Paredões de arenito e vegetação do Vale do Catimbau', position: 'center 55%' }) +
  '<section class="wrap section" aria-label="Vídeos da viagem"><div class="reel-row reel-row--page">' + reelCard(videos[0], 'wide') + reelCard(videos[1], 'portrait') + '</div><p class="video-more">' + link(instagram + 'reels/', 'Mais vídeos no Instagram', 'btn btn-line') + '</p></section>');

/* ---------- Quem somos ---------- */
save('quem-somos.html', 'Quem somos | Sena Tur', 'Conheça a Sena Tur, agência de viagens, e fale com suas consultoras.',
  pageHero({ kicker: 'Quem somos', title: 'A gente viaja junto.', lead: 'A Sena Tur organiza excursões em grupo, pacotes nacionais e internacionais e roteiros personalizados.', image: 'equipe/equipe-praia.webp', alt: 'Dois integrantes da equipe da Sena Tur em uma praia, com avião e céu azul ao fundo', position: 'right center' }) + `
  <section class="wrap about-story">
    <div data-reveal><p class="kicker">Nossa história</p><h2>Do primeiro roteiro ao embarque</h2></div>
    <div data-reveal><p>Há 14 anos a Sena Tur leva grupos para conhecer o Brasil e o mundo. Quer aproveitar uma saída com o grupo ou montar uma viagem nas suas datas? Nossas consultoras ajudam a escolher o roteiro e a conferir os detalhes antes de reservar.</p>${link(consultants, 'Conheça nossas consultoras', 'btn btn-terra')}</div>
  </section>
  <section class="about-gallery wrap" aria-label="Fotos de viagens da Sena Tur">
    ${galleryPhotos.slice(0, 4).map(([file, w, h, alt]) => '<figure><img src="assets/img/' + file + '" width="' + w + '" height="' + h + '" alt="' + esc(alt) + '" loading="lazy" decoding="async"></figure>').join('')}
  </section>
  ${faqs()}`);

/* ---------- Viagem ---------- */
function detail(trip) {
  const boarding = trip.boarding?.length
    ? '<label>Ponto de embarque<select name="embarque"><option value="">Vou combinar com a equipe</option>' + trip.boarding.map((city) => '<option>' + city + '</option>').join('') + '</select></label>'
    : '';
  const payment = trip.payment
    ? '<dl class="payment">' + trip.payment.map(([method, amount, total]) => '<div><dt>' + method + '</dt><dd>' + amount + (total ? '<small>' + total + '</small>' : '') + '</dd></div>').join('') + '</dl>'
    : trip.promotionText ? '<p data-valid-until="' + trip.until + '" hidden>Oferta ' + trip.promotionText + '.</p>' : '';
  const facts = [['Saída', trip.date], trip.duration && ['Duração', trip.duration], ['Transporte', trip.transport], ['Categoria', trip.type], trip.boarding && ['Embarque', trip.boarding.join(', ')]].filter(Boolean);
  const dest = destinations[trip.id];
  const galleryAll = [[trip.photo, trip.alt], [dest.photo, dest.alt], ...(dest.secondary ? [[dest.secondary, 'Rua colorida do centro histórico de Cartagena']] : []), ...(trip.gallery ?? [])];
  const gallery = galleryAll.filter(([file], index, all) => file && all.findIndex(([other]) => other === file) === index);
  const optional = (title, list, cls = '') => list?.length ? '<section><h2>' + title + '</h2><ul class="check-list ' + cls + '">' + list.map((item) => '<li>' + item + '</li>').join('') + '</ul></section>' : '';
  const itinerary = trip.itinerary?.length ? '<section><h2>Programação</h2><ol class="program">' + trip.itinerary.map(([day, text]) => '<li><strong>' + day + '</strong><span>' + text + '</span></li>').join('') + '</ol></section>' : '';
  return `
    <section class="trip-hero">
      <div class="trip-hero-inner">
        <div class="trip-hero-copy" data-hero-anim>
          ${link('pacotes.html', 'Todas as viagens', 'back-link')}
          <p class="kicker">${trip.place}</p><h1>${trip.title}</h1>
          <p class="lead">${[trip.date, trip.duration].filter(Boolean).join(', ')}</p>
          <div class="hero-actions">${link('#reserva', 'Pedir reserva', 'btn btn-terra')}${link(waLink(tripMessage(trip)), 'Tirar dúvidas no WhatsApp', 'btn btn-ghost')}</div>
        </div>
        <figure class="trip-hero-photo" style="view-transition-name:foto-${trip.id}">${img(trip.photo, trip.alt, { priority: true })}<figcaption><a href="creditos.html#${trip.id}">Crédito da foto</a></figcaption></figure>
      </div>
    </section>
    <section class="trip-facts wrap" aria-label="Resumo da viagem"><dl>${facts.map(([k, v]) => '<div><dt>' + k + '</dt><dd>' + v + '</dd></div>').join('')}</dl></section>
    <div class="wrap detail-grid"><div class="itinerary">
      <section><h2>Sobre a viagem</h2><p>${trip.plan}</p></section>
      ${itinerary}
      ${optional('O que está incluso', trip.included, 'included')}
      ${optional('O que não está incluso', trip.excluded)}
      <section><h2>Embarque</h2><p>${trip.boarding ? 'Cidades de embarque divulgadas: ' + trip.boarding.join(', ') + '. Confirme o ponto exato e o horário com a equipe.' : 'Confirme o local e o horário de embarque com a equipe.'}</p>${trip.post ? link(postUrl(trip), 'Ver publicação da Sena Tur', 'text-link') : ''}</section>
      ${gallery.length > 1 ? '<section><h2>Imagens do destino</h2><div class="trip-gallery">' + gallery.map(([f, a]) => '<figure>' + img(f, a) + '</figure>').join('') + '</div></section>' : ''}
      <section class="detail-map"><h2>Onde fica</h2><p>${trip.place}</p>${link(mapUrl(destinations[trip.id].map), 'Ver destino no mapa', 'btn btn-line')}</section>
      <section class="trip-faq"><h2>Dúvidas frequentes</h2>${questions.map(([q, a]) => '<details><summary>' + q + '</summary><p>' + a + '</p></details>').join('')}</section>
    </div><aside class="booking" id="reserva" aria-labelledby="reserva-title" tabindex="-1">
      <h2 id="reserva-title">Pedir reserva</h2>${price(trip, { featured: true })}${payment}
      <p class="booking-note">A equipe confirma a vaga e o pagamento pelo WhatsApp.</p>
      <form class="reserve-form" data-reservation data-trip-title="${trip.title}" data-trip-date="${trip.date}" data-contact="${whatsapp}" hidden>
        <label>Viajantes<input name="viajantes" type="number" inputmode="numeric" min="1" max="99" step="1" value="1" required></label>${boarding}
        <button type="submit" class="btn btn-terra">Pedir reserva pelo WhatsApp</button>
      </form>
      <noscript>${link(waLink(tripMessage(trip)), 'Pedir reserva pelo WhatsApp', 'btn btn-terra')}</noscript>
    </aside></div>
    <aside class="mobile-booking" aria-label="Atalho para reserva">
      <div class="mobile-booking-inner">${price(trip)}${link('#reserva', 'Pedir reserva', 'btn btn-terra')}</div>
    </aside>`;
}

for (const trip of trips) {
  save(tripUrl(trip), trip.title + ' | Sena Tur', 'Confira roteiro, inclusões e reserva para ' + trip.title + ' com a Sena Tur.', detail(trip), { active: 'pacotes.html' });
}

/* ---------- Créditos ---------- */
save('creditos.html', 'Créditos das imagens | Sena Tur', 'Fontes e créditos das fotos usadas pela Sena Tur.',
  pageHero({ kicker: 'Sena Tur', title: 'Créditos das imagens', lead: 'As fotos mostram os destinos. Os vídeos são publicações da Sena Tur.', tone: 'page-hero--plain' }) +
  '<section class="wrap section credits">' + trips.map((trip) => '<p id="' + trip.id + '"><strong>' + trip.title + '</strong>' + link(trip.credit[1], trip.credit[0], 'text-link') + (trip.credit[2] ? ' · ' + link(trip.credit[2], trip.credit[3] ?? (trip.credit[2] === cc3 ? 'CC BY-SA 3.0' : 'CC BY 3.0'), 'text-link') : '') + '</p>').join('') +
  '<p><strong>Praia de Bocagrande, Cartagena</strong>' + link('https://commons.wikimedia.org/wiki/File:Playa_de_Bocagrande,_Cartagena,_Colombia.jpg', 'Pedro Szekely, via Wikimedia Commons', 'text-link') + ' · ' + link('https://creativecommons.org/licenses/by/2.0/', 'CC BY 2.0', 'text-link') + '</p><p><strong>Vale do Catimbau</strong>' + link('https://commons.wikimedia.org/wiki/File:Parque_Nacional_do_Catimbau_-_Mirante_1.JPG', 'Qu1ntino, via Wikimedia Commons', 'text-link') + ' · ' + link(cc3, 'CC BY-SA 3.0', 'text-link') + '</p><p><strong>Fotos do topo da página inicial</strong>Pousada na floresta: Samuel Melim. Cerro Catedral, Bariloche e Catedral de Brasília: imagens fornecidas para o site. Parque das 8 Cachoeiras: viagensecaminhos.com. Centro de Monte Verde: Shutterstock.</p><p><strong>Mural de 14 anos</strong>Fotos de viagens fornecidas para o site.</p><p><strong>Capa do vídeo de depoimentos</strong>Imagem de grupo no Vale do Catimbau, fornecida para o site.</p><p><strong>Equipe da Sena Tur</strong>Montagem panorâmica baseada na ' + link(postUrl({ post: 'DS5JKtCEQPZ' }), 'arte publicada pela agência', 'text-link') + '.</p><p><strong>Mascote e marca Sena Tur</strong>' + link(instagram, 'Imagens do perfil oficial', 'text-link') + '</p></section>');
