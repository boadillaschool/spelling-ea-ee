import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const root = new URL('../audio/phonics/', import.meta.url);
test('the original phonics sound bank contains only the two fixed British sound clips', () => {
  const files = fs.readdirSync(root).filter(name => name.endsWith('.mp3')).sort();
  assert.deepEqual(files, ['er.mp3', 'oa.mp3']);
  for (const name of files) {
    const bytes = fs.readFileSync(new URL(name, root));
    assert.ok(bytes.length > 2000, `${name} is not an empty recording`);
    assert.ok(bytes.subarray(0, 3).toString() === 'ID3' || bytes[0] === 0xff, `${name} is MP3`);
  }
});
test('phonics provenance credits the public original and distinguishes sounds from whole words', () => {
  const text = fs.readFileSync(new URL('README.md', root), 'utf8');
  assert.ok(text.includes('https://www.youtube.com/watch?v=-ksblMiliA8'));
  assert.ok(text.includes('263.630'));
  assert.ok(text.includes('127.670'));
  assert.ok(text.includes('not whole-word pronunciation'));
  assert.doesNotMatch(text, /classroom\.google|@gmail\.com/i);
});


test('the family panel credits the original phoneme source without embedding trackers', async () => {
  const app = fs.readFileSync(new URL('../app.js', import.meta.url), 'utf8');
  assert.match(app, /Jolly Learning: Jolly Phonics Letter Sounds \(British English\)/);
  assert.match(app, /href: 'https:\/\/www.youtube.com\/watch\?v=-ksblMiliA8'/);
  assert.doesNotMatch(app, /youtube.com\/embed|iframe/i);
});
