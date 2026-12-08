import { existsSync } from 'node:fs';
import { instagram, whatsapp, alternate, consultants } from './dados/viagens.mjs';

export const root = new URL('../', import.meta.url);
export const money = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 2 });

// Dimensões reais dos arquivos em assets/ (evita deslocamento de layout no carregamento).
export const sizes = {
  'destinos/amazonia.jpg': [700, 450], 'destinos/bariloche.jpg': [960, 720], 'destinos/bocagrande.webp': [1280, 858], 'destinos/brasilia.jpg': [1280, 960],
  'destinos/cachoeira.jpg': [700, 450], 'destinos/colombia.jpg': [960, 1280], 'destinos/monte-verde.jpg': [850, 566], 'destinos/catimbau.jpg': [960, 717],
  'destinos/grupo-catimbau.jpg': [1080, 1440], 'equipe/equipe.webp': [1080, 1350], 'equipe/equipe-praia.webp': [1774, 887],
  'marca/banner-pacotes-com-mascote.webp': [1774, 887],
  'hero/amazonia-pousada.webp': [1280, 855], 'hero/bariloche-cerro-catedral.webp': [1640, 860], 'hero/cachoeiras-parque.webp': [1280, 720],
  'hero/brasilia-catedral.webp': [780, 450], 'hero/monte-verde-centro.webp': [1280, 855],
};

export const waLink = (text = 'Oi, Sena Tur! Quero conhecer as próximas viagens.', base = whatsapp) => base + '?text=' + encodeURIComponent(text);
export const tripUrl = (trip) => trip.id + '.html';
export const postUrl = (trip) => instagram + 'p/' + trip.post + '/';

export function link(url, text, style = '', extra = '') {
  return '<a class="' + style + '" href="' + url + '"' + (extra ? ' ' + extra : '') + '>' + text + '</a>';
}

export function img(file, alt, { loading = 'lazy', priority = false, folder = 'assets/img/', extra = '' } = {}) {
  if (!existsSync(new URL('assets/img/' + file, root))) return '<div class="image-unavailable" aria-hidden="true"></div>';
  const [w, h] = sizes[file] ?? [];
  const dims = w ? ' width="' + w + '" height="' + h + '"' : '';
  return '<img src="' + folder + file + '" alt="' + alt + '"' + dims + (priority ? ' fetchpriority="high"' : ' loading="' + loading + '"') + ' decoding="async"' + (extra ? ' ' + extra : '') + '>';
}

export function brand() {
  return '<a class="brand" href="index.html" aria-label="Sena Tur, início"><img src="assets/img/marca/marca.jpg" width="150" height="150" alt=""><span class="brand-name">Sena Tur<small>Viagens e turismo</small></span></a>';
}

const navItems = [['index.html', 'Início'], ['pacotes.html', 'Pacotes'], ['descubra.html', 'Descubra'], ['videos.html', 'Vídeos'], ['quem-somos.html', 'Quem somos']];

export function header(active) {
  const nav = navItems.map(([url, title]) => '<a href="' + url + '"' + (active === url ? ' aria-current="page"' : '') + '>' + title + '</a>').join('');
  return '<header class="site-header" data-header><div class="header-bar">' + brand() +
    '<nav class="main-nav" id="menu-principal" aria-label="Menu principal" data-menu>' + nav +
    '<div class="menu-extra"><p>Fale com a equipe</p>' + link(whatsapp, 'WhatsApp (81) 99525-4232') + link(alternate, 'WhatsApp (81) 99799-6007') + link(consultants, 'Nossas consultoras') + '</div></nav>' +
    link('pacotes.html', 'Explorar viagens', 'btn btn-terra header-cta') +
    '<button class="menu-toggle" type="button" aria-expanded="false" aria-controls="menu-principal" data-menu-toggle><span class="sr-only">Abrir menu</span><span class="menu-lines" aria-hidden="true"></span></button>' +
    '</div></header><div class="scroll-progress" data-progress aria-hidden="true"></div>';
}

