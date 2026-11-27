const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

test('a chamada dedicada leva ao catálogo existente', () => {
  const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
  const section = html.match(/<section class="catalog-invitation"[\s\S]*?<\/section>/)?.[0] || '';
  assert.match(section, /<a href="#products-title">Conheça os produtos\b/i);
  assert.match(html, /<section class="products"[\s\S]*?<h2 id="products-title">/);
  assert.equal((html.match(/id="products-title"/g) || []).length, 1);
});
