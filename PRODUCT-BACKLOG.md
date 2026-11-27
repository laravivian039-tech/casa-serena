# Product Backlog

Fonte: [PRD.md](PRD.md). Ordem sugerida por fase, valor, risco e dependências. Prioridade alta indica item essencial à fase ou habilitador; média indica item complementar ou condicional. Os itens posteriores não integram a primeira entrega.

## Primeira etapa — landing page com dados de exemplo

### 1. PB-01 — Apresentar a loja na seção principal
- **Objetivo:** permitir que o visitante entenda a proposta da loja.
- **Critérios de aceitação:** a seção apresenta título, texto de apoio, imagem e chamada para ação; conteúdo fictício é identificado; imagem tem alternativa textual adequada; conteúdo é semântico e legível em celular e computador.
- **Prioridade:** alta — estabelece a apresentação inicial.
- **Dependências:** nenhuma; conteúdo e identidade definitivos dependem das decisões pendentes.
- **Origem:** RF02; seções 3, 5 e 8.

### 2. PB-02 — Exibir produtos de exemplo
- **Objetivo:** apresentar o catálogo visual ao visitante.
- **Critérios de aceitação:** seção apresenta título, introdução e grade de produtos identificados como exemplos; cada produto exibe imagem, nome, descrição curta, preço e ação associada; imagens têm alternativas adequadas; grade é legível em celular e computador; dados e apresentação são organizados para manutenção e integração futura.
- **Prioridade:** alta — atende ao objetivo central de apresentar produtos.
- **Dependências:** nenhuma; a ação comercial segue PB-05.
- **Origem:** RF03; seções 3, 5 e 8.

### 3. PB-03 — Navegar pelas seções da página
- **Objetivo:** permitir que o visitante encontre o catálogo e as demais seções principais.
- **Critérios de aceitação:** cabeçalho apresenta nome ou logotipo de exemplo e links para as seções principais; cada link leva à seção correspondente, inclusive produtos; navegação funciona em celular e computador e por teclado, com foco visível.
- **Prioridade:** alta — viabiliza a descoberta do conteúdo.
- **Dependências:** PB-01 e PB-02; demais seções precisam estar disponíveis para validar seus links.
- **Origem:** RF01 e RF04; seções 5 e 8.

### 4. PB-04 — Apresentar diferenciais da loja
- **Objetivo:** ajudar o visitante a conhecer benefícios ou diferenciais.
- **Critérios de aceitação:** página apresenta área de benefícios ou diferenciais com conteúdo de exemplo identificado, estrutura semântica e leitura adequada em celular e computador.
- **Prioridade:** média — complementa a apresentação dos produtos.
- **Dependências:** nenhuma.
- **Origem:** seções 3 e 5.

### 5. PB-05 — Apresentar chamada comercial
- **Objetivo:** orientar o visitante para conhecer produtos ou entrar em contato.
- **Critérios de aceitação:** chamada comunica a ação pretendida e é utilizável por teclado, com foco visível; quando houver destino definido, o link leva a ele; sem destino definido, a ação é identificada como pendente, sem simular compra ou contato concluído; ações da seção principal e dos produtos seguem a mesma regra.
- **Prioridade:** alta — atende ao objetivo comercial sem presumir um canal.
- **Dependências:** decisão externa sobre o destino, para disponibilizar link comercial real.
- **Origem:** RF02 e RF05; seções 4, 5 e 8.

### 6. PB-06 — Exibir informações institucionais no rodapé
- **Objetivo:** permitir que o visitante encontre informações sobre a loja e canais de contato.
- **Critérios de aceitação:** rodapé apresenta marca, informações institucionais e canais de exemplo identificados; links disponíveis levam aos destinos informados; canais sem destino são identificados como pendentes; conteúdo e links funcionam em celular, computador e por teclado.
- **Prioridade:** média — completa as informações institucionais.
- **Dependências:** decisão externa sobre canais reais, para disponibilizar seus destinos.
- **Origem:** RF06; seções 3, 5 e 8.

### 7. PB-07 — Tratar ausência de imagem de produto
- **Objetivo:** manter o card compreensível quando a imagem não estiver disponível.
- **Critérios de aceitação:** imagem ausente ou indisponível apresenta estado visual de substituição; nome, descrição e preço permanecem legíveis; o estado é compreensível para tecnologias assistivas.
- **Prioridade:** média — cobre estado básico quando necessário.
- **Dependências:** PB-02.
- **Origem:** seção 3.