const icon = {
  chat: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 2a9.5 9.5 0 0 0-8.1 14.4L2.6 21l4.8-1.2A9.5 9.5 0 1 0 12 2Zm0 2a7.5 7.5 0 1 1-3.9 13.9l-.4-.2-2.2.6.6-2.1-.3-.4A7.5 7.5 0 0 1 12 4Zm-2.6 3.8c-.2 0-.5.1-.7.4-.3.4-1 1-1 2.3s1 2.7 1.1 2.8c.1.2 2 3.1 4.9 4.2 2.4.9 2.9.7 3.4.7.5-.1 1.7-.7 1.9-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.7-.4l-1.8-.9c-.3-.1-.5-.1-.7.2l-.8 1c-.1.2-.3.2-.6.1-.3-.2-1.1-.4-2.1-1.3-.8-.7-1.3-1.5-1.4-1.8-.2-.3 0-.4.1-.6l.5-.6.3-.5v-.5l-.8-2c-.2-.5-.4-.4-.6-.4Z"/></svg>',
};
export const icons = icon;

export function footer() {
  const nav = navItems.map(([url, title]) => link(url, title)).join('');
  return '<footer class="site-footer"><div class="footer-inner"><div class="footer-brand">' + brand() +
    '<p>Excursões em grupo, pacotes nacionais e internacionais e roteiros personalizados.</p></div>' +
    '<div><h2>Navegue</h2>' + nav + '</div>' +
    '<div><h2>Atendimento</h2>' + link(whatsapp, 'WhatsApp (81) 99525-4232') + link(alternate, 'WhatsApp (81) 99799-6007') + link(consultants, 'Nossas consultoras') + '</div>' +
    '<div><h2>Sena Tur</h2>' + link(instagram, 'Instagram @sena_turturismo') + link('quem-somos.html#duvidas', 'Dúvidas frequentes') + link('creditos.html', 'Créditos das imagens') + '</div></div>' +
    '<div class="footer-base"><p>© ' + new Date().getFullYear() + ' Sena Tur. Todos os direitos reservados.</p></div></footer>' +
    '<a class="wa-float" href="' + waLink() + '" aria-label="Falar com a Sena Tur no WhatsApp">' + icon.chat + '<span>WhatsApp</span></a>';
}

export function price(trip, options = {}) {
  if (!trip.price) return '<div class="price' + (options.featured ? ' price-large' : '') + '"><span class="price-value price-consult">Valor sob consulta</span></div>';
  const attributes = trip.until ? ' data-valid-until="' + trip.until + '" hidden' : '';
  const deadline = trip.until ? trip.until.split('-').reverse().join('/') : '';
  const label = trip.until ? 'Oferta até ' + deadline : 'Por pessoa, à vista';
  const amount = '<span' + attributes + '><span class="price-value">' + money.format(trip.price) + '</span><small>' + label + '</small></span>';
  const fallback = trip.until ? '<span class="price-value price-consult" data-expired-price>Valor sob consulta</span>' : '';
  return '<div class="price' + (options.featured ? ' price-large' : '') + '">' + amount + fallback + '</div>';
}

// Card de viagem. variant: '' | 'feature' | 'row'
export function tripCard(trip, variant = '') {
  const meta = [trip.transport, trip.duration].filter(Boolean).join(', ');
  return '<article class="trip-card' + (variant ? ' trip-card--' + variant : '') + '" data-trip data-month="' + trip.month + '" data-type="' + trip.type + '" data-search="' + trip.title + ' ' + trip.place + '">' +
    '<a href="' + tripUrl(trip) + '" class="trip-media" tabindex="-1" aria-hidden="true" style="view-transition-name:foto-' + trip.id + '">' + img(trip.photo, trip.alt) + '<span class="trip-tag">' + trip.type + '</span></a>' +
    '<div class="trip-body"><p class="trip-place">' + trip.place + '</p><h3><a href="' + tripUrl(trip) + '">' + trip.title + '</a></h3><p class="trip-meta">' + meta + '</p>' +
    '<div class="trip-stub"><div class="stub-date"><small>Saída</small><strong>' + trip.shortDate + '</strong></div>' + price(trip) + '</div>' +
    link(tripUrl(trip), 'Conhecer viagem', 'btn btn-line trip-cta') + '</div></article>';
}

export function pageHero({ kicker, title, lead, image, alt = '', position = '', actions = '', tone = '' }) {
  const media = image ? '<div class="page-hero-media"' + (position ? ' style="--position:' + position + '"' : '') + '>' + img(image, alt, { priority: true }) + '</div>' : '';
  return '<section class="page-hero' + (tone ? ' ' + tone : '') + '">' + media + '<div class="wrap page-hero-inner" data-hero-anim><p class="kicker">' + kicker + '</p><h1>' + title + '</h1><p class="lead">' + lead + '</p>' + actions + '</div></section>';
}
