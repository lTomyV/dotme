import test from 'node:test';
import assert from 'node:assert/strict';
import {
  aggregateLanguages,
  sumUserWeeks,
  weightLanguagesByAuthorship,
  buildMetrics
} from '../scripts/github-metrics.mjs';

test('aggregateLanguages agrupa los 10 principales + Otros y suma exactamente 100%', () => {
  const langs = {};
  ['Python', 'TypeScript', 'Go', 'SQL', 'Bash', 'Rust', 'CSS', 'HTML', 'Lua', 'C', 'Shell', 'Dockerfile'].forEach(
    (name) => {
      langs[name] = 1000;
    }
  );
  const result = aggregateLanguages([langs, { Python: 1000 }]);
  assert.equal(result.length, 11);
  assert.deepEqual(result.slice(0, 10).map((l) => l.name), [
    'Python', 'TypeScript', 'Go', 'SQL', 'Bash', 'Rust', 'CSS', 'HTML', 'Lua', 'C'
  ]);
  assert.equal(result[10].name, 'Other');
  assert.equal(result.reduce((sum, l) => sum + l.pct, 0), 100);
  assert.ok(result.every((l) => l.pct > 0));
  assert.equal(aggregateLanguages([{}, null, { Python: 0 }]).length, 0);
});

test('sumUserWeeks cuenta solo las semanas del usuario autenticado', () => {
  const weeks = [{ c: 2, a: 30, d: 5 }, { c: 3, a: 45, d: 10 }];
  const contributors = [
    { author: { id: 99, login: 'otro' }, weeks: [{ c: 50, a: 5000, d: 4000 }] },
    { author: { id: 7, login: 'Tomy' }, weeks }
  ];
  assert.deepEqual(sumUserWeeks(contributors, 7), { commits: 5, added: 75, deleted: 15 });
  assert.deepEqual(sumUserWeeks(contributors, 123), { commits: 0, added: 0, deleted: 0 });
});

test('weightLanguagesByAuthorship pondera lenguajes por las líneas propias', () => {
  const contributors = [
    { author: { id: 7, login: 'lTomyV' }, weeks: [{ c: 3, a: 25, d: 5 }] },
    { author: { id: 99, login: 'otro' }, weeks: [{ c: 9, a: 75, d: 10 }] }
  ];
  const weighted = weightLanguagesByAuthorship({ TypeScript: 1000, Lua: 400 }, contributors, 7);
  assert.deepEqual(weighted, { TypeScript: 250, Lua: 100 });
  assert.equal(weightLanguagesByAuthorship({ TypeScript: 1000 }, [{ id: 99, weeks: [] }], 7), null);
});

test('buildMetrics atribuye solo commits propios, incluye colaboraciones y no filtra nombres privados', () => {
  const user = { id: 7, login: 'lTomyV', followers: 12, created_at: '2016-05-01T00:00:00Z' };
  const repos = [
    { owner: { login: 'lTomyV' }, name: 'secreto-privado', private: true, fork: false, archived: false, stargazers_count: 0 },
    { owner: { login: 'lTomyV' }, name: 'publico', private: false, fork: false, archived: false, stargazers_count: 9 },
    { owner: { login: 'universidad' }, name: 'proyecto-final', private: false, fork: false, archived: false, stargazers_count: 40 },
    { owner: { login: 'universidad' }, name: 'sin-mis-commits', private: false, fork: false, archived: false, stargazers_count: 5 },
    { owner: { login: 'lTomyV' }, name: 'fork-ajeno', private: false, fork: true, archived: false, stargazers_count: 3 },
    { owner: { login: 'lTomyV' }, name: 'viejo', private: false, fork: false, archived: true, stargazers_count: 2 }
  ];
  const metrics = buildMetrics({
    user,
    repos,
    languageMaps: [{ Python: 800 }, { TypeScript: 200 }, null, null, null, null],
    contributorLists: [
      [{ author: { id: 7, login: 'lTomyV' }, weeks: [{ c: 4, a: 100, d: 20 }] }],
      [{ author: { id: 7, login: 'lTomyV' }, weeks: [{ c: 1, a: 10, d: 2 }] }],
      [
        { author: { id: 7, login: 'lTomyV' }, weeks: [{ c: 30, a: 900, d: 100 }] },
        { author: { id: 99, login: 'otro' }, weeks: [{ c: 50, a: 1500, d: 200 }] }
      ],
      [{ author: { id: 99, login: 'otro' }, weeks: [{ c: 50, a: 1500, d: 200 }] }],
      null,
      null
    ],
    searches: { pullRequests: 1000, issues: 12 },
    now: new Date('2026-12-22T00:00:00Z')
  });

  assert.equal(metrics.repos.total, 3);
  assert.equal(metrics.repos.own, 2);
  assert.equal(metrics.repos.collaborations, 1);
  assert.equal(metrics.repos.analyzed, 4);
  assert.equal(metrics.commits, 35);
  assert.equal(metrics.linesAdded, 1010);
  assert.equal(metrics.linesDeleted, 122);
  assert.equal(metrics.stars, 9);
  assert.equal(metrics.followers, 12);
  assert.equal(metrics.since, 2016);
  assert.equal(metrics.yearsActive, 10);
  assert.equal(metrics.capped.pullRequests, true);
  assert.equal(metrics.capped.issues, false);
  assert.equal(metrics.languages.reduce((sum, l) => sum + l.pct, 0), 100);
  assert.ok(!JSON.stringify(metrics).includes('secreto-privado'));
  assert.ok(!JSON.stringify(metrics).includes('proyecto-final'));
});
