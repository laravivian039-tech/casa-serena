# PRD — Landing page de produtos e futuro painel administrativo

## 1. Visão geral

Desenvolver uma aplicação web para uma loja apresentar seus produtos a clientes e, futuramente, gerenciar o catálogo por meio de um painel administrativo.

A primeira etapa contempla somente a interface visual da landing page, com dados de produtos de exemplo. O painel administrativo, a persistência de dados e as integrações ficam fora desta entrega.

## 2. Objetivos

- Apresentar a loja e seus produtos de maneira clara e atraente.
- Facilitar a descoberta de produtos em celulares e computadores.
- Conduzir o visitante a uma ação comercial definida pela loja.
- Preparar a organização da interface para uma futura integração com o catálogo administrável.

**Público-alvo:** clientes interessados nos produtos da loja. O segmento, o perfil detalhado do público e a identidade visual ainda serão definidos.

## 3. Escopo da primeira etapa

### Incluído

- Interface responsiva da landing page.
- Cabeçalho com marca e navegação.
- Seção principal de apresentação da loja.
- Catálogo visual com produtos de exemplo.
- Área de destaque para benefícios ou diferenciais.
- Chamada para ação comercial.
- Rodapé com informações institucionais e canais de contato de exemplo.
- Estados visuais básicos para imagens ausentes e catálogo vazio, caso sejam necessários.

### Fora do escopo

- Painel administrativo e autenticação.
- Cadastro, edição ou exclusão de produtos.
- Banco de dados, API e integrações.
- Carrinho, pagamento, pedidos e controle de estoque.
- Publicação em ambiente de produção.

## 4. Requisitos da landing page

### Requisitos funcionais

| ID | Requisito |
|---|---|
| RF01 | Exibir o nome ou logotipo da loja e links para as seções principais. |
| RF02 | Apresentar uma mensagem principal e uma chamada para ação. |
| RF03 | Exibir produtos de exemplo com imagem, nome, descrição curta e preço. |
| RF04 | Permitir navegar até a seção de produtos e demais seções da página. |
| RF05 | Apresentar uma chamada para contato ou compra, com destino a definir. |
| RF06 | Exibir informações institucionais e canais de contato no rodapé. |

Nesta etapa, botões e links comerciais devem refletir os destinos disponíveis. Se não houver um canal definido, o destino será tratado como pendente, sem simular uma compra concluída.

### Requisitos não funcionais

- Adaptar a interface a diferentes tamanhos de tela.
- Utilizar HTML semântico, textos alternativos para imagens e navegação por teclado.
- Manter contraste legível e indicadores de foco visíveis.
- Usar imagens adequadas à web para evitar carregamentos desnecessariamente pesados.
- Organizar conteúdo e estilos para facilitar manutenção e futura integração.

## 5. Componentes necessários

1. **Cabeçalho:** marca, navegação e eventual botão de contato.
2. **Seção principal:** título, texto de apoio, imagem e chamada para ação.
3. **Seção de produtos:** título, apresentação e grade de produtos.
4. **Card de produto:** imagem, nome, descrição curta, preço e ação associada.
5. **Seção de diferenciais:** benefícios da loja ou informações que ajudem na decisão do cliente.
6. **Chamada para ação:** convite para entrar em contato ou conhecer os produtos.
7. **Rodapé:** marca, informações institucionais e canais de contato.

Os componentes podem inicialmente ser organizados como seções de uma página HTML. A separação em arquivos ou componentes de framework poderá ser revista quando a tecnologia do projeto for definida.

## 6. Estrutura de arquivos sugerida

Considerando que o repositório atual utiliza HTML, CSS e JavaScript sem ferramentas de build, uma estrutura inicial possível é:

```text
landing-page/
├── index.html
├── css/
│   └── styles.css
├── js/
│   ├── products.js       # Dados de exemplo
│   └── main.js           # Comportamentos da página
└── assets/
    └── images/           # Imagens da marca e dos produtos
```

Essa estrutura não exige framework para a primeira entrega. A escolha pode ser revista antes da implementação caso o projeto precise de uma tecnologia específica para o painel futuro.

## 7. Planejamento de execução

1. **Definição de conteúdo e identidade:** levantar segmento da loja, público, marca, cores, produtos e ação comercial desejada.
2. **Planejamento visual:** definir hierarquia, seções e comportamento em telas grandes e pequenas.
3. **Estrutura da página:** criar o HTML semântico e organizar os arquivos.
4. **Estilização:** aplicar identidade visual, responsividade e estados de interação.
5. **Catálogo de exemplo:** inserir dados fictícios e montar a apresentação dos produtos.
6. **Revisão:** verificar navegação, acessibilidade, apresentação em diferentes telas e funcionamento dos links disponíveis.
7. **Entrega:** registrar o que foi implementado e as decisões pendentes para a próxima etapa.

## 8. Critérios de aceite

A primeira etapa estará concluída quando:

- A landing page apresentar todas as seções acordadas com conteúdo de exemplo identificado.
- Os produtos exibirem imagem, nome, descrição e preço.
- A navegação entre seções funcionar.
- A página permanecer legível e utilizável em celular e computador.
- Os elementos interativos puderem ser acessados por teclado e tiverem foco visível.
- As chamadas comerciais apontarem para destinos definidos ou forem explicitamente identificadas como pendentes.
- Nenhuma funcionalidade de painel administrativo, compra ou persistência for apresentada como concluída.

