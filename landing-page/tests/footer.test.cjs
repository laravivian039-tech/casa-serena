const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

test('rodapé apresenta informações fictícias e canais pendentes', () => {
  const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
  const footer = html.match(/<footer\b[^>]*aria-labelledby="contact-title"[^>]*>([\s\S]*?)<\/footer>/)?.[1] || '';
  assert.match(footer, /<h2 id="contact-title">Casa Serena<\/h2>/);
  assert.match(footer, /loja de exemplo/i);
  assert.match(footer, /informações e canais fictícios/i);
  const items = [...footer.matchAll(/<li>([^<]+)<\/li>/g)].map(match => match[1]);
  assert.deepEqual(items, ['E-mail: destino pendente de definição.', 'Instagram: destino pendente de definição.']);
  assert.doesNotMatch(footer, /<a\b|\bmailto:|https?:\/\//i);
});
