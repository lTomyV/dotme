#!/usr/bin/env node
/**
 * Genera src/data/github-metrics.json con métricas agregadas de GitHub
 * (propios, privados y colaboraciones). Solo se atribuyen tus commits;
 * ningún nombre de repositorio privado se guarda.
 *
 * Uso:
 *   1. En .env y completá GITHUB_TOKEN con un PAT de solo lectura
 *      (clásico con scope `repo`, o fine-grained con Metadata/Contents/Commits: read).
 *   2. node scripts/github-metrics.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const API = 'https://api.github.com';
const MAX_LANGUAGES = 10;
const SEARCH_CAP = 1000;

export function aggregateLanguages(languageMaps) {
  const totals = new Map();
  for (const map of languageMaps) {
    if (!map || typeof map !== 'object') continue;
    for (const [name, bytes] of Object.entries(map)) {
      if (typeof bytes !== 'number' || bytes <= 0) continue;
      totals.set(name, (totals.get(name) || 0) + bytes);
    }
  }
  const entries = [...totals.entries()].sort((a, b) => b[1] - a[1]);
  const totalBytes = entries.reduce((sum, [, bytes]) => sum + bytes, 0);
  if (!totalBytes) return [];

  const top = entries.slice(0, MAX_LANGUAGES);
  const restBytes = entries.slice(MAX_LANGUAGES).reduce((sum, [, bytes]) => sum + bytes, 0);
  const grouped = restBytes > 0 ? [...top, ['Other', restBytes]] : top;

  // Largest remainder para que los porcentajes sumen exactamente 100.
  const exact = grouped.map(([name, bytes]) => ({
    name,
    pct: Math.floor((bytes / totalBytes) * 100),
    remainder: ((bytes / totalBytes) * 100) % 1
  }));
  let missing = 100 - exact.reduce((sum, x) => sum + x.pct, 0);
  for (const item of [...exact].sort((a, b) => b.remainder - a.remainder)) {
    if (missing <= 0) break;
    item.pct += 1;
    missing -= 1;
  }
  return exact.map(({ name, pct }) => ({ name, pct })).filter((l) => l.pct > 0);
}

function findUserContribution(contributors, userId) {
  return Array.isArray(contributors)
    ? contributors.find(
        (c) =>
          c &&
          (c.author?.id === userId ||
            c.author?.login === userId ||
            c.id === userId ||
            c.login === userId)
      )
    : null;
}

export function sumUserWeeks(contributors, userId) {
  const mine = findUserContribution(contributors, userId);
  if (!mine || !Array.isArray(mine.weeks)) return { commits: 0, added: 0, deleted: 0 };
  return mine.weeks.reduce(
    (acc, w) => ({
      commits: acc.commits + (Number(w.c) || 0),
      added: acc.added + (Number(w.a) || 0),
      deleted: acc.deleted + (Number(w.d) || 0)
    }),
    { commits: 0, added: 0, deleted: 0 }
  );
}

/**
 * GitHub /languages devuelve bytes de todo el repo, no por autor.
 * Ponderamos cada lenguaje por la participación del usuario (líneas añadidas
 * propias / líneas añadidas totales) para no atribuir código de terceros.
 */
export function weightLanguagesByAuthorship(languageMap, contributors, userId) {
  if (!languageMap || !Array.isArray(contributors)) return null;
  const mine = sumUserWeeks(contributors, userId).added;
  const total = contributors.reduce(
    (sum, c) => sum + (Array.isArray(c?.weeks) ? c.weeks.reduce((s, w) => s + (Number(w.a) || 0), 0) : 0),
    0
  );
  const share = total > 0 ? Math.min(1, mine / total) : 0;
  if (share <= 0) return null;
  const weighted = {};
  for (const [name, bytes] of Object.entries(languageMap)) {
    if (typeof bytes === 'number' && bytes > 0) weighted[name] = bytes * share;
  }
  return weighted;
}

export function buildMetrics({ user, repos, languageMaps, contributorLists, searches, now = new Date() }) {
  const originalRepos = repos.filter((r) => !r.fork && !r.archived);
  const authored = repos.map((_, i) => sumUserWeeks(contributorLists[i], user.id));
  const code = authored.reduce(
    (acc, w) => ({
      commits: acc.commits + w.commits,
      added: acc.added + w.added,
      deleted: acc.deleted + w.deleted
    }),
    { commits: 0, added: 0, deleted: 0 }
  );
  const contributed = repos.filter((_, i) => authored[i].commits > 0);
  const ownRepos = contributed.filter((r) => (r.owner ? r.owner.login === user.login : true));
  const ageDays = (now.getTime() - new Date(user.created_at).getTime()) / 86_400_000;
  const prCount = Number(searches?.pullRequests ?? 0);
  const issueCount = Number(searches?.issues ?? 0);

  return {
    generatedAt: now.toISOString().slice(0, 10),
    login: user.login,
    since: new Date(user.created_at).getUTCFullYear(),
    yearsActive: Math.max(1, Math.floor(ageDays / 365.25)),
    repos: {
      total: contributed.length,
      own: ownRepos.length,
      collaborations: contributed.length - ownRepos.length,
      analyzed: originalRepos.length
    },
    commits: code.commits,
    linesAdded: code.added,
    linesDeleted: code.deleted,
    languages: aggregateLanguages(languageMaps),
    stars: ownRepos
      .filter((r) => !r.private && !r.fork)
      .reduce((sum, r) => sum + (Number(r.stargazers_count) || 0), 0),
    followers: Number(user.followers) || 0,
    pullRequests: prCount,
    issues: issueCount,
    capped: {
      pullRequests: prCount >= SEARCH_CAP,
      issues: issueCount >= SEARCH_CAP
    }
  };
}

