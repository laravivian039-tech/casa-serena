# PB-01 — Apresentar a loja na seção principal

**Approved**: 2026-11-26 - user: "implemente a PB-01"
**Settled mid-build:** none
**Review:** enviada para revisão independente sem hash; o diretório não é um repositório Git
**Fix pass:** done - verificadas as larguras em navegador e calculado o contraste; nenhuma alteração de código necessária; commit indisponível sem repositório Git

## Problem

O visitante ainda não encontra uma apresentação da loja que explique sua proposta. O backlog registra o objetivo de “permitir que o visitante entenda a proposta da loja”, mas não apresenta evidência de pesquisa com visitantes. Ao concluir o item, o visitante poderá conhecer uma proposta de exemplo e identificar que a ação comercial ainda aguarda definição.

## Shape

A implementação reutiliza a proposta de HTML e CSS estáticos do PRD, sem duplicar as funcionalidades previstas nos demais itens. O conteúdo e o estado pendente da chamada serão verificáveis no HTML entregue e em testes acessíveis ao projeto; ainda não há infraestrutura de testes identificada.

1. Visitante abre `landing-page/index.html` (new), que apresenta a seção principal e seu conteúdo de exemplo.
2. `landing-page/css/styles.css` (new) define a apresentação responsiva; `landing-page/assets/images/` (new) fornece a imagem de exemplo local.

```mermaid
flowchart LR
    A[Visitante] -->|1. abre| B[landing-page/index.html]
    B -->|2. carrega| C[landing-page/css/styles.css]
    B -->|2. carrega| D[landing-page/assets/images/]
```

**Changes underneath**

| Front | What changes |
| --- | --- |
| domain | Nenhum termo de domínio existente muda. |
| stored data | Nada a migrar; conteúdo estático de exemplo. |
| readers | O visitante lê a seção principal; não há outros leitores implementados identificados. |

Data: none - nenhum dado persistido é lido ou alterado.

## Surface

None - nothing consumed outside; a página é um documento estático, sem contrato de API novo.

## Landing

None - HTML e CSS estáticos de exemplo não criam esquema persistente, dependência externa ou contrato de integração.

## Criteria

### S1: Apresentação inicial da loja (P1)

O visitante encontra uma apresentação acessível da loja fictícia em celular e computador.

**Acceptance Criteria**

1. WHEN o visitante abre a página THEN o sistema SHALL apresentar uma seção principal com título, texto de apoio e imagem relacionados a uma loja fictícia de artigos para casa.
2. The página SHALL identificar explicitamente como exemplo a loja e o conteúdo fictício apresentado.
3. The imagem principal SHALL ter alternativa textual que descreva seu conteúdo relevante para a apresentação da loja.
4. WHEN o visitante consulta a chamada comercial THEN o sistema SHALL apresentar o convite à ação e indicar que seu destino está pendente, sem simular contato ou compra concluídos.
5. The página SHALL usar HTML semântico para o conteúdo principal e sua hierarquia de títulos.
6. WHILE a página é exibida a 375 px ou 1440 px de largura THEN o sistema SHALL manter título, texto, imagem e chamada legíveis, sem rolagem horizontal da página.
7. WHILE houver um controle interativo na seção THEN o sistema SHALL permitir acesso por teclado e apresentar indicador de foco visível.
8. The página SHALL apresentar texto com contraste mínimo de 4,5:1, ou 3:1 para texto grande, em relação ao fundo.

## Out of scope

| Excluded | Why |
| --- | --- |
| Catálogo, navegação, benefícios e rodapé | São tratados em PB-02, PB-03, PB-04 e PB-06. |
| Destino comercial real e fluxo de compra ou contato | Destino ainda não definido; PB-05 trata a chamada comercial. |
| API, persistência, painel e publicação | Excluídos da primeira etapa pelo PRD. |
| Identidade e conteúdo definitivos | Ainda não foram definidos; esta entrega usa exemplos. |

## Assumptions

| Assumption | Chosen default | Rationale | Confirmed? |
| --- | --- | --- | --- |
| Segmento fictício | Artigos para casa | Usuário: "o que me recomendar", em resposta à recomendação. | y |
| Larguras para validação | 375 px e 1440 px | Usuário: "largura recomendada". | y |
| Nome, texto e imagem específicos | Conteúdo fictício coerente com o segmento | Detalhes reversíveis, identificados como exemplo. | n |

**Open questions:** none - all resolved or logged above.

## Sources

- `PRODUCT-BACKLOG.md` — PB-01 e regra de destino pendente em PB-05.
- `PRD.md` — requisitos RF02, responsividade, acessibilidade e escopo da primeira etapa.


