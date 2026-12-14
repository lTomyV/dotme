import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const footerSource = readFileSync(
  new URL('../src/components/Footer.astro', import.meta.url),
  'utf8'
);

test('footer decoration is a CSS-only desert motif without SVG waves', () => {
  assert.doesNotMatch(footerSource, /<svg\b/i, 'Footer should not render an SVG texture');
  assert.match(footerSource, /\.desert-bg\b/, 'Footer should have a CSS desert decoration layer');
  assert.match(footerSource, /\.cactus\b/, 'Footer should include a minimal CSS cactus');
  assert.match(footerSource, /\.dunes?\b/, 'Footer should include minimal CSS dunes');
});
