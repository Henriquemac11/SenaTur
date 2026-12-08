import { mkdirSync, copyFileSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { discoveryData } from './dados/descoberta.mjs';
import { trips } from './dados/viagens.mjs';
import './gerar.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const output = resolve(process.argv[2] ?? resolve(root, 'public'));
const html = readdirSync(root).filter((file) => file.endsWith('.html'));
const scriptsAndStyles = new Set(['assets/css/style.css', 'assets/css/experiencia.css', 'assets/js/catalogo.js', 'assets/js/movimento.js', 'assets/js/descoberta.js', 'assets/js/interface.js']);
const assets = new Set();

for (const file of [...html, ...scriptsAndStyles]) {
  const content = readFileSync(resolve(root, file), 'utf8');
  for (const match of content.matchAll(/assets\/[\w./-]+\.[\w]+/g)) assets.add(match[0]);
}
for (const destination of discoveryData(trips)) {
  assets.add('assets/img/' + destination.photo);
  if (destination.secondary) assets.add('assets/img/' + destination.secondary);
}

const files = [...new Set([...html, ...scriptsAndStyles, ...assets])];
for (const file of files) {
  const target = resolve(output, file);
  mkdirSync(dirname(target), { recursive: true });
  copyFileSync(resolve(root, file), target);
}
console.log(`Sena Tur: ${html.length} páginas, ${files.length} arquivos para publicação.`);
