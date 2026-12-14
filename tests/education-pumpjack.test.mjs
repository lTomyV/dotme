import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const educationSource = readFileSync(
  new URL('../src/components/Education.astro', import.meta.url),
  'utf8'
);

test('education decoration uses CSS pumpjacks with distant mountains', () => {
  assert.doesNotMatch(educationSource, /<svg\b/i, 'Education should not render an SVG texture');
  assert.match(educationSource, /pumpjack-bg/, 'Education should have a CSS pumpjack layer');
  assert.match(educationSource, /class="pumpjack\s/, 'Education should include a pumpjack element');
  assert.match(educationSource, /pj-beam/, 'Pumpjack should have a walking beam');
  assert.match(educationSource, /pj-head/, 'Pumpjack should have a horsehead');
  assert.match(educationSource, /pumpjack--far/, 'Education should include a smaller distant pumpjack');
  assert.match(educationSource, /clip-path\s*:\s*polygon/, 'Distant mountains should be CSS-shaped');
});
