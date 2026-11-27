const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');

test('cabeçalho apresenta marca de exemplo uma vez e navegação semântica', () => {
  const header = html.match(/<header class="site-header">([\s\S]*?)<\/header>/)?.[1] || '';
  assert.match(header, /CASA SERENA\s*<span>· loja de exemplo<\/span>/);
  assert.equal((html.match(/CASA SERENA/g) || []).length, 1);
  assert.match(header, /<nav\b[^>]*aria-label="Navegação principal"/);
  const nav = header.match(/<nav\b[^>]*>([\s\S]*?)<\/nav>/)?.[1] || '';
  const links = [...nav.matchAll(/<a\s+href="([^"]+)">([^<]+)<\/a>/g)].map(m => [m[1], m[2]]);
  assert.deepEqual(links, [['#hero-title', 'Início'], ['#products-title', 'Produtos'], ['#benefits-title', 'Diferenciais'], ['#contact-title', 'Contato']]);
});

test('cada link leva ao título da seção correspondente', () => {
  const hero = html.match(/<section class="hero"[\s\S]*?<\/section>/)?.[0] || '';
  const products = html.match(/<section class="products"[\s\S]*?<\/section>/)?.[0] || '';
  assert.match(hero, /<h1 id="hero-title">/);
  assert.match(products, /<h2 id="products-title">/);
  const benefits = html.match(/<section class="benefits"[\s\S]*?<\/section>/)?.[0] || '';
  assert.match(benefits, /<h2 id="benefits-title">/);
  const footer = html.match(/<footer\b[\s\S]*?<\/footer>/)?.[0] || '';
  assert.match(footer, /<h2 id="contact-title">/);
  for (const id of ['hero-title', 'products-title', 'benefits-title', 'contact-title']) {
    assert.equal((html.match(new RegExp(`id="${id}"`, 'g')) || []).length, 1);
  }
});
