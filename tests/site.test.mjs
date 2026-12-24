import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import test from 'node:test';

const site = process.env.SITE_DIR || '_site';
const home = await readFile(join(site, 'index.html'), 'utf8');

test('product navigation and both Get Themerr links reach sections on the landing page', () => {
  const ids = new Set([...home.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]));
  const targets = [...home.matchAll(/href="\/?#([^"]+)"/g)].map(match => match[1]);
  for (const target of targets) assert.ok(ids.has(target), 'Missing section ' + target);
  assert.ok(targets.includes('features'));
  assert.ok(targets.includes('how-it-works'));
  assert.equal(targets.filter(target => target === 'get-themerr').length, 2);
  assert.ok(home.includes('href="https://themerr.lizardbyte.dev/ThemerrDB/"'));
});

test('the landing page and 404 load the published Themerr branding', async () => {
  const missing = await readFile(join(site, '404.html'), 'utf8');
  for (const asset of ['themerr-icon.png', 'themerr-brand.css']) {
    const path = 'assets/' + asset;
    await access(join(site, path));
    for (const page of [home, missing]) assert.ok(page.includes('/' + path), 'Missing ' + path);
  }
});
