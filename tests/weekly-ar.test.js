import test from 'node:test';
import assert from 'node:assert/strict';
import { ALL_WORDS, LESSONS, getLesson, getLessonHref } from '../lessons.js';
import { getContextSentence, getHighlightedParts } from '../logic.js';

// Frozen confirmed list: preserve display case, order, cues and spoken sentences.
const WORDS = [
  { id: 'party', word: 'Party', pattern: 'ar', cue: 'fiesta', sentence: 'The party has balloons and a cake.' },
  { id: 'farmer', word: 'Farmer', pattern: 'ar', cue: 'granjero', sentence: 'The farmer grows carrots.' },
  { id: 'park', word: 'Park', pattern: 'ar', cue: 'parque', sentence: 'We play in the park.' },
  { id: 'start', word: 'Start', pattern: 'ar', cue: 'empezar', sentence: 'We start the race together.' },
  { id: 'shark', word: 'Shark', pattern: 'ar', cue: 'tiburón', sentence: 'The shark swims in the sea.' },
  { id: 'march', word: 'March', pattern: 'ar', cue: 'marzo', sentence: 'March comes after February.' },
  { id: 'markers', word: 'Markers', pattern: 'ar', cue: 'rotuladores', sentence: 'I draw with colourful markers.' },
  { id: 'cards', word: 'Cards', pattern: 'ar', cue: 'tarjetas', sentence: 'We make cards for our friends.' },
  { id: 'father', word: 'Father', pattern: null, cue: 'padre', sentence: 'My father reads me a story.' },
  { id: 'mother', word: 'Mother', pattern: null, cue: 'madre', sentence: 'My mother gives me a hug.' },
];

test('27 November resolves the exact confirmed AR curriculum with an addition date', () => {
  const lesson = getLesson('?list=2026-11-27');
  assert.ok(lesson, 'the confirmed AR list must be selectable');
  assert.deepEqual(lesson, {
    id: '2026-11-27',
    date: 'Añadida el 27 de noviembre de 2026',
    shortDate: '27/11/2026',
    title: 'Palabras con ar',
    patterns: ['ar'],
    intro: 'Fíjate en las letras ar de «Party» y «Park». Escucha cada palabra y recuerda cómo se escribe. También practicamos «Father» y «Mother», dos palabras especiales.',
    words: WORDS,
    storageKey: 'spelling-ea-ee:list:2026-11-27:v1',
  });
  assert.equal(LESSONS.find(item => item.id === '2026-11-27'), lesson, 'preserve the existing AR lesson');
  assert.equal(new Set(LESSONS.map(item => item.storageKey)).size, LESSONS.length);
  assert.equal(getLessonHref(lesson), './?list=2026-11-27');
  assert.deepEqual(ALL_WORDS.filter(item => WORDS.some(word => word.id === item.id)), WORDS);
  assert.equal(new Set(ALL_WORDS.map(item => item.id)).size, ALL_WORDS.length);
  assert.ok(Object.isFrozen(lesson) && Object.isFrozen(lesson.words) && Object.isFrozen(lesson.patterns));
  assert.ok(lesson.words.every(Object.isFrozen));
  for (const item of lesson.words) {
    assert.equal(getContextSentence(item), item.sentence);
    const parts = getHighlightedParts(item.word, item.pattern);
    assert.equal(parts.map(part => part.text).join(''), item.word);
    assert.deepEqual(parts.filter(part => part.highlighted).map(part => part.text), item.pattern ? ['ar'] : []);
  }
});