function readToken() {
  const envPath = path.join(ROOT, '.env');
  if (fs.existsSync(envPath)) {
    process.loadEnvFile(envPath);
  } else {
    throw new Error('No se encontró .env. Copiá .env.example a .env y cargá GITHUB_TOKEN.');
  }
  const token = (process.env.GITHUB_TOKEN || '').trim();
  if (!token) {
    throw new Error('GITHUB_TOKEN está vacío en .env.');
  }
  return token;
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function githubGet(resource, token, { retryOn202 = false } = {}) {
  const url = resource.startsWith('http') ? resource : `${API}${resource}`;
  for (let attempt = 0; attempt < (retryOn202 ? 5 : 1); attempt++) {
    const res = await fetch(url, {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/vnd.github+json',
        'X-GitHub-Api-Version': '2022-11-28',
        'User-Agent': 'dotme-github-metrics'
      }
    });
    if (res.status === 202 && retryOn202) {
      await sleep(1200 * (attempt + 1));
      continue;
    }
    if (res.status === 404 && retryOn202) return null;
    if (res.status === 403 || res.status === 429) {
      if (res.headers.get('x-ratelimit-remaining') === '0') {
        const reset = res.headers.get('x-ratelimit-reset');
        const when = reset ? new Date(Number(reset) * 1000).toISOString() : 'próximamente';
        throw new Error(`Rate limit de GitHub agotado; reintentá después de ${when}.`);
      }
    }
    if (!res.ok) {
      const body = await res.text();
      throw new Error(`GitHub ${res.status} en ${url}: ${body.slice(0, 240)}`);
    }
    const text = await res.text();
    let data = null;
    if (text.trim()) {
      try {
        data = JSON.parse(text);
      } catch {
        throw new Error(`JSON inválido de GitHub ${res.status} en ${url}: ${text.slice(0, 160)}`);
      }
    }
    const link = res.headers.get('link');
    return { data, link };
  }
  return null;
}

async function fetchAllRepos(token) {
  const repos = [];
  for (let page = 1; page <= 20; page++) {
    const { data } = await githubGet(
      `/user/repos?per_page=100&affiliation=owner,collaborator,organization_member&sort=created&direction=desc&page=${page}`,
      token
    );
    if (!Array.isArray(data)) throw new Error('Respuesta inesperada de /user/repos');
    repos.push(...data);
    if (data.length < 100) break;
  }
  return repos;
}

async function mapWithLimit(items, limit, fn) {
  const results = new Array(items.length);
  let cursor = 0;
  await Promise.all(
    Array.from({ length: Math.min(limit, items.length) }, async () => {
      while (cursor < items.length) {
        const i = cursor++;
        results[i] = await fn(items[i], i);
      }
    })
  );
  return results;
}

async function main() {
  const token = readToken();
  const { data: user } = await githubGet('/user', token);
  const repos = await fetchAllRepos(token);
  const analyzed = repos.filter((r) => !r.fork && !r.archived);

  let skipped = 0;
  const results = await mapWithLimit(analyzed, 5, async (repo) => {
    const owner = repo.owner?.login || user.login;
    const base = `/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo.name)}`;
    const [langs, contributors] = await Promise.all([
      githubGet(`${base}/languages`, token, { retryOn202: true }),
      githubGet(`${base}/stats/contributors`, token, { retryOn202: true })
    ]);
    if (!langs || !contributors) skipped++;
    return {
      languages: langs?.data || null,
      contributors: contributors?.data || null
    };
  });

  const [prs, issues] = await Promise.all([
    githubGet(`/search/issues?q=${encodeURIComponent(`author:${user.login} is:pr is:merged`)}&per_page=1`, token),
    githubGet(`/search/issues?q=${encodeURIComponent(`author:${user.login} is:issue`)}&per_page=1`, token)
  ]);

  const metrics = buildMetrics({
    user,
    repos,
    languageMaps: results.map((r) => weightLanguagesByAuthorship(r.languages, r.contributors, user.id)),
    contributorLists: results.map((r) => r.contributors),
    searches: { pullRequests: prs?.data?.total_count, issues: issues?.data?.total_count }
  });

  const out = path.join(ROOT, 'src', 'data', 'github-metrics.json');
  fs.writeFileSync(out, JSON.stringify(metrics, null, 2) + '\n', 'utf8');
  console.log(`Escrito ${path.relative(ROOT, out)}`);
  console.log(
    `repos=${metrics.repos.total} (analizados=${metrics.repos.analyzed}, omitidos por stats=${skipped}) · ` +
    `commits=${metrics.commits} · +${metrics.linesAdded}/-${metrics.linesDeleted} líneas · ` +
    `PRs=${metrics.pullRequests} · issues=${metrics.issues}`
  );
  console.log('lenguajes:', metrics.languages.map((l) => `${l.name} ${l.pct}%`).join(', '));
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((err) => {
    console.error(`Error: ${err.message}`);
    process.exitCode = 1;
  });
}
