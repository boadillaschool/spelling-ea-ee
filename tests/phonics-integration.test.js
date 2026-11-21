import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { SITE_FILES } from '../scripts/export-pages.mjs';

// The original phonemes must be present in both the source and runtime export.
// Whole-word TTS and letter names are separate audio paths.
const paths = ['audio/phonics/er.mp3', 'audio/phonics/oa.mp3'];
test('both original phoneme recordings are packaged as real MP3s', async () => {
  for (const file of paths) {
    const bytes = await readFile(new URL(`../${file}`, import.meta.url));
    assert.ok(bytes.length > 256, `${file} is not empty`);
    assert.ok(bytes.subarray(0, 3).toString() === 'ID3' ||
      (bytes[0] === 255 && (bytes[1] & 224) === 224), `${file} has an MP3 header`);
  }
});
test('the runtime exporter includes exactly the two allowlisted phonemes', () => {
  assert.deepEqual(SITE_FILES.filter(p => p.startsWith('audio/phonics/')).sort(), paths);
});
