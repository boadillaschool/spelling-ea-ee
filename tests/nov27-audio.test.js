import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { getSpellingCues, getSpellingCueIndex } from '../spelling-timings.js';

// Frozen approved source, including capitalization; independent of registry integration.
const confirmed = [
  { id: 'party', word: 'Party', sentence: 'The party has balloons and a cake.' },
  { id: 'farmer', word: 'Farmer', sentence: 'The farmer grows carrots.' },
  { id: 'park', word: 'Park', sentence: 'We play in the park.' },
  { id: 'start', word: 'Start', sentence: 'We start the race together.' },
  { id: 'shark', word: 'Shark', sentence: 'The shark swims in the sea.' },
  { id: 'march', word: 'March', sentence: 'March comes after February.' },
  { id: 'markers', word: 'Markers', sentence: 'I draw with colourful markers.' },
  { id: 'cards', word: 'Cards', sentence: 'We make cards for our friends.' },
  { id: 'father', word: 'Father', sentence: 'My father reads me a story.' },
  { id: 'mother', word: 'Mother', sentence: 'My mother gives me a hug.' },
];
const retained = ['alphabet', 'beads', 'because', 'bed', 'between', 'bike', 'bird', 'birthday', 'bone', 'came', 'cheese', 'chess', 'child', 'chops', 'church', 'cried', 'cube', 'curly', 'dirty', 'dolphin', 'dry', 'easy', 'elephant', 'family', 'fire', 'first', 'five', 'fly', 'friends', 'frighten', 'fur', 'gate', 'heel', 'home', 'hurt', 'jeans', 'kite', 'lied', 'light', 'line', 'meat', 'mice', 'mistake', 'mule', 'night', 'nine', 'nurse', 'old', 'one', 'only', 'peanuts', 'people', 'pharmacy', 'phone', 'photograph', 'pin', 'pine', 'purple', 'rat', 'reach', 'read', 'rice', 'said', 'shells', 'shirt', 'shoes', 'shops', 'shorts', 'should', 'skirt', 'sky', 'slide', 'smoke', 'soak', 'socks', 'street', 'sweets', 'telephone', 'thirsty', 'thirteen', 'thursday', 'tied-up', 'tights', 'trophy', 'tune', 'turn', 'wake-up', 'you', 'your'];
const directories = ['en-gb-v1', 'spelling-en-gb-v1'];
const laterIds = ['tail', 'tray', 'scales', 'chain', 'clay', 'space', 'waist', 'hay', 'skateboard', 'sunday', 'once'];

// One end-to-end audio asset contract; real decoding is independently checked by FFmpeg.
test('27 November adds only the approved British recordings, paced spelling and additive provenance', () => {
  for (const item of confirmed) {
    for (const directory of directories) {
      const file = new URL(`../audio/${directory}/${item.id}.mp3`, import.meta.url);
      assert.ok(existsSync(file), `Missing 27 November asset: audio/${directory}/${item.id}.mp3`);
      const bytes = readFileSync(file);
      assert.ok(bytes.length > 10000, `${item.id}: nonempty recording`);
      assert.ok(bytes[0] === 0xff && (bytes[1] & 0xe0) === 0xe0, `${item.id}: untagged MP3 signature`);
      assert.notEqual(bytes.subarray(-128, -125).toString(), 'TAG', `${item.id}: no ID3v1 tag`);
    }
    const cue = getSpellingCues(item);
    assert.equal(cue.letters.length, item.word.length, `${item.id}: one cue per letter`);
    assert.ok(Object.isFrozen(cue) && Object.isFrozen(cue.letters));
    assert.equal(cue.letters[0], 0);
    for (const at of [...cue.letters, cue.lastLetterEndAt, cue.wordAt]) {
      assert.ok(Number.isFinite(at) && at >= 0);
      assert.ok(Math.abs(at * 24000 - Math.round(at * 24000)) < .02, `${item.id}: PCM sample grid`);
    }
    cue.letters.forEach((at, index) => {
      if (index) assert.ok(at - cue.letters[index - 1] > .55, `${item.id}: letter plus gap`);
      assert.equal(getSpellingCueIndex(item, at), index);
    });
    assert.ok(cue.lastLetterEndAt > cue.letters.at(-1));
    assert.equal(cue.pauseBeforeWord, 1.25);
    assert.ok(Math.abs(cue.wordAt - cue.lastLetterEndAt - 1.25) < .000002);
    assert.equal(getSpellingCueIndex(item, cue.lastLetterEndAt - 1 / 24000), item.word.length - 1);
    for (const at of [cue.lastLetterEndAt, cue.lastLetterEndAt + .6, cue.wordAt]) {
      assert.equal(getSpellingCueIndex(item, at), -1, `${item.id}: no highlighted letter during pre-word silence`);
    }
  }
  const expected = [...retained, ...confirmed.map(({ id }) => id), ...laterIds].map(id => `${id}.mp3`).sort();
  assert.equal(new Set(expected).size, expected.length, 'all approved IDs are new');
  for (const directory of directories) {
    assert.deepEqual(readdirSync(new URL(`../audio/${directory}/`, import.meta.url)).sort(), expected);
  }
  // Hash domain: sorted relative path, NUL, complete MP3 bytes, NUL.
  const hash = createHash('sha256');
  const oldPaths = directories.flatMap(directory => retained.map(id => `audio/${directory}/${id}.mp3`)).sort();
  for (const path of oldPaths) hash.update(path).update('\0').update(readFileSync(new URL(`../${path}`, import.meta.url))).update('\0');
  assert.equal(hash.digest('hex'), '240e1e06d7b6b8b930a6637b8f5d78363962d75dec83b8d075203f596bd83d68', 'all 178 preceding word MP3s are byte-identical');

  const timingSource = readFileSync(new URL('../spelling-timings.js', import.meta.url), 'utf8');
  const newIds = new Set([...confirmed.map(({ id }) => id), ...laterIds]);
  const restored = timingSource.split('\n').filter(line => !newIds.has(line.match(/^  "([a-z]+)": Object\.freeze\(/)?.[1])).join('\n');
  assert.equal(createHash('sha256').update(restored).digest('hex'), 'fcf29c07863bab2488a0bed660b092fc01c0605320127600ed39e18e0a0512ed', 'previous cues and timing code are byte-identical');

  const provenance = readFileSync(new URL('../audio/README.md', import.meta.url), 'utf8');
  const marker = '\n## Weekly audio — 27/11/2026\n';
  const boundary = provenance.indexOf(marker);
  assert.ok(boundary >= 0, 'new provenance section');
  const prefix = provenance.slice(0, boundary);
  assert.equal(createHash('sha256').update(prefix).digest('hex'), '957a14dfbbdc2d4435350848a608968e0c361728ac6f7b57974029c871c1dde7', 'append-only provenance');
  const addition = provenance.slice(boundary);
  for (const { id, word, sentence } of confirmed) {
    assert.ok(addition.includes(`| ${id} | ${word} | ${sentence} |`), `${id}: exact approved word and sentence`);
  }
  for (const profile of ['en-GB-SoniaNeural', '-25%', '-35%', '-10%', '-20%', '0.70 s', '0.85 s', '0.55 s', '1.25 s', '24 kHz', '96 kbps']) {
    assert.ok(addition.includes(profile), `documented generation profile: ${profile}`);
  }
});
