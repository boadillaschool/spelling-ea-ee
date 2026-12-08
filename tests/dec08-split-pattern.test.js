import test from 'node:test';
import assert from 'node:assert/strict';
import { getHighlightedParts, describeHighlightedWord } from '../logic.js';

test('approved long-a singular, plural and compound keep only the separated a and e highlighted', () => {
  for (const word of ['space', 'scales', 'skateboard']) {
    const parts = getHighlightedParts(word, 'a…e');
    assert.equal(parts.map(part => part.text).join(''), word);
    assert.deepEqual(parts.filter(part => part.highlighted).map(part => part.text), ['a', 'e'], word);
    assert.equal(describeHighlightedWord({ word, pattern:'a…e' }).letters, 'a-e');
  }
  assert.deepEqual(getHighlightedParts('skateboard', 'a…e').filter(part => !part.highlighted).map(part => part.text), ['sk', 't', 'board']);
});
