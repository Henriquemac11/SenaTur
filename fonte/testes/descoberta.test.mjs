import assert from 'node:assert/strict';
import { test } from 'node:test';
import discovery from '../../assets/js/descoberta.js';
import { budgets, discoveryData, interests } from '../dados/descoberta.mjs';
import { trips } from '../dados/viagens.mjs';

const data = { budgets, entries: discoveryData(trips), interests };
const today = '2026-12-07';
const preferences = { style: 'aventura', interests: ['natureza', 'aventura'], budget: 'economica', period: 'data', day: '2027-02-28' };

test('prioriza a saída que atende ao estilo, interesses, orçamento e data', () => {
  const [choice] = discovery.rankDestinations(data, preferences, today);
  assert.equal(choice.entry.id, 'rota-das-8-cachoeiras');
  assert.equal(choice.group, 0);
  assert.equal(choice.offeredPrice, 240);
});

test('praia sem preço e fora do período aparece como inspiração, sem cotação fictícia', () => {
  const [choice] = discovery.rankDestinations(data, { ...preferences, style: 'praia', period: 'meses' }, today);
  assert.equal(choice.entry.id, 'colombia');
  assert.equal(choice.timing, 'outside');
  assert.equal(choice.offeredPrice, null);
  assert.notEqual(choice.group, 0);
});

test('promoções vencidas não entram como preços vigentes', () => {
  const options = discovery.rankDestinations(data, { ...preferences, period: 'planejando' }, '2026-12-11');
  for (const id of ['bariloche', 'expedicao-amazone-se']) {
    assert.equal(options.find(({ entry }) => entry.id === id).offeredPrice, null);
  }
});

test('data exata em mês com saída sem dia confirmado exige confirmação', () => {
  const options = discovery.rankDestinations(data, { ...preferences, style: 'romance', day: '2027-08-10' }, today);
  assert.equal(options.find(({ entry }) => entry.id === 'bariloche').timing, 'unknown');
});

test('uma saída passada não recebe prioridade nem preço vigente', () => {
  const options = discovery.rankDestinations(data, { ...preferences, period: 'logo' }, '2027-03-01');
  const trail = options.find(({ entry }) => entry.id === 'rota-das-8-cachoeiras');
  assert.equal(trail.timing, 'past');
  assert.equal(trail.offeredPrice, null);
  assert.notEqual(options[0], trail);
});