### 8. PB-08 — Apresentar catálogo vazio
- **Objetivo:** informar ao visitante quando não houver produtos.
- **Critérios de aceitação:** lista vazia apresenta mensagem compreensível em vez de grade vazia sem explicação; o estado é legível em celular e computador.
- **Prioridade:** média — cobre estado básico quando necessário.
- **Dependências:** PB-02.
- **Origem:** seção 3.

### 9. PB-09 — Revisar e registrar a primeira entrega
- **Objetivo:** verificar os critérios globais e registrar o resultado e decisões pendentes.
- **Critérios de aceitação:** seções acordadas são verificadas em celular e computador quanto à legibilidade e navegação; elementos interativos são verificáveis por teclado, com foco visível; contraste e textos alternativos são revisados; chamadas comerciais têm destinos definidos ou são identificadas como pendentes; registro descreve o que foi implementado e as decisões pendentes, sem apresentar painel, compra ou persistência como concluídos.
- **Prioridade:** alta — confirma o aceite da primeira etapa.
- **Dependências:** PB-01 a PB-06; PB-07 e PB-08 quando necessários na implementação.
- **Origem:** seções 7 e 8.

## Etapas posteriores — API e integração

### 10. PB-10 — Definir contratos e regras da API
- **Objetivo:** tornar implementáveis as rotas e regras ainda abertas no PRD.
- **Critérios de aceitação:** são definidos contrato de paginação, filtros, limites dos campos, regras de exclusão e comportamentos de erro; requisitos de autenticação, autorização e permissões administrativas são detalhados; decisões são registradas para refinamento dos itens dependentes.
- **Prioridade:** alta — resolve ambiguidades que impedem o aceite posterior.
- **Dependências:** decisões de produto e segurança pendentes.
- **Origem:** seções 12, 13 e 15.

### 11. PB-11 — Preparar persistência versionada de produtos
- **Objetivo:** disponibilizar armazenamento persistente e reproduzível para o catálogo.
- **Critérios de aceitação:** aplicação conecta-se ao SQLite em caminho configurável e persistente; migração versionada cria os campos previstos no PRD, incluindo ID e slug únicos e preço inteiro em centavos; migrações funcionam em banco isolado e dados persistem após reinício; banco real e cópias não são incluídos no repositório.
- **Prioridade:** alta — habilita catálogo persistente.
- **Dependências:** PB-10.
- **Origem:** seções 10 a 12, 14 e 15.

### 12. PB-12 — Listar produtos públicos
- **Objetivo:** permitir a consulta do catálogo público pela API.
- **Critérios de aceitação:** `GET /api/v1/products` retorna JSON com produtos ativos e paginação conforme contrato; produtos inativos não aparecem; testes em banco isolado verificam produtos ativos, inativos e paginação.
- **Prioridade:** alta — habilita a integração do catálogo.
- **Dependências:** PB-10 e PB-11.
- **Origem:** seções 12 a 15.

### 13. PB-13 — Consultar produto público por slug
- **Objetivo:** permitir consulta individual de produto ativo.
- **Critérios de aceitação:** `GET /api/v1/products/:slug` retorna em JSON o produto ativo correspondente; produtos inativos ou inexistentes não são expostos e recebem resposta conforme o contrato; testes em banco isolado cobrem os três casos.
- **Prioridade:** média — complementa a consulta pública.
- **Dependências:** PB-10 e PB-11.
- **Origem:** seções 12 a 15.

### 14. PB-14 — Proteger o acesso administrativo
- **Objetivo:** impedir operações administrativas sem autenticação e autorização.
- **Critérios de aceitação:** proteção é aplicada no servidor conforme PB-10; solicitações não autenticadas ou sem permissão são recusadas antes da operação; testes verificam acessos permitidos e negados sem depender apenas da interface.
- **Prioridade:** alta — pré-requisito para rotas administrativas.
- **Dependências:** PB-10 e PB-11.
- **Origem:** seções 13 a 15.

### 15. PB-15 — Listar produtos para administração
- **Objetivo:** permitir que administradores consultem produtos ativos e inativos.
- **Critérios de aceitação:** `GET /api/v1/admin/products` retorna produtos ativos e inativos em JSON para administrador autorizado; acesso não autorizado é recusado; testes em banco isolado verificam estados e acesso.
- **Prioridade:** alta — permite visualizar o catálogo administrável.
- **Dependências:** PB-11 e PB-14.
- **Origem:** seções 13 a 15.

