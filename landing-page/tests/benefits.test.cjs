const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

test('apresenta três diferenciais fictícios com descrição', () => {
  const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
  const section = html.match(/<section class="benefits" aria-labelledby="benefits-title">([\s\S]*?)<\/section>/)?.[1] || '';
  assert.match(section, /<h2 id="benefits-title">[^<]+<\/h2>/);
  assert.match(section, /diferenciais são fictícios e apresentados apenas como exemplo/i);
  const list = section.match(/<ul class="benefits__list">([\s\S]*?)<\/ul>/)?.[1] || '';
  assert.equal((list.match(/<li\b/g) || []).length, 3);
  const items = [...section.matchAll(/<li>\s*<h3>([^<]+)<\/h3>\s*<p>([^<]+)<\/p>\s*<\/li>/g)];
  assert.deepEqual(items.map(item => item[1]), ['Qualidade e conforto', 'Design acolhedor', 'Variedade de produtos']);
  assert.ok(items.every(item => item[2].trim().length > 0));
});
