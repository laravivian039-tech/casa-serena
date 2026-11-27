# Review — PB-02

**Verdict:** ajustes necessários nos testes de regressão; não encontrei falha funcional comprovada no catálogo apresentado.

## Findings

1. **A preservação da chamada pendente do PB-01 pode regredir sem falha de teste (critério 7).** Em `landing-page/tests/hero.test.cjs`, o teste procura “destino comercial pendente de definição” no documento inteiro. Como os quatro cards agora contêm essa frase, removê-la da seção `.hero` deixa o teste verde. O teste deve verificar o estado no próprio hero sem depender do catálogo.
2. **A correspondência entre nome, alternativa e chamada do produto não está protegida (critérios 4–6).** Em `landing-page/tests/products.test.cjs`, os nomes precisam apenas ser não vazios, enquanto a alternativa é verificada por uma lista fixa conforme a posição e a chamada precisa apenas conter “conheça”. Trocar o nome ou a chamada de um card por outro produto mantém os testes verdes, embora a imagem e a ação deixem de corresponder ao produto apresentado. É necessário verificar a correspondência dos elementos dentro de cada card.

## Evidence and coverage

- A solicitação foi registrada literalmente, o plano contém a aprovação explícita e a seção anterior continua no HTML. A seção nova apresenta quatro produtos fictícios, com preços e ações pendentes, sem link ou botão de compra.
- Executei `node --test landing-page/tests/*.test.cjs`: cinco testes passaram. Li ambos os arquivos de teste: os critérios 1–3 têm verificações para título, introdução, identificação de exemplos e quantidade; os critérios 4–6 são parcialmente cobertos, com a lacuna acima; o critério 7 tem a lacuna acima; o critério 8 é parcialmente coberto por `section`, `h2`, lista e `h3`. Os critérios visuais 9, 10 e 12 e a separação de conteúdo e apresentação do critério 11 não têm teste automatizado.
- Examinei as capturas integrais já produzidas pelo implementador nas larguras de 375 e 1440 px: a apresentação é coerente com o PB-01 e o texto aparece legível. Não há captura de design vinculante no plano para comparação. Não abri outra sessão de navegador nesta revisão; portanto, a inspeção visual independente se limita às capturas existentes e não verifica novamente a ausência de rolagem horizontal. O implementador deve manter sua verificação em navegador para esse critério.
- As cores declaradas para textos `#29382d` e `#46554a` sobre `#f4f0e7` apresentam contrastes calculados de 10,88:1 e 6,94:1; o branco sobre `#344a39` apresenta 9,61:1. Os conteúdos dos cards estão em HTML e as regras de apresentação em CSS.
- Nenhuma alteração foi feita no código ou nos dados da aplicação. Não há repositório Git disponível para comparar commits.