## 9. Informações pendentes

Antes de definir o visual final, será necessário conhecer o nome e o segmento da loja, a identidade visual, os produtos que serão destacados e o destino da chamada comercial — por exemplo, WhatsApp, formulário ou canal externo. Esses detalhes orientarão o conteúdo e o design da página.

## 10. Arquitetura client-server planejada

O navegador executará o cliente web e consumirá uma API HTTP no servidor Node.js. A API concentrará as regras de negócio e será a única responsável por acessar o banco SQLite. A landing page consultará o catálogo público; um futuro painel autenticado usará rotas administrativas para gerenciá-lo.

```text
Landing page ── HTTP/JSON ──> API Node.js ──> SQLite
Painel futuro ── HTTP/JSON ──> API Node.js
```

O primeiro incremento continua sendo apenas a interface visual com dados de exemplo. A API e o painel serão implementados em etapas posteriores. Para a API, a proposta inicial é usar Express e um driver SQLite para Node.js; versões e bibliotecas específicas serão escolhidas na implementação.

## 11. Estrutura futura sugerida

```text
landing-page/                  # Cliente público planejado na seção 6
server/
├── src/
│   ├── app.js                 # Configuração da aplicação HTTP
│   ├── server.js              # Inicialização do servidor
│   ├── routes/                # Definições das rotas
│   ├── controllers/           # Tratamento das requisições
│   ├── services/              # Regras de negócio
│   ├── repositories/          # Consultas ao SQLite
│   ├── database/              # Conexão e migrações
│   └── middleware/            # Erros, autenticação e validação
├── tests/                     # Testes da API
├── package.json
└── .env.example
```

O arquivo do banco será mantido fora do código-fonte versionado, em caminho configurável e persistente. O diretório e os comandos definitivos serão criados ao implementar o servidor.

## 12. Modelo inicial de dados

A tabela `products` armazenará `id`, `name`, `slug`, `description`, `price_cents`, `image_url`, `active`, `created_at` e `updated_at`. O identificador e o slug serão únicos; o preço será armazenado como inteiro em centavos para evitar erros de arredondamento. Produtos inativos não aparecerão no catálogo público. A URL da imagem será armazenada como texto; hospedagem e upload de imagens serão definidos em etapa posterior.

As alterações de esquema serão registradas em migrações versionadas. Os dados reais e eventuais cópias do banco não serão incluídos no repositório. A modelagem de usuários e permissões será detalhada antes da implementação do painel.

## 13. API planejada

Todas as rotas usarão o prefixo `/api/v1` e trocarão JSON. As rotas de administração exigirão autenticação e autorização antes de serem disponibilizadas.

| Método e rota | Finalidade | Acesso |
|---|---|---|
| `GET /products` | Listar produtos ativos, com paginação. | Público |
| `GET /products/:slug` | Consultar um produto ativo pelo slug. | Público |
| `GET /admin/products` | Listar produtos, inclusive inativos. | Administrador |
| `POST /admin/products` | Cadastrar produto. | Administrador |
| `PATCH /admin/products/:id` | Alterar dados ou ativar/desativar produto. | Administrador |
| `DELETE /admin/products/:id` | Excluir produto após aplicação das regras de negócio. | Administrador |

A API validará campos obrigatórios, tamanho dos textos, preço não negativo, formato da URL de imagem e unicidade do slug. Respostas bem-sucedidas usarão códigos HTTP apropriados; erros terão formato consistente, como `{ "error": { "code": "VALIDATION_ERROR", "message": "Dados inválidos" } }`, sem expor detalhes internos. A estratégia de exclusão, os filtros e o contrato detalhado de paginação serão definidos antes da implementação.

## 14. Operação, segurança e testes

- Configurar porta, caminho do banco e origens permitidas por variáveis de ambiente; documentar apenas valores de exemplo em `.env.example`.
- Usar consultas parametrizadas, validação no servidor e tratamento centralizado de erros. Restringir CORS às origens do cliente configuradas.
- Definir autenticação, autorização e proteção das rotas administrativas antes de disponibilizá-las; nunca confiar somente em controles da interface.
- Manter backups do arquivo SQLite e testar sua restauração. O ambiente de hospedagem deverá oferecer armazenamento persistente; SQLite é adequado à implantação inicial em um único servidor, mas a necessidade de múltiplas instâncias ou alta concorrência de escrita exigirá reavaliação do banco.
- Testar rotas públicas, validações, persistência, produtos inativos e acessos administrativos não autorizados usando um banco de teste isolado. Escolher e documentar o framework e os comandos ao implementar a API.

## 15. Etapas posteriores à interface

1. Detalhar contratos da API, regras de produtos e requisitos de autenticação.
2. Criar servidor, conexão com SQLite e mecanismo de migrações.
3. Implementar e testar as rotas públicas de catálogo.
4. Implementar autenticação, autorização e rotas administrativas, com testes.
5. Integrar a landing page à API e tratar carregamento, lista vazia e erros.
6. Planejar e implementar o painel administrativo em uma etapa própria.

**Critérios de aceite da futura API:** catálogo público retorna apenas produtos ativos; operações administrativas exigem autorização; validações e erros são consistentes; dados persistem após reiniciar o servidor; migrações e testes funcionam em um banco isolado; configuração e procedimento de backup ficam documentados.