### 16. PB-16 — Cadastrar produto
- **Objetivo:** permitir inclusão administrativa de produto.
- **Critérios de aceitação:** `POST /api/v1/admin/products` cria produto para administrador autorizado e retorna resposta apropriada; servidor valida campos obrigatórios, limites de texto, preço não negativo, URL de imagem e unicidade do slug; dados inválidos e acesso não autorizado são recusados; testes em banco isolado verificam criação, validações e persistência.
- **Prioridade:** alta — viabiliza manutenção do catálogo.
- **Dependências:** PB-10, PB-11 e PB-14.
- **Origem:** seções 12 a 15.

### 17. PB-17 — Alterar ou ativar e desativar produto
- **Objetivo:** permitir que administrador mantenha dados e visibilidade de produto.
- **Critérios de aceitação:** `PATCH /api/v1/admin/products/:id` altera dados ou estado ativo para administrador autorizado; campos seguem validações e alterações persistem após reinício; produto desativado deixa de aparecer nas consultas públicas; testes cobrem alterações válidas, inválidas e acesso não autorizado.
- **Prioridade:** alta — permite manter e controlar a exposição dos produtos.
- **Dependências:** PB-10, PB-12, PB-13 e PB-16.
- **Origem:** seções 12 a 15.

### 18. PB-18 — Excluir produto
- **Objetivo:** permitir exclusão administrativa segundo as regras acordadas.
- **Critérios de aceitação:** `DELETE /api/v1/admin/products/:id` aplica estratégia definida e exige autorização; resposta e comportamento para produto inexistente seguem contrato; testes verificam exclusão, regra aplicável e acesso não autorizado.
- **Prioridade:** média — completa as operações administrativas.
- **Dependências:** PB-10, PB-14 e PB-16.
- **Bloqueio:** definir estratégia e regras de exclusão em PB-10.
- **Origem:** seções 13 a 15.

### 19. PB-19 — Configurar e operar a API
- **Objetivo:** permitir configuração segura e recuperação dos dados em implantação futura.
- **Critérios de aceitação:** porta, caminho do banco e origens permitidas são configuráveis por ambiente e `.env.example` contém apenas valores de exemplo; CORS restringe origens configuradas; consultas são parametrizadas; erros têm formato consistente sem detalhes internos; backup é documentado e restauração testada; comandos de testes e migrações são documentados.
- **Prioridade:** alta — sustenta operação e aceite da API.
- **Dependências:** PB-11 e rotas implementadas para validação integrada.
- **Origem:** seções 11, 13 e 14.

### 20. PB-20 — Integrar o catálogo da landing page à API
- **Objetivo:** substituir dados de exemplo pela consulta ao catálogo público.
- **Critérios de aceitação:** landing page apresenta produtos ativos retornados pela API com dados necessários aos cards; interface apresenta estados compreensíveis de carregamento, lista vazia e erro; navegação e apresentação funcionam em celular, computador e por teclado.
- **Prioridade:** alta — conecta experiência pública ao catálogo persistente.
- **Dependências:** PB-02, PB-08 e PB-12.
- **Origem:** seções 10 e 15.

## Etapa posterior — painel administrativo

### 21. PB-21 — Definir e decompor o painel administrativo
- **Objetivo:** preparar a etapa do painel para refinamento em itens implementáveis.
- **Critérios de aceitação:** fluxos, telas e permissões para gerenciar produtos são definidos; escopo é decomposto em itens menores com critérios de aceitação e dependências; decisões e pendências são registradas antes da implementação.
- **Prioridade:** média — etapa prevista após API e integração.
- **Dependências:** PB-10 e definição de produto para o painel.
- **Bloqueio:** o PRD não detalha fluxos e requisitos suficientes para decompor a implementação.
- **Origem:** seções 10, 12 e 15.

## Premissas e pendências

- A primeira entrega exclui API, banco, autenticação, painel, carrinho, pagamento, pedidos, estoque e publicação em produção.
- Nome e segmento da loja, público detalhado, identidade visual, produtos destacados e destino comercial precisam de definição. Até então, usar conteúdo de exemplo identificado e indicar destinos pendentes.
- Paginação, filtros, limites de campos, exclusão, autenticação e permissões da API precisam ser definidos em PB-10. Hospedagem e upload de imagens permanecem em aberto.
- O PRD sugere HTML, CSS e JavaScript para a interface e Express com SQLite para a API; essas escolhas podem ser revistas.
- As instruções da TLC Spec Lean não estavam disponíveis na elaboração. Os itens fornecem contexto para refinamento individual, sem presumir campos ou regras específicos dessa skill.
