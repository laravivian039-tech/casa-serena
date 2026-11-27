# Review — PB-04

**Verdict:** ajuste necessário no teste da quantidade de diferenciais; não encontrei falha funcional comprovada no conteúdo implementado.

## Finding

O teste de `landing-page/tests/benefits.test.cjs` conta apenas os itens que correspondem à expressão regular de título e parágrafo. Um quarto `<li>` com outra estrutura, por exemplo `<li>Outro diferencial</li>`, não entraria nessa contagem: o teste continuaria passando apesar de a seção apresentar mais de três itens, contrariando o critério 1. O teste precisa verificar também a quantidade total de itens da lista de diferenciais.

## Evidence and coverage

O pedido completo abrange PB-04 a PB-21; esta revisão cobre o PB-04, de acordo com seu plano aprovado, e não considera os itens posteriores como concluídos. A autorização posterior para criar o repositório e o commit inicial consta na conversa; o histórico local contém o estado inicial `8a0c288` e a implementação `1c67cc3`. O diff preserva o conteúdo anterior e adiciona os três diferenciais escolhidos, identificados como fictícios, e o link para a seção.

Executei `node --test landing-page/tests/*.test.cjs`: oito testes passaram. Os critérios 1 a 3 têm cobertura do conteúdo e estrutura, ressalvada a contagem do item extra acima. O critério 4 é coberto pelos testes do link e do identificador único. Os testes existentes verificam partes dos critérios 9 e 10, incluindo imagens, alternativas, chamadas pendentes e destinos de navegação; uma comparação do diff também confirma que os conteúdos anteriores não foram alterados. Os critérios 5 a 8 não são comprovados pelos testes automatizados de HTML.

A inspeção dos estilos mostra texto `#29382d` sobre `#e4ddcf` com contraste aproximado de 9,15:1 e texto `#46554a` sobre o mesmo fundo com 5,85:1. Os estilos reutilizam a família tipográfica e a paleta da página. Não há capturas de design vinculantes no plano.

Não consegui abrir o navegador nesta revisão independente: a solicitação para executar o Chrome foi interrompida. Portanto, não verifiquei pessoalmente a apresentação em 375 px e 1440 px, o foco e a ativação por teclado; essas verificações permanecem uma limitação da revisão, independentemente da execução relatada pelo implementador.
