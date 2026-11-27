const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const section = html.match(/<section class="products"[\s\S]*?<\/section>/)?.[0] || '';
const cards = [...section.matchAll(/<article class="product">([\s\S]*?)<\/article>/g)].map(match => match[1]);

test('catálogo semântico apresenta título, introdução e identifica produtos e preços como fictícios', () => {
  assert.match(section, /aria-labelledby="products-title"/);
  assert.match(section, /<h2 id="products-title">[^<]+<\/h2>/);
  assert.match(section, /<\/h2>\s*<p>[^<]+<\/p>/);
  assert.match(section, /produtos e preços fictícios/i);
  assert.match(section, /<ul class="products__grid">/);
  assert.equal(cards.length, 4);
});

test('cada produto apresenta imagem local identificada, nome, descrição, preço e ação pendente', () => {
  const expected = [/vaso/i, /almofada/i, /manta/i, /caneca/i];
  cards.forEach((card, index) => {
    const image = card.match(/<img src="(assets\/images\/[^" ]+\.svg)" alt="([^"]+)">/);
    assert.ok(image, 'imagem local e alternativa são obrigatórias');
    assert.ok(fs.existsSync(path.join(root, image[1])));
    assert.match(image[2], expected[index]);
    assert.match(card, /<h3>[^<]+<\/h3>\s*<p>[^<]+<\/p>/);
    assert.match(card.match(/<h3>([^<]+)<\/h3>/)[1], expected[index]);
    assert.match(card, /R\$\s*\d+,\d{2}/);
    assert.match(card.match(/<p class="product__action">([^<]+)/)?.[1] || '', expected[index]);
    assert.match(card, /conheça/i);
    assert.match(card, /destino comercial pendente de definição/i);
    assert.doesNotMatch(card, /<(?:a|button)\b/i);
  });
});
