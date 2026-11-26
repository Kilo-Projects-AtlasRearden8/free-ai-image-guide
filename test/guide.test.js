import test from 'node:test';
import assert from 'node:assert';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, resolve, dirname, extname } from 'node:path';

const root = process.cwd();
const docsDir = join(root, 'docs');
const siteDir = join(root, 'site');

function read(name) {
  return readFileSync(name.startsWith('/') ? name : join(root, name), 'utf8');
}

function wordCount(text) {
  return text.split(/\s+/).filter((t) => /[A-Za-z0-9]/.test(t)).length;
}

function mdLinks(text) {
  const links = [];
  const re = /!?\[[^\]]*\]\(([^)]+)\)/g;
  let m;
  while ((m = re.exec(text)) !== null) links.push(m[1]);
  return links;
}

function hrefLinks(text) {
  const links = [];
  const re = /href="([^"]+)"/g;
  let m;
  while ((m = re.exec(text)) !== null) links.push(m[1]);
  return links;
}

function localTarget(fromDir, link) {
  if (/^https?:\/\//i.test(link) || /^mailto:/i.test(link) || link.startsWith('#')) return null;
  const target = resolve(fromDir, link);
  return target;
}

test('LICENSE exists with MIT license and exact copyright line', () => {
  assert.ok(existsSync(join(root, 'LICENSE')), 'LICENSE file is missing');
  const license = read('LICENSE');
  assert.ok(/^MIT License/m.test(license), 'LICENSE is not an MIT License');
  assert.ok(license.includes('Copyright (c) 2026 Asdale Dynamics, LLC'), 'LICENSE missing exact copyright line');
});

test('README exists, has Usage section with copy-paste commands, and credits Asdale Dynamics, LLC', () => {
  assert.ok(existsSync(join(root, 'README.md')), 'README.md is missing');
  const readme = read('README.md');
  assert.ok(/^#+\s*Usage$/m.test(readme), 'README missing a Usage section heading');
  assert.ok(readme.includes('npm install'), 'README missing copy-paste install command');
  assert.ok(readme.includes('npm test'), 'README missing copy-paste test command');
  assert.ok(readme.includes('site/index.html'), 'README missing copy-paste open command');
  assert.ok(readme.includes('Asdale Dynamics, LLC'), 'README does not credit Asdale Dynamics, LLC');
});

test('there are at least 3 real guide docs with 3000+ combined words', () => {
  assert.ok(existsSync(docsDir), 'docs directory is missing');
  const docs = readdirSync(docsDir).filter((f) => f.endsWith('.md'));
  assert.ok(docs.length >= 3, `expected at least 3 docs, found ${docs.length}`);
  let total = 0;
  for (const f of docs) total += wordCount(read(join('docs', f)));
  assert.ok(total >= 3000, `docs have only ${total} words, need at least 3000`);
});

test('docs contain no stubs, TODOs, or placeholder content', () => {
  const docs = readdirSync(docsDir).filter((f) => f.endsWith('.md'));
  for (const f of docs) {
    const text = read(join('docs', f));
    assert.ok(!/\b(todo|fixme|xxx)\b/i.test(text), `${f} contains a TODO/FIXME/XXX`);
    assert.ok(!/placeholder/i.test(text), `${f} contains placeholder text`);
    assert.ok(!/lorem\s*ipsum/i.test(text), `${f} contains lorem ipsum`);
    assert.ok(!/\bstub\b/i.test(text), `${f} contains a stub marker`);
  }
});

test('README and site files contain no stubs, TODOs, or placeholder content', () => {
  const files = ['README.md', 'LICENSE', 'package.json', 'test/guide.test.js'];
  const html = readdirSync(siteDir).filter((f) => f.endsWith('.html')).map((f) => join('site', f));
  for (const f of [...files, ...html]) {
    if (f === 'test/guide.test.js') continue;
    const text = read(f);
    assert.ok(!/\b(todo|fixme|xxx)\b/i.test(text), `${f} contains a TODO/FIXME/XXX`);
    assert.ok(!/placeholder/i.test(text), `${f} contains placeholder text`);
    assert.ok(!/lorem\s*ipsum/i.test(text), `${f} contains lorem ipsum`);
  }
});

test('no API keys or secrets in tracked files', () => {
  const files = [];
  function walk(dir) {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const full = join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (entry.isFile()) files.push(full);
    }
  }
  walk(root);
  const secretRe = /sk-[A-Za-z0-9]{20,}|AKIA[0-9A-Z]{16}/;
  for (const f of files) {
    const rel = f.slice(root.length + 1);
    if (rel === 'package-lock.json') continue;
    const text = read(f);
    assert.ok(!secretRe.test(text), `${rel} contains a possible API key or secret`);
  }
});

test('local links inside docs resolve to existing files', () => {
  const docs = readdirSync(docsDir).filter((f) => f.endsWith('.md'));
  for (const f of docs) {
    const text = read(join('docs', f));
    const base = join(docsDir, f);
    for (const link of mdLinks(text)) {
      const target = localTarget(dirname(base), link);
      if (target === null) continue;
      assert.ok(existsSync(target), `broken link in docs/${f}: ${link}`);
    }
  }
});

test('site HTML pages exist', () => {
  for (const f of ['index.html', 'generators.html', 'prompts.html', 'rights.html', 'worksheet.html']) {
    assert.ok(existsSync(join(siteDir, f)), `site/${f} is missing`);
  }
});

test('site internal links resolve to existing files', () => {
  const html = readdirSync(siteDir).filter((f) => f.endsWith('.html'));
  for (const f of html) {
    const text = read(join(siteDir, f));
    for (const link of hrefLinks(text)) {
      const target = localTarget(siteDir, link);
      if (target === null) continue;
      assert.ok(existsSync(target), `broken link in site/${f}: ${link}`);
    }
  }
});
