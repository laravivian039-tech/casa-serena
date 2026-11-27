# PB-04 — Apresentar diferenciais da loja

**Approved**: 2026-11-27 - user: "Aprovo o planejamento do PB-04."
**Settled mid-build:** none
**Review:** sent at 1c67cc3
**Fix pass:** done - teste conta todos os itens da lista para impedir que um quarto diferencial passe despercebido.

## Problem

O visitante encontra a apresentação e os produtos fictícios da Casa Serena, mas não encontra uma área dedicada aos diferenciais da loja. O backlog define o objetivo de “ajudar o visitante a conhecer benefícios ou diferenciais”; não apresenta evidência de pesquisa com visitantes. Ao concluir o item, o visitante poderá conhecer três diferenciais fictícios e chegar à seção pela navegação.

## Shape

A seção reutiliza a página estática, os estilos e a identidade visual de PB-01 a PB-03. O conteúdo e os destinos da navegação serão verificados nos testes Node.js existentes, e a apresentação e o uso por teclado serão verificados em navegador.

1. O visitante abre `landing-page/index.html` (exists), que apresenta a nova seção semântica e o link de navegação para ela.
2. `landing-page/css/styles.css` (exists) apresenta a seção em celular e computador e mantém a identidade visual existente.
3. `landing-page/tests/` (exists) verifica o conteúdo, a identificação fictícia e o destino da navegação; o teste que exige exatamente os dois links anteriores será atualizado para refletir a inclusão da nova seção, mantendo a verificação dos links existentes.

```mermaid
flowchart LR
    A[Visitante] -->|1. abre| B[landing-page/index.html]
    B -->|2. carrega| C[landing-page/css/styles.css]
    D[landing-page/tests/] -->|3. verifica| B
```

**Changes underneath**

| Front | What changes |
| --- | --- |
| domain | Três diferenciais fictícios passam a ser apresentados; os demais conteúdos mantêm seu significado. |
| stored data | Nada a migrar; a página permanece estática. |
| readers | Visitantes podem ler os diferenciais e acessá-los pela navegação, preservando apresentação e catálogo. |

Data: none - nenhum dado persistido é lido ou alterado.

## Surface

None - nothing consumed outside; o novo fragmento de navegação pertence à página estática e não adiciona API.

## Landing

None - conteúdo estático, estilos e link de fragmento não criam esquema persistente, dependência externa ou contrato de integração.

## Criteria

### S1: Diferenciais fictícios acessíveis (P1)

O visitante encontra três diferenciais identificados como exemplos e pode acessá-los pela navegação.

**Acceptance Criteria**

1. WHEN o visitante abre a página THEN o sistema SHALL apresentar uma seção semântica de diferenciais com título e três itens.
2. The seção SHALL apresentar, nessa ordem, “Qualidade e conforto”, “Design acolhedor” e “Variedade de produtos”, cada um com texto explicativo curto.
3. The seção SHALL identificar seus diferenciais como conteúdo fictício de exemplo.
4. WHEN o visitante ativa o link “Diferenciais” na navegação THEN o sistema SHALL navegar até o título da seção de diferenciais.
5. WHEN o visitante usa Tab e Enter THEN o sistema SHALL permitir alcançar e ativar “Diferenciais”, com foco visível.
6. WHILE a página é exibida a 375 px ou 1440 px de largura THEN o sistema SHALL manter os diferenciais e a navegação legíveis e utilizáveis sem rolagem horizontal da página.
7. The seção SHALL manter a paleta natural, a tipografia e o tom visual existentes da Casa Serena.
8. The texto da seção SHALL ter contraste mínimo de 4,5:1 com o fundo, ou 3:1 para texto grande.
9. The página SHALL preservar os conteúdos, imagens, alternativas textuais e identificação fictícia da apresentação e dos quatro produtos existentes.
10. The página SHALL preservar os links “Início” e “Produtos” e suas funcionalidades e manter as chamadas comerciais identificadas como pendentes.

## Out of scope

| Excluded | Why |
| --- | --- |
| Destino comercial real e nova chamada comercial | O destino segue pendente; PB-05 trata a chamada comercial. |
| Rodapé, estados do catálogo, API, persistência e painel | Os itens posteriores do backlog tratam esses assuntos. |

## Assumptions

| Assumption | Chosen default | Rationale | Confirmed? |
| --- | --- | --- | --- |
| Diferenciais | Qualidade e conforto; Design acolhedor; Variedade de produtos | Usuário: “Para o PB-04, utilize três diferenciais fictícios: Qualidade e conforto, Design acolhedor e Variedade de produtos.” | y |
| Navegação | Acrescentar link para a seção quando existir | Decisão anterior registrada no plano PB-03: “Início e Produtos, acrescentando as demais quando existirem (recomendado)”. | y |
| Larguras | 375 px e 1440 px | Já aprovadas no PB-01 e reutilizadas nos planos PB-02 e PB-03. | y |
| Textos explicativos | Textos curtos, coerentes com os nomes escolhidos e claramente fictícios | Redação reversível sujeita à identidade e ao escopo definidos. | n |

**Open questions:** none - repositório original não localizado na busca realizada; usuário autorizou novo histórico local caso não exista origem a recuperar.

## Sources

- `PRODUCT-BACKLOG.md` — PB-04 e itens posteriores.
- `PRD.md` — diferenciais, acessibilidade e escopo da primeira etapa.
- `.specs/features/pb-01/plan.md`, `.specs/features/pb-02/plan.md`, `.specs/features/pb-03/plan.md` e `landing-page/` — decisões anteriores e identidade visual.
- `.specs/features/pb-04/request.md` — solicitação e escolha dos diferenciais.
