import test from 'node:test';
import assert from 'node:assert/strict';
import { LESSONS, getLesson, getLessonHref } from '../lessons.js';
import { getContextSentence, getHighlightedParts } from '../logic.js';

const expected = [
  ['fur', 'fur', 'ur', 'pelaje', 'The cat has soft fur.', 'fɜː', 'er', 'Sonido ur'],
  ['curly', 'curly', 'ur', 'rizado', 'The girl has curly hair.', 'ˈkɜːli', 'er', 'Sonido ur'],
  ['purple', 'purple', 'ur', 'morado', 'The grapes are purple.', 'ˈpɜːpəl', 'er', 'Sonido ur'],
  ['thursday', 'Thursday', 'ur', 'jueves', 'Thursday comes after Wednesday.', 'ˈθɜːzdeɪ', 'er', 'Sonido ur'],
  ['hurt', 'hurt', 'ur', 'hacerse daño', 'I hurt my foot.', 'hɜːt', 'er', 'Sonido ur'],
  ['turn', 'turn', 'ur', 'girar', 'Turn left at the corner.', 'tɜːn', 'er', 'Sonido ur'],
  ['church', 'church', 'ur', 'iglesia', 'The church has a tall tower.', 'tʃɜːtʃ', 'er', 'Sonido ur'],
  ['nurse', 'nurse', 'ur', 'enfermera', 'The nurse helps people feel better.', 'nɜːs', 'er', 'Sonido ur'],
  ['only', 'only', null, 'solo, únicamente', 'There is only one apple.', 'ˈəʊnli', 'oa', 'Sonido o'],
  ['old', 'old', null, 'viejo', 'The old tree has a wide trunk.', 'əʊld', 'oa', 'Sonido o'],
];

test('21 November UR list preserves the frozen inventory, IPA and added-date label', () => {
  const lesson = getLesson('?list=2026-11-21');
  assert.ok(lesson, 'the new UR list must be selectable');
  assert.equal(lesson.date, 'Añadida el 21 de noviembre de 2026');
  assert.equal(lesson.shortDate, '21/11/2026');
  assert.equal(lesson.title, 'Palabras con ur');
  assert.deepEqual(lesson.patterns, ['ur']);
  assert.deepEqual(lesson.words.map(w => [w.id, w.word, w.pattern, w.cue, w.sentence, w.ipa, w.phonicsSound, w.phonicsLabel]), expected);
  assert.equal(lesson.storageKey, 'spelling-ea-ee:list:2026-11-21:v1');
  assert.equal(new Set(LESSONS.map(l => l.storageKey)).size, LESSONS.length);
  assert.equal(getLessonHref(lesson), './?list=2026-11-21');
  assert.ok(Object.isFrozen(lesson) && Object.isFrozen(lesson.words));
  assert.ok(lesson.words.every(Object.isFrozen));
  for (const item of lesson.words) {
    assert.equal(getContextSentence(item), item.sentence);
    const parts = getHighlightedParts(item.word, item.pattern);
    assert.equal(parts.map(p => p.text).join(''), item.word);
    assert.deepEqual(parts.filter(p => p.highlighted).map(p => p.text), item.pattern ? ['ur'] : []);
  }
});
