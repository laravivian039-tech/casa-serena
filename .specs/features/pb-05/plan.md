# PB-05 — Apresentar chamada comercial

**Approved**: 2026-11-27 - user: "Aprovo o planejamento do PB-05. Implemente conforme o plano, preservando as funcionalidades anteriores, realizando os testes, a revisão independente e o commit correspondente."
**Settled mid-build:** none
**Review:** sent at ef0a4cc
**Fix pass:** done - nenhuma alteração necessária; revisão não identificou falha funcional.

## Problem

O visitante encontra a apresentação e o catálogo, mas ainda não há uma chamada comercial independente e utilizável por teclado para conhecer os produtos. O backlog prevê “orientar o visitante para conhecer produtos ou entrar em contato”; não apresenta pesquisa com visitantes. Com o item concluído, o visitante poderá chegar ao catálogo por uma chamada explícita e continuará informado de que o contato comercial está pendente.

## Shape

A chamada reutiliza a página estática, a identidade visual e o destino de produtos já existente. Os testes Node.js verificam o destino e o conteúdo das chamadas; o navegador verifica o foco, a ativação e a apresentação.

1. O visitante abre `landing-page/index.html` (exists), que apresenta a chamada para produtos e mantém identificadas as ações comerciais sem destino.
2. Ao ativar a chamada, `landing-page/index.html` (exists) navega ao título existente do catálogo; `landing-page/css/styles.css` (exists) define apresentação e foco visível.
3. `landing-page/tests/` (exists) verifica o link, seu destino e a preservação das chamadas pendentes.

```mermaid
flowchart LR
    A[Visitante] -->|1. abre| B[landing-page/index.html]
    B -->|2. aplica apresentação| C[landing-page/css/styles.css]
    B -->|2. navega ao catálogo| B
    D[landing-page/tests/] -->|3. verifica| B
```

**Changes underneath**

| Front | What changes |
| --- | --- |
| domain | A visita ao catálogo passa a ter uma chamada dedicada; canais comerciais continuam pendentes. |
| stored data | Nada a migrar; conteúdo estático. |
| readers | Visitantes acessam o catálogo pela chamada e continuam lendo a apresentação, os produtos e os diferenciais. |

Data: none - não há dados persistidos.

## Surface

None - nothing consumed outside; o link reutiliza o fragmento existente do catálogo e não altera API.

## Landing

None - não há persistência, dependência externa ou novo contrato de integração.

## Criteria

### S1: Chamada para conhecer os produtos (P1)

O visitante pode acessar os produtos por uma chamada identificável, enquanto o contato comercial permanece pendente.

**Acceptance Criteria**

1. WHEN o visitante abre a página THEN o sistema SHALL apresentar uma chamada dedicada para conhecer os produtos, com texto que comunica essa ação.
2. WHEN o visitante ativa a chamada para conhecer os produtos THEN o sistema SHALL navegar ao título do catálogo existente, `products-title`.
3. WHEN o visitante usa Tab e Enter THEN o sistema SHALL permitir alcançar e ativar essa chamada e apresentar foco visível.
4. The chamada da apresentação inicial SHALL continuar identificando o destino comercial como pendente e sem simular compra ou contato.
5. The ação de cada um dos quatro produtos fictícios SHALL continuar identificando o destino comercial como pendente e sem simular compra ou contato.
6. WHILE a página é exibida a 375 px ou 1440 px de largura THEN o sistema SHALL manter a chamada legível e utilizável sem rolagem horizontal da página.
7. The chamada SHALL manter a paleta e a tipografia da Casa Serena e contraste de texto de pelo menos 4,5:1, ou 3:1 para texto grande.
8. The página SHALL preservar a apresentação, os quatro produtos, os diferenciais e seus links de navegação existentes.

## Out of scope

| Excluded | Why |
| --- | --- |
| Canal real de contato ou compra | O destino comercial continua pendente de definição. |
| Rodapé, API e painel | Tratados pelos itens posteriores do backlog. |

## Assumptions

| Assumption | Chosen default | Rationale | Confirmed? |
| --- | --- | --- | --- |
| Chamada enquanto não há canal comercial real | Nova chamada para a seção de produtos; ações comerciais existentes nos produtos seguem identificadas como pendentes | Usuário: “Usar chamada para produtos e manter contato pendente”, em resposta à proposta de uma nova chamada acessível por teclado. | y |
| Larguras | 375 px e 1440 px | Aprovadas anteriormente no PB-01 e reutilizadas nas funcionalidades seguintes. | y |

**Open questions:** none - decisões de produto resolvidas acima.

## Sources

- `PRODUCT-BACKLOG.md` — PB-05 e ações dos produtos.
- `PRD.md` — RF02, RF05, destino pendente e requisitos de acessibilidade.
- `.specs/features/pb-01/plan.md`, `.specs/features/pb-02/plan.md`, `.specs/features/pb-03/plan.md`, `.specs/features/pb-04/plan.md` e `landing-page/` — decisões anteriores e identidade visual.
- `.specs/features/pb-05/request.md` — solicitação do usuário.
