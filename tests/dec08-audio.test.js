import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { getSpellingCues, getSpellingCueIndex } from '../spelling-timings.js';

// Frozen approved newAssetIds; only is reused unchanged, never regenerated.
// Source manifest SHA-256: 3b617c3d94db73a927dbe08cab5eec20d5691726ac57035b320fc77443acb498
// Exact capitalization and sentence text; independent of registry integration.
const confirmed = [
  { id: 'tail', word: 'tail', sentence: 'The dog wags its tail.' },
  { id: 'tray', word: 'tray', sentence: 'The cups are on the tray.' },
  { id: 'scales', word: 'scales', sentence: 'The scales show how much the apples weigh.' },
  { id: 'chain', word: 'chain', sentence: 'The bike has a metal chain.' },
  { id: 'clay', word: 'clay', sentence: 'I make a pot with clay.' },
  { id: 'space', word: 'space', sentence: 'The rocket flies into space.' },
  { id: 'waist', word: 'waist', sentence: 'The belt goes around my waist.' },
  { id: 'hay', word: 'hay', sentence: 'The horse eats hay.' },
  { id: 'skateboard', word: 'skateboard', sentence: 'I ride my skateboard in the park.' },
  { id: 'sunday', word: 'Sunday', sentence: 'Sunday comes after Saturday.' },
  { id: 'once', word: 'once', sentence: 'I knocked on the door once.' },
];
const retained = ["alphabet", "beads", "because", "bed", "between", "bike", "bird", "birthday", "bone", "came", "cards", "cheese", "chess", "child", "chops", "church", "cried", "cube", "curly", "dirty", "dolphin", "dry", "easy", "elephant", "family", "farmer", "father", "fire", "first", "five", "fly", "friends", "frighten", "fur", "gate", "heel", "home", "hurt", "jeans", "kite", "lied", "light", "line", "march", "markers", "meat", "mice", "mistake", "mother", "mule", "night", "nine", "nurse", "old", "one", "only", "park", "party", "peanuts", "people", "pharmacy", "phone", "photograph", "pin", "pine", "purple", "rat", "reach", "read", "rice", "said", "shark", "shells", "shirt", "shoes", "shops", "shorts", "should", "skirt", "sky", "slide", "smoke", "soak", "socks", "start", "street", "sweets", "telephone", "thirsty", "thirteen", "thursday", "tied-up", "tights", "trophy", "tune", "turn", "wake-up", "you", "your"];
const directories = ['en-gb-v1', 'spelling-en-gb-v1'];

// One end-to-end audio asset contract; real decoding is independently checked by FFmpeg.
test('8 December adds only the approved British recordings, paced spelling and additive provenance', () => {
  for (const item of confirmed) {
    for (const directory of directories) {
      const file = new URL(`../audio/${directory}/${item.id}.mp3`, import.meta.url);
      assert.ok(existsSync(file), `Missing 8 December asset: audio/${directory}/${item.id}.mp3`);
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
  const expected = [...retained, ...confirmed.map(({ id }) => id)].map(id => `${id}.mp3`).sort();
  assert.equal(new Set(expected).size, expected.length, 'all approved IDs are new');
  for (const directory of directories) {
    assert.deepEqual(readdirSync(new URL(`../audio/${directory}/`, import.meta.url)).sort(), expected);
  }
  // Hash domain: sorted relative path, NUL, complete MP3 bytes, NUL.
  const hash = createHash('sha256');
  const oldPaths = directories.flatMap(directory => retained.map(id => `audio/${directory}/${id}.mp3`)).sort();
  for (const path of oldPaths) hash.update(path).update('\0').update(readFileSync(new URL(`../${path}`, import.meta.url))).update('\0');
  assert.equal(hash.digest('hex'), '0d3309e908854bd757c79d1b4ac8110b66e9a496a30aefe7794cc970fafb8ed8', 'all 198 preceding word MP3s, including only, are byte-identical');

  const timingSource = readFileSync(new URL('../spelling-timings.js', import.meta.url), 'utf8');
  const newIds = new Set(confirmed.map(({ id }) => id));
  const restored = timingSource.split('\n').filter(line => !newIds.has(line.match(/^  "([a-z]+)": Object\.freeze\(/)?.[1])).join('\n');
  assert.equal(createHash('sha256').update(restored).digest('hex'), '88513055be7e1b1fbc63444382e8e094e33e4959d1defe2d284eb831d3801c90', 'previous cues and timing code are byte-identical');

  const provenance = readFileSync(new URL('../audio/README.md', import.meta.url), 'utf8');
  const marker = '\n## Weekly audio — 08/12/2026\n';
  const boundary = provenance.indexOf(marker);
  assert.ok(boundary >= 0, 'new provenance section');
  const prefix = provenance.slice(0, boundary);
  assert.equal(createHash('sha256').update(prefix).digest('hex'), '996b2e963372cc3227df11e0757198e32e98c9a9230b19b4508ba7fb60348e94', 'append-only provenance');
  const addition = provenance.slice(boundary);
  for (const { id, word, sentence } of confirmed) {
    assert.ok(addition.includes(`| ${id} | ${word} | ${sentence} |`), `${id}: exact approved word and sentence`);
  }
  for (const profile of ['en-GB-SoniaNeural', '-25%', '-35%', '-10%', '-20%', '0.70 s', '0.85 s', '0.55 s', '1.25 s', '24 kHz', '96 kbps']) {
    assert.ok(addition.includes(profile), `documented generation profile: ${profile}`);
  }
});
