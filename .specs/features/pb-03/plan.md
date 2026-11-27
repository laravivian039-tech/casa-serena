# PB-03 — Navegar pelas seções da página

**Approved**: 2026-11-27 - user: "Aprovo o planejamento. Implemente o PB-03 seguindo a skill TLC Spec Lean, preservando o PB-01 e o PB-02 e realizando os testes e a revisão após a implementação."
**Settled mid-build:** none
**Review:** enviada para revisão independente sem hash; o diretório não é um repositório Git
**Fix pass:** done - teste de destinos restringido à seção correspondente; commit indisponível sem repositório Git

## Problem

O visitante encontra a apresentação da Casa Serena e o catálogo de exemplo, mas não dispõe de navegação para chegar diretamente a essas seções. O backlog define como objetivo “permitir que o visitante encontre o catálogo e as demais seções principais”; não apresenta evidência de pesquisa com visitantes. Com o item concluído, o visitante poderá navegar entre as duas seções existentes, inclusive por teclado.

## Shape

A navegação reutiliza a página estática, os títulos com identificadores existentes, a marca de exemplo e os estilos do PB-01 e do PB-02. Os destinos e a disponibilidade dos links serão verificáveis nos testes Node.js do projeto; o funcionamento por teclado e a apresentação serão verificados no navegador.

1. O visitante abre `landing-page/index.html` (exists), que apresenta um cabeçalho com a marca de exemplo e links para os títulos das seções existentes.
2. Ao ativar um link, `landing-page/index.html` (exists) usa o fragmento do título correspondente para apresentar a seção inicial ou o catálogo; `landing-page/css/styles.css` (exists) mantém os links legíveis e o foco visível nas duas larguras.
3. `landing-page/tests/` (exists) verifica a associação dos links aos títulos existentes e a preservação das seções e das chamadas comerciais pendentes.

O teste existente que proíbe links e botões em toda a página será delimitado à chamada comercial do PB-01: a afirmação original, de que ela não cria um link enganoso, continuará protegida, enquanto a nova navegação terá testes próprios.

```mermaid
flowchart LR
    A[Visitante] -->|1. abre| B[landing-page/index.html]
    B -->|2. aplica apresentação| C[landing-page/css/styles.css]
    B -->|2. link leva ao título da seção| B
    D[landing-page/tests/] -->|3. verifica| B
```

**Changes underneath**

| Front | What changes |
| --- | --- |
| domain | Nenhum termo de domínio muda; a marca fictícia já existente passa a integrar o cabeçalho. |
| stored data | Nada a migrar; a página continua estática. |
| readers | O visitante passa a usar a navegação; a apresentação inicial e o catálogo continuam disponíveis. |

Data: none - nenhum dado persistido é lido ou alterado.

## Surface

None - nothing consumed outside; os links locais reutilizam os identificadores dos títulos existentes e não adicionam rota nem API.

## Landing

None - não há novo esquema persistente, dependência externa ou contrato de integração; os fragmentos reutilizam identificadores já presentes na página.

## Criteria

### S1: Navegação para as seções existentes (P1)

O visitante encontra a marca e pode navegar diretamente entre a apresentação inicial e o catálogo.

**Acceptance Criteria**

1. WHEN o visitante abre a página THEN o sistema SHALL apresentar um cabeçalho com o nome Casa Serena identificado como loja de exemplo e uma região de navegação semântica.
2. The navegação SHALL apresentar os links “Início” e “Produtos”, nessa ordem, sempre visíveis em celular e computador.
3. WHEN o visitante ativa “Início” THEN o sistema SHALL navegar para o título da apresentação inicial existente, usando o identificador `hero-title`.
4. WHEN o visitante ativa “Produtos” THEN o sistema SHALL navegar para o título do catálogo existente, usando o identificador `products-title`.
5. WHEN o visitante usa Tab e Enter THEN o sistema SHALL permitir alcançar e ativar cada link de navegação, com indicador de foco visível em cada link.
6. WHILE a página é exibida a 375 px ou 1440 px de largura THEN o sistema SHALL manter a navegação e as seções legíveis e utilizáveis sem rolagem horizontal da página.
7. The navegação SHALL manter a paleta natural, a tipografia e o tom visual da Casa Serena já estabelecidos no PB-01 e PB-02.
8. The texto da navegação SHALL apresentar contraste mínimo de 4,5:1 em relação ao fundo, ou 3:1 para texto grande.
9. The página SHALL preservar o conteúdo e a identificação fictícia da apresentação e dos quatro produtos, inclusive suas imagens e alternativas textuais.
10. The página SHALL manter as chamadas comerciais da apresentação e dos produtos identificadas como pendentes, sem simular compra ou contato.
11. The página SHALL apresentar a marca de exemplo no cabeçalho sem duplicar a marca atualmente exibida na apresentação inicial.

## Out of scope

| Excluded | Why |
| --- | --- |
| Links para diferenciais, rodapé e outras seções ainda inexistentes | O usuário escolheu adicionar essas opções quando as seções estiverem disponíveis; PB-04 e PB-06 tratam seu conteúdo. |
| Menu recolhível | O usuário escolheu links sempre visíveis no celular. |
| Destino comercial real, compra ou contato | A decisão comercial continua pendente e PB-05 trata a chamada comercial. |
| API, persistência, painel e publicação | Excluídos da primeira etapa pelo PRD. |

## Assumptions

| Assumption | Chosen default | Rationale | Confirmed? |
| --- | --- | --- | --- |
| Seções na navegação | Início e Produtos; demais seções quando existirem | Usuário: “Início e Produtos, acrescentando as demais quando existirem (recomendado)”. | y |
| Navegação no celular | Links sempre visíveis, sem menu recolhível | Usuário: “Links sempre visíveis, sem menu recolhível (recomendado)”. | y |
| Larguras de validação | 375 px e 1440 px | Larguras já aprovadas pelo usuário no PB-01 e reutilizadas no PB-02. | y |
| Marca no cabeçalho | Transferir a marca de exemplo já existente para o cabeçalho, preservando seu texto | Evita duplicação e atende ao PB-03. | n |

**Open questions:** none - all resolved or logged above.

## Sources

- `PRODUCT-BACKLOG.md` — PB-03, dependências e itens posteriores.
- `PRD.md` — RF01, RF04, acessibilidade e escopo da primeira etapa.
- `.specs/features/pb-01/plan.md`, `.specs/features/pb-02/plan.md` e `landing-page/` — decisões anteriores, seções existentes e identidade visual.
- `.specs/features/pb-03/request.md` — solicitação do usuário.
