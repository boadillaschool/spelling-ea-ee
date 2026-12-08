import test from 'node:test';
import assert from 'node:assert/strict';
import { LESSONS, ALL_WORDS, getLesson, getLessonHref } from '../lessons.js';

// Exact supplied inventory; an addition date is not an assessment date.
const EXPECTED = {
  "id": "2026-12-08",
  "date": "Añadida el 8 de diciembre de 2026",
  "shortDate": "08/12/2026",
  "title": "El sonido /eɪ/: ai, ay y a…e",
  "patterns": [
    "ai",
    "ay",
    "a…e"
  ],
  "intro": "Escucha ai en «tail», ay en «tray» y las letras separadas a…e en «space». Fíjate también en a…e dentro de «scales» y «skateboard». Recuerda la mayúscula de «Sunday». «Only» y «once» son palabras especiales.",
  "words": [
    {
      "id": "tail",
      "word": "tail",
      "pattern": "ai",
      "cue": "cola",
      "sentence": "The dog wags its tail."
    },
    {
      "id": "tray",
      "word": "tray",
      "pattern": "ay",
      "cue": "bandeja",
      "sentence": "The cups are on the tray."
    },
    {
      "id": "scales",
      "word": "scales",
      "pattern": "a…e",
      "cue": "balanza",
      "sentence": "The scales show how much the apples weigh."
    },
    {
      "id": "chain",
      "word": "chain",
      "pattern": "ai",
      "cue": "cadena",
      "sentence": "The bike has a metal chain."
    },
    {
      "id": "clay",
      "word": "clay",
      "pattern": "ay",
      "cue": "arcilla",
      "sentence": "I make a pot with clay."
    },
    {
      "id": "space",
      "word": "space",
      "pattern": "a…e",
      "cue": "espacio exterior",
      "sentence": "The rocket flies into space."
    },
    {
      "id": "waist",
      "word": "waist",
      "pattern": "ai",
      "cue": "cintura",
      "sentence": "The belt goes around my waist."
    },
    {
      "id": "hay",
      "word": "hay",
      "pattern": "ay",
      "cue": "heno",
      "sentence": "The horse eats hay."
    },
    {
      "id": "skateboard",
      "word": "skateboard",
      "pattern": "a…e",
      "cue": "monopatín",
      "sentence": "I ride my skateboard in the park."
    },
    {
      "id": "sunday",
      "word": "Sunday",
      "pattern": "ay",
      "cue": "domingo",
      "sentence": "Sunday comes after Saturday."
    },
    {
      "id": "only",
      "word": "only",
      "pattern": null,
      "cue": "solo, únicamente",
      "sentence": "There is only one apple.",
      "ipa": "ˈəʊnli",
      "phonicsSound": "oa",
      "phonicsLabel": "Sonido o"
    },
    {
      "id": "once",
      "word": "once",
      "pattern": null,
      "cue": "una vez",
      "sentence": "I knocked on the door once."
    }
  ],
  "storageKey": "spelling-ea-ee:list:2026-12-08:v1"
};

test('8 December resolves all twelve exact supplied words with independent progress and reused only', () => {
  const lesson = getLesson('?list=2026-12-08');
  assert.ok(lesson, 'the 8 December list must be selectable');
  assert.deepEqual(lesson, EXPECTED);
  assert.equal(getLessonHref(lesson), './?list=2026-12-08');
  assert.equal(new Set(LESSONS.map(item => item.storageKey)).size, LESSONS.length);
  assert.equal(new Set(ALL_WORDS.map(item => item.id)).size, ALL_WORDS.length);
  assert.equal(lesson.words.find(item => item.id === 'only'), getLesson('?list=2026-11-21').words.find(item => item.id === 'only'));
  assert.ok(Object.isFrozen(lesson) && Object.isFrozen(lesson.words) && Object.isFrozen(lesson.patterns));
  assert.ok(lesson.words.every(Object.isFrozen));
});
