# PB-02 — Exibir produtos de exemplo

**Approved**: 2026-11-27 - user: "Aprovo o planejamento. Implemente o PB-02 seguindo a skill TLC Spec Lean, preservando o PB-01 e realizando os testes e a revisão após a implementação."
**Settled mid-build:** none
**Review:** enviada para revisão independente sem hash; o diretório não é um repositório Git
**Fix pass:** done - testes reforçados para verificar a chamada pendente no hero e a correspondência entre nome, imagem e chamada em cada produto; commit indisponível sem repositório Git

## Problem

O visitante encontra a apresentação da Casa Serena, mas ainda não vê os produtos que a loja oferece como exemplo. O backlog registra o objetivo de “apresentar o catálogo visual ao visitante”; não apresenta evidência de pesquisa com visitantes. Com o item concluído, o visitante poderá conhecer produtos fictícios de artigos para casa e identificar que a ação comercial ainda aguarda definição.

## Shape

A seção reutiliza a página estática, os estilos e a identidade visual existentes do PB-01. As regras que determinam o conteúdo exibido e o estado da ação ficam verificáveis por testes Node.js sobre o HTML entregue, como nos testes atuais.

1. O visitante abre `landing-page/index.html` (exists), que apresenta a seção principal e uma seção semântica com os dados dos produtos de exemplo.
2. `landing-page/index.html` (exists) carrega `landing-page/css/styles.css` (exists) e ilustrações locais de produtos em `landing-page/assets/images/` (exists), apresentando o catálogo responsivo.
3. `landing-page/tests/` (exists) verifica o conteúdo, as imagens e o estado da ação comercial no documento entregue.

```mermaid
flowchart LR
    A[Visitante] -->|1. abre| B[landing-page/index.html]
    B -->|2. carrega estilos| C[landing-page/css/styles.css]
    B -->|2. carrega imagens| D[landing-page/assets/images/]
    E[landing-page/tests/] -->|3. verifica| B
```

**Changes underneath**

| Front | What changes |
| --- | --- |
| domain | A loja de exemplo passa a apresentar produtos fictícios; a chamada comercial continua pendente. |
| stored data | Nada a migrar; o conteúdo de exemplo é estático. |
| readers | Visitantes da página passam a ler o catálogo; a seção principal existente permanece disponível. |

Data: none - não há leitura ou alteração de dados persistidos.

## Surface

None - nothing consumed outside; não há rota nova nem contrato de API.

## Landing

None - conteúdo e ilustrações locais são reversíveis e não introduzem dependência externa, persistência ou contrato de integração.

## Criteria

### S1: Catálogo de exemplo (P1)

O visitante encontra produtos fictícios em uma seção coerente com a apresentação existente.

**Acceptance Criteria**

1. WHEN o visitante abre a página THEN o sistema SHALL apresentar uma seção de produtos com título e introdução.
2. The seção de produtos SHALL identificar os produtos e preços como exemplos fictícios.
3. The seção SHALL apresentar quatro produtos fictícios de artigos para casa.
4. The seção SHALL apresentar cada produto com imagem local ilustrada, nome, descrição curta e preço em reais.
5. The imagem de cada produto SHALL ter alternativa textual que identifique o produto representado.
6. WHEN o visitante consulta a ação associada a um produto THEN o sistema SHALL apresentar uma chamada para esse produto e indicar que o destino comercial está pendente, sem simular compra ou contato concluídos.
7. The página SHALL manter a seção principal existente e sua chamada com destino pendente.
8. The seção SHALL usar estrutura semântica e hierarquia de títulos compatível com a página existente.
9. WHILE a página é exibida a 375 px ou 1440 px de largura THEN o sistema SHALL apresentar os produtos e seus textos legíveis, sem rolagem horizontal da página.
10. The seção SHALL manter a identidade visual existente da Casa Serena, incluindo a paleta natural, a tipografia e o tom acolhedor do PB-01.
11. The conteúdo dos produtos e sua apresentação SHALL estar organizados de modo que seja possível alterar os dados de exemplo sem alterar as regras de estilo, preparando a integração futura.
12. The texto SHALL apresentar contraste mínimo de 4,5:1 em relação ao fundo, ou 3:1 para texto grande.

## Out of scope

| Excluded | Why |
| --- | --- |
| Navegação entre seções, benefícios e rodapé | Tratados em PB-03, PB-04 e PB-06. |
| Destino comercial real, compra e contato | Destino segue pendente e PB-05 trata a chamada comercial. |
| Estado de imagem indisponível e catálogo vazio | PB-07 e PB-08; o catálogo estático contém quatro produtos com imagens locais. |
| Carregamento, erro de API, autenticação e integração | Não há busca remota nesta etapa; PB-20 cobre estados da integração. |
| Banco de dados, painel e publicação | Excluídos da primeira etapa pelo PRD. |

## Assumptions

| Assumption | Chosen default | Rationale | Confirmed? |
| --- | --- | --- | --- |
| Conteúdo do catálogo | Quatro produtos fictícios de artigos para casa, com ilustrações locais e preços ilustrativos | Usuário: “Quatro produtos com ilustrações locais (recomendado)”, em resposta à proposta que incluía preços ilustrativos. | y |
| Larguras de validação | 375 px e 1440 px | Larguras já aprovadas pelo usuário no PB-01. | y |
| Nomes, descrições e preços específicos | Exemplos coerentes com o segmento | Detalhes reversíveis e identificados como fictícios. | n |
| Ação comercial | Chamada identificada como pendente, sem controle que simule uma operação | Segue PB-05 e comportamento existente do PB-01. | n |

**Open questions:** none - all resolved or logged above.

## Sources

- `PRODUCT-BACKLOG.md` — PB-02, PB-05 e itens posteriores.
- `PRD.md` — RF03, requisitos de acessibilidade e escopo da primeira etapa.
- `.specs/features/pb-01/plan.md` e `landing-page/` — decisões anteriores e identidade visual existente.
- `.specs/features/pb-02/request.md` — solicitação do usuário.
