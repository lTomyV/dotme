import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { profile } from '../src/data/profile.ts';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

let html = '';
test.before(() => {
  execFileSync(process.execPath, [path.join(root, 'node_modules', 'astro', 'astro.js'), 'build'], {
    cwd: root,
    stdio: 'pipe'
  });
  html = readFileSync(path.join(root, 'dist', 'index.html'), 'utf8');
});

const heroHtml = () => html.match(/<header class="hero"[\s\S]*?<\/header>/)?.[0] ?? '';
const highlightsHtml = () => html.match(/<section class="highlights"[\s\S]*?<\/section>/)?.[0] ?? '';

test('el hero no incluye el link de Credly y conserva LinkedIn y GitHub', () => {
  const hero = heroHtml();
  assert.ok(hero, 'debe renderizar el hero');
  assert.doesNotMatch(hero, /credly\.com/i);
  assert.match(hero, /linkedin\.com\/in\/tomasvogel/);
  assert.match(hero, /github\.com\/ltomyv/);
});

test('el highlight de inglés C2 enlaza a la credencial EF SET en ambos idiomas', () => {
  const url = 'https://cert.efset.org/en/e9U2sK';
  assert.equal(profile.es.highlights[3].url, url);
  assert.equal(profile.en.highlights[3].url, url);
  const highlights = highlightsHtml();
  assert.match(highlights, /href="https:\/\/cert\.efset\.org\/en\/e9U2sK"/);
  assert.match(highlights, /Ver credencial/);
});

test('la entrada de Fiverr enlaza al perfil en ambos idiomas', () => {
  const url = 'https://www.fiverr.com/itomyv';
  const es = profile.es.experience.find((e) => e.org === 'Fiverr');
  const en = profile.en.experience.find((e) => e.org === 'Fiverr');
  assert.equal(es?.url, url);
  assert.equal(en?.url, url);
  assert.match(html, /<a[^>]*href="https:\/\/www\.fiverr\.com\/itomyv"[^>]*>[\s\S]*?Fiverr/);
});

test('el bullet de Fiverr refleja las 47 reseñas positivas del perfil', () => {
  const es = profile.es.experience.find((e) => e.org === 'Fiverr');
  const en = profile.en.experience.find((e) => e.org === 'Fiverr');
  assert.ok(es?.bullets.some((b) => b.includes('47 reseñas positivas')));
  assert.ok(en?.bullets.some((b) => b.includes('47 positive reviews')));
});
