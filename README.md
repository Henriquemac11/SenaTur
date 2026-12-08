# Sena Tur

Site estático da Sena Tur: excursões, catálogo, vídeos, descoberta de destinos e pedido de reserva via WhatsApp.

## Estrutura

```
*.html            páginas geradas (não edite à mão)
assets/css/       estilos: style.css (base) e experiencia.css (home e descoberta)
assets/js/        interface, catálogo, descoberta, movimento e vendor/ (GSAP)
assets/img/       imagens usadas no site: destinos/, equipe/, hero/, marca/, mural/
fonte/dados/      viagens.mjs, descoberta.mjs (destinos e questionário), hero.mjs (banners)
fonte/            componentes.mjs, gerar.mjs (páginas), publicar.mjs
fonte/testes/     testes da descoberta
originais/        imagens que o site não publica
```

## Atualizar o site

1. Edite os dados em `fonte/dados/`.
2. Rode `node fonte/gerar.mjs` e abra `index.html` para conferir.
3. Rode `node --test fonte/testes/descoberta.test.mjs`.
4. Faça commit e envie para a branch `main`. O projeto `sena-tur` do Vercel executa `node fonte/publicar.mjs` e publica a pasta `public/`.

## Catálogo

- As imagens vão em `assets/img/`. No cadastro, informe o caminho a partir dessa pasta (ex.: `destinos/bariloche.jpg`).
- Preço promocional e validade são opcionais. As sugestões tratam valores vencidos como sob consulta.
- Campos opcionais por viagem: `itinerary: [['Dia 1', 'texto']]`, `excluded: ['item']`, `gallery: [['destinos/arquivo.jpg', 'texto alternativo']]`.
- Cada vídeo tem `cover`, `size` e `alt` próprios.
- Os três primeiros roteiros aparecem em destaque na página inicial.
- Remova roteiros encerrados e preserve os identificadores de viagens já compartilhadas.

## Antes de publicar

Revise disponibilidade e valores com a agência. Confirme a autorização de uso da foto editorial da cachoeira ou troque-a por uma foto da Sena Tur. Teste a descoberta e a reserva no navegador. Instagram e WhatsApp precisam de internet.
