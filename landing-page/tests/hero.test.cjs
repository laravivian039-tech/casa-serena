const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');

test('apresenta a loja fictícia e sua proposta em conteúdo semântico', () => {
  assert.match(html, /<html lang="pt-BR">/);
  assert.match(html, /<main>[\s\S]*<section\b/);
  assert.match(html, /<h1\b[^>]*>[^<]+<\/h1>/);
  assert.match(html, /loja e seu conteúdo são fictícios/i);
  assert.match(html, /peças para a casa/i);
});

test('imagem local tem alternativa textual descritiva', () => {
  const image = html.match(/<img\s+src="([^"]+)"\s+alt="([^"]+)"/);
  assert.ok(image);
  assert.match(image[2], /sala.*poltrona.*planta/i);
  assert.ok(fs.existsSync(path.join(root, image[1])));
});

test('chamada informa destino pendente sem criar link enganoso', () => {
  const hero = html.match(/<section class="hero"[\s\S]*?<\/section>/)?.[0] || '';
  assert.match(hero, /conheça nossas peças/i);
  assert.match(hero, /destino comercial pendente de definição/i);
  assert.doesNotMatch(hero, /<(?:a|button)\b/i);
});
