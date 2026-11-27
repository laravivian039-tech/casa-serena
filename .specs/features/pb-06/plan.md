# PB-06 — Exibir informações institucionais no rodapé

**Approved**: 2026-11-27 - user: "Aprovo o planejamento do PB-06. Implemente conforme o plano, preservando as funcionalidades anteriores, realizando os testes, a revisão independente e o commit correspondente. Continue com os demais PBs até o PB-21, seguindo a skill TLC Spec Lean."
**Settled mid-build:** none
**Review:** sent at f0b25c6
**Fix pass:** done - nenhuma alteração necessária; revisão não identificou falha funcional.

## Problem

O visitante encontra a apresentação, os produtos e os diferenciais, mas não encontra informações institucionais ou canais de contato no rodapé. O backlog define o objetivo de “permitir que o visitante encontre informações sobre a loja e canais de contato”; não apresenta pesquisa com visitantes. Ao concluir o item, o visitante poderá encontrar informações fictícias sobre a Casa Serena e identificar os canais ainda pendentes.

## Shape

O rodapé reutiliza o HTML, os estilos e a navegação estáticos, mantendo a identidade da Casa Serena. Os testes Node.js verificam o conteúdo e os destinos, e o navegador verifica acessibilidade por teclado e apresentação.

1. O visitante abre `landing-page/index.html` (exists), que apresenta rodapé semântico com marca, informação institucional de exemplo e canais sem destino identificados como pendentes.
2. Ao ativar o link de navegação para o rodapé, `landing-page/index.html` (exists) navega ao título institucional; `landing-page/css/styles.css` (exists) apresenta o conteúdo e o foco visível.
3. `landing-page/tests/` (exists) verifica o rodapé, o caráter fictício e pendente dos canais, o novo link e seus destinos, preservando a verificação dos links existentes.

```mermaid
flowchart LR
    A[Visitante] -->|1. abre| B[landing-page/index.html]
    B -->|2. carrega| C[landing-page/css/styles.css]
    B -->|2. navega ao rodapé| B
    D[landing-page/tests/] -->|3. verifica| B
```

**Changes underneath**

| Front | What changes |
| --- | --- |
| domain | Informações institucionais fictícias e canais sem destino passam a ser exibidos no rodapé. |
| stored data | Nada a migrar; conteúdo estático. |
| readers | Visitantes acessam o rodapé pela navegação; conteúdo anterior permanece disponível. |

Data: none - não há dados persistidos.

## Surface

None - nothing consumed outside; o fragmento pertence à página estática, sem nova API.

## Landing

None - o rodapé estático e o fragmento não criam persistência, dependência externa ou contrato de integração.

## Criteria

### S1: Rodapé institucional e contatos pendentes (P1)

O visitante encontra informações fictícias da loja e entende que os canais de contato ainda não possuem destino.

**Acceptance Criteria**

1. WHEN o visitante abre a página THEN o sistema SHALL apresentar um rodapé semântico com a marca Casa Serena e informações institucionais curtas.
2. The rodapé SHALL identificar suas informações e seus canais como conteúdo fictício de exemplo.
3. The rodapé SHALL apresentar “E-mail” e “Instagram” nessa ordem, ambos identificados como pendentes e sem links ou endereços fictícios.
4. WHEN o visitante ativa “Contato” na navegação THEN o sistema SHALL navegar ao título do rodapé institucional.
5. WHEN o visitante usa Tab e Enter THEN o sistema SHALL permitir alcançar e ativar “Contato” com foco visível.
6. WHILE a página é exibida a 375 px ou 1440 px de largura THEN o sistema SHALL manter o rodapé e a navegação legíveis e utilizáveis sem rolagem horizontal da página.
7. The rodapé SHALL manter a paleta, a tipografia e o tom visual existentes da Casa Serena e contraste mínimo de 4,5:1 para texto ou 3:1 para texto grande.
8. The página SHALL preservar a apresentação, os quatro produtos, os diferenciais, a chamada para produtos e seus links de navegação existentes.
9. The chamadas comerciais anteriores SHALL permanecer identificadas como pendentes, sem simular compra ou contato.

## Out of scope

| Excluded | Why |
| --- | --- |
| Endereços reais, links de contato ou compra | Não foram informados e os canais permanecem pendentes. |
| API e painel | São tratados nos itens posteriores do backlog. |

## Assumptions

| Assumption | Chosen default | Rationale | Confirmed? |
| --- | --- | --- | --- |
| Canais de exemplo | E-mail e Instagram pendentes, sem endereço ou link fictício | Usuário: “E-mail e Instagram pendentes”, em resposta à recomendação apresentada. | y |
| Navegação | Acrescentar link para o rodapé quando existir | Decisão registrada no plano PB-03: acrescentar as demais seções quando existirem. | y |
| Larguras | 375 px e 1440 px | Aprovadas no PB-01 e reutilizadas nos itens seguintes. | y |
| Redação institucional | Texto breve coerente com loja fictícia de artigos para casa | Detalhe reversível e identificado como exemplo. | n |

**Open questions:** none - decisões de produto resolvidas acima.

## Sources

- `PRODUCT-BACKLOG.md` — PB-06, conteúdo institucional e canais pendentes.
- `PRD.md` — RF06, requisitos de responsividade e acessibilidade.
- `.specs/features/pb-01/plan.md`, `.specs/features/pb-02/plan.md`, `.specs/features/pb-03/plan.md`, `.specs/features/pb-04/plan.md`, `.specs/features/pb-05/plan.md` e `landing-page/` — decisões e identidade existentes.
- `.specs/features/pb-06/request.md` — solicitação do usuário.
