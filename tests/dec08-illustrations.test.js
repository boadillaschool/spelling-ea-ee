import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { ALL_WORDS } from '../lessons.js';
import { getWordIllustration } from '../illustrations.js';

// Frozen 08/12/2026 source; independent of the pending lesson registration.
// Sunday is the exact answer; sunday is its safe, lowercase media ID.
const source = [
  ['tail', 'tail', 'cola'], ['tray', 'tray', 'bandeja'],
  ['scales', 'scales', 'balanza'], ['chain', 'chain', 'cadena'],
  ['clay', 'clay', 'arcilla'], ['space', 'space', 'espacio exterior'],
  ['waist', 'waist', 'cintura'], ['hay', 'hay', 'heno'],
  ['skateboard', 'skateboard', 'monopatín'], ['sunday', 'Sunday', 'domingo'],
  ['only', 'only', 'solo, únicamente'], ['once', 'once', 'una vez'],
];
const additions = source.filter(([id]) => id !== 'only');
const allowedTags = new Set(['svg', 'title', 'desc', 'g', 'path', 'rect', 'circle', 'ellipse', 'line', 'polyline', 'polygon']);
const palette = new Set(['none', '#17324D', '#146B63', '#F2C14E', '#FBF7EE', '#CFE3EC', '#7CAD96', '#BE805C', '#E5B18A', '#594235', '#526272', '#477DA6', '#35658C', '#6896B7', '#F1D4A2', '#C8553D', '#B5864F', '#D8D1C4']);
const svgFile = (id) => new URL(`../images/words/${id}.svg`, import.meta.url);
const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// These landmarks supplement (not replace) visual semantic review.
const landmarks = {
  tail: ['perro', 'cola-destacada'],
  tray: ['bandeja', 'taza-1', 'taza-2'],
  scales: ['balanza', 'manzanas', 'pesas'],
  chain: ['bicicleta', 'ampliacion-cadena', 'eslabones'],
  clay: ['arcilla', 'manos', 'vasija'],
  space: ['espacio-exterior', 'cohete'],
  waist: ['persona-vestida', 'cinturon', 'cintura-destacada'],
  hay: ['caballo', 'heno'],
  skateboard: ['tabla', 'rueda-1', 'rueda-2', 'rueda-3', 'rueda-4'],
  sunday: ['semana', 'fin-de-semana', 'domingo-destacado'],
  once: ['puerta', 'mano', 'golpe-unico', 'marca-unica'],
};

test('08 December adds the eleven confirmed local meaning drawings without revealing English answers', () => {
  assert.deepEqual({
    missingMappings: additions.filter(([id]) => !getWordIllustration(id)).map(([id]) => id),
    missingAssets: additions.filter(([id]) => !existsSync(svgFile(id))).map(([id]) => id),
  }, { missingMappings: [], missingAssets: [] });

  const drawings = new Set();
  const answers = [...new Set([...ALL_WORDS.map(({ word }) => word), ...source.map(([, word]) => word)])];
  for (const [id, , cue] of additions) {
    const illustration = getWordIllustration(id);
    assert.deepEqual(Object.keys(illustration).sort(), ['alt', 'src']);
    assert.equal(illustration.src, `./images/words/${id}.svg`);
    assert.ok(Object.isFrozen(illustration));
    assert.equal(getWordIllustration(id), illustration);
    assert.ok(illustration.alt.toLocaleLowerCase('es').includes(cue));
    assert.ok(illustration.alt.length > 45);
    for (const invalid of [id.toUpperCase(), `../${id}`, `${id}.svg`, `${id}?x=1`, [id]]) {
      assert.equal(getWordIllustration(invalid), null, `${id}: only a canonical ID can resolve`);
    }

    const svg = readFileSync(svgFile(id), 'utf8');
    drawings.add(svg);
    assert.match(svg, /^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg" viewBox="0 0 320 200" role="img" aria-labelledby="titulo descripcion">/);
    assert.match(svg, /stroke="#17324D" stroke-width="2\.6" stroke-linecap="round" stroke-linejoin="round"/);
    assert.match(svg, /<\/svg>\s*$/);
    assert.ok((svg.match(/<(?:path|rect|circle|ellipse|line|polyline|polygon)\b/g) || []).length >= 5);
    for (const [, tag] of svg.matchAll(/<\/?([\w:-]+)\b/g)) assert.ok(allowedTags.has(tag), `${id}: unexpected ${tag}`);
    assert.doesNotMatch(svg, /<!|<\?|&|\bon\w+\s*=|\b(?:href|src|style|font-family)\s*=|url\s*\(/i);
    for (const [, color] of svg.matchAll(/(?:fill|stroke)="([^"]+)"/g)) assert.ok(palette.has(color), `${id}: established palette only`);
    const titles = [...svg.matchAll(/<title id="titulo">([^<>]+)<\/title>/g)];
    const descriptions = [...svg.matchAll(/<desc id="descripcion">([^<>]+)<\/desc>/g)];
    assert.equal(titles.length, 1);
    assert.equal(descriptions.length, 1);
    assert.ok(`${titles[0][1]} ${descriptions[0][1]}`.toLocaleLowerCase('es').includes(cue));
    const accessible = `${illustration.alt} ${titles[0][1]} ${descriptions[0][1]}`;
    for (const answer of answers) assert.doesNotMatch(accessible, new RegExp(`\\b${escapeRegExp(answer)}\\b`, 'i'), `${id}: hidden answer ${answer}`);
    assert.equal(svg.replace(/<(title|desc)\b[^>]*>[^<>]*<\/\1>/g, '').replace(/<[^>]*>/g, '').trim(), '', 'No rendered lettering');
    for (const landmark of landmarks[id]) assert.equal((svg.match(new RegExp(`id="${landmark}"`, 'g')) || []).length, 1, `${id}: unique ${landmark}`);
    if (id === 'skateboard') assert.equal((svg.match(/id="rueda-\d+"/g) || []).length, 4, 'Exactly four visible wheels');
    if (id === 'sunday') assert.equal((svg.match(/id="dia-\d+"/g) || []).length, 7, 'Seven days, final day emphasized');
    if (id === 'once') assert.equal((svg.match(/id="golpe-[^"]+"/g) || []).length, 1, 'One event, not repeated knocks');
  }
  assert.equal(drawings.size, 11, 'Eleven distinct compositions, not renamed placeholders');
});

test('08 December reuses the established only drawing and mapping byte-identically', () => {
  assert.deepEqual(getWordIllustration('only'), {
    src: './images/words/only.svg',
    alt: 'Solo, únicamente: hay una única manzana roja sobre un plato grande; no hay ninguna otra fruta.',
  });
  assert.equal(createHash('sha256').update(readFileSync(svgFile('only'))).digest('hex'),
    '4edec114a967e2247f7b2896b13ea170078b49e954e983c650508a40dd1e3a34');
});
