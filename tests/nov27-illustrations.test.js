import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { getWordIllustration } from '../illustrations.js';

// Frozen 27/11/2026 meaning inventory; intentionally independent of lesson integration.
const expected = [
  ['party', 'Fiesta', 'Fiesta: una guirnalda, dos globos y una tarta sobre una mesa preparada para celebrar.'],
  ['farmer', 'Granjero', 'Granjero: una persona con sombrero y peto cuida un huerto y sostiene zanahorias recién recogidas.'],
  ['park', 'Parque', 'Parque: un sendero entre árboles y césped pasa junto a un banco y unos columpios.'],
  ['start', 'Empezar', 'Empezar: dos niños dan su primer paso desde la misma línea de salida de una carrera; una flecha indica hacia dónde van.'],
  ['shark', 'Tiburón', 'Tiburón: un animal marino de cuerpo gris azulado, aleta dorsal y branquias nada tranquilamente con la boca cerrada.'],
  ['march', 'Marzo', 'Marzo: un calendario muestra el tercer mes del año, con un tres sobre la cuadrícula de días y la tercera de doce marcas destacada.'],
  ['markers', 'Rotuladores', 'Rotuladores: cuatro rotuladores de colores con cuerpos gruesos; dos tienen la punta de fieltro descubierta y sus tapones al lado.'],
  ['cards', 'Tarjetas', 'Tarjetas: tres tarjetas de papel doblado tienen dibujos de un sol, una flor y un corazón, sin palabras escritas.'],
  ['father', 'Padre', 'Padre: un padre y su hijo están sentados juntos mirando el libro abierto que él les lee.'],
  ['mother', 'Madre', 'Madre: una madre rodea con los brazos a su hija, que se acerca para abrazarla.'],
];
const allowedTags = new Set(['svg', 'title', 'desc', 'g', 'path', 'rect', 'circle', 'ellipse', 'line', 'polyline', 'polygon']);
const palette = new Set(['none', '#17324D', '#146B63', '#F2C14E', '#FBF7EE', '#CFE3EC', '#7CAD96', '#BE805C', '#E5B18A', '#594235', '#526272', '#477DA6', '#35658C', '#6896B7', '#F1D4A2', '#C8553D', '#B5864F', '#D8D1C4']);

test('the ten confirmed ar-list meanings resolve to distinct safe local drawings without English answer text', () => {
  const drawings = new Set();
  for (const [id, meaning, alt] of expected) {
    const illustration = getWordIllustration(id);
    assert.ok(illustration, `Missing illustration mapping: ${id}`);
    assert.deepEqual(illustration, { src: `./images/words/${id}.svg`, alt });
    assert.ok(Object.isFrozen(illustration), `${id}: immutable mapping`);
    for (const invalid of [id.toUpperCase(), `../${id}`, `${id}.svg`, `${id}?x=1`, [id]]) {
      assert.equal(getWordIllustration(invalid), null);
    }
    const file = new URL(`../images/words/${id}.svg`, import.meta.url);
    assert.ok(existsSync(file), `Missing illustration: ${id}`);
    const svg = readFileSync(file, 'utf8');
    drawings.add(svg);
    assert.match(svg, /^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg" viewBox="0 0 320 200" role="img" aria-labelledby="titulo descripcion">/);
    assert.match(svg, /<g transform="translate\(26\.666667 0\) scale\(0\.833333333\)" stroke="#17324D" stroke-width="2\.6" stroke-linecap="round" stroke-linejoin="round">/);
    assert.match(svg, /<\/svg>\s*$/);
    assert.ok((svg.match(/<(?:path|rect|circle|ellipse|line|polyline|polygon)\b/g) || []).length >= 3);
    for (const [, tag] of svg.matchAll(/<\/?([\w:-]+)\b/g)) assert.ok(allowedTags.has(tag), `${id}: unexpected ${tag}`);
    assert.doesNotMatch(svg, /<!|<\?|&|\bon\w+\s*=|\b(?:href|src|style|font-family)\s*=|url\s*\(/i);
    for (const [, color] of svg.matchAll(/(?:fill|stroke)="([^"]+)"/g)) assert.ok(palette.has(color), `${id}: established palette only`);
    const title = [...svg.matchAll(/<title id="titulo">([^<>]+)<\/title>/g)];
    const desc = [...svg.matchAll(/<desc id="descripcion">([^<>]+)<\/desc>/g)];
    assert.equal(title.length, 1);
    assert.equal(desc.length, 1);
    assert.ok(`${title[0][1]} ${desc[0][1]}`.toLocaleLowerCase('es').includes(meaning.toLocaleLowerCase('es')));
    for (const [answer] of expected) {
      assert.doesNotMatch(`${alt} ${title[0][1]} ${desc[0][1]}`, new RegExp(`\\b${answer}\\b`, 'i'));
    }
    assert.equal(svg.replace(/<(title|desc)\b[^>]*>[^<>]*<\/\1>/g, '').replace(/<[^>]*>/g, '').trim(), '', 'No rendered lettering');
    if (id === 'march') {
      assert.equal((svg.match(/id="mes-\d+"/g) || []).length, 12, 'Twelve months, not a named weekday or specific year');
      assert.match(svg, /id="tercer-mes"/);
      assert.match(svg, /id="numero-tres"/);
    }
    if (id === 'markers') assert.equal((svg.match(/id="rotulador-\d+"/g) || []).length, 4, 'Plural markers');
    if (id === 'cards') assert.equal((svg.match(/id="tarjeta-\d+"/g) || []).length, 3, 'Plural greeting cards');
  }
  assert.equal(drawings.size, expected.length, 'Each meaning needs its own original composition');
});
