# Ommc Invest - Frontend

Aplicação frontend Angular para gerenciamento financeiro pessoal.

## Pré-requisitos

- Node.js 18+
- npm ou yarn

## Instalação

1. Clone o repositório
2. Instale as dependências:
   ```bash
   npm install
   ```

## Configuração

1. Configure o Google OAuth:
   - Vá para [Google Cloud Console](https://console.cloud.google.com/)
   - Crie um novo projeto ou selecione um existente
   - Ative a API do Google+ API
   - Crie credenciais OAuth 2.0
   - Adicione `http://localhost:4207` aos URIs de redirecionamento autorizados
   - Copie o Client ID

2. Configure as variáveis de ambiente:
   - Edite `src/environments/environment.ts`
   - Substitua `YOUR_GOOGLE_CLIENT_ID` pelo seu Client ID do Google

3. Configure a URL da API:
   - A API deve estar rodando em `http://localhost:8085`
   - Se necessário, ajuste a URL em `src/environments/environment.ts`

## Executando o projeto

```bash
npm start
```

A aplicação estará disponível em `http://localhost:4207`

## Funcionalidades

- ✅ Autenticação com email/senha
- ✅ Integração com Google OAuth
- ✅ Layout responsivo com Angular Material
- ✅ Gerenciamento de estado com NgRx
- ✅ Estrutura modular
- ✅ Interceptors para autenticação JWT
- ✅ Serviços para todas as entidades da API

## Estrutura do projeto

Alinhada ao contexto do produto (`features`, `core`, `shared`, `layout`).

```
src/
├── app/
│   ├── core/                 # Singletons, interceptors, modelos
│   │   ├── guards/
│   │   ├── interceptors/
│   │   ├── models/
│   │   └── services/
│   ├── shared/               # Módulo e recursos reutilizáveis
│   │   ├── components/
│   │   ├── pipes/
│   │   ├── directives/
│   │   └── utils/
│   ├── features/             # Módulos por domínio (lazy load)
│   │   ├── auth/
│   │   ├── dashboard/
│   │   ├── receitas/
│   │   ├── gastos/
│   │   ├── patrimonio/
│   │   └── configuracoes/
│   ├── layout/               # Shell (navbar, sidebar, footer)
│   ├── store/                # NgRx global
│   └── ...
├── environments/
└── styles.scss
```

## Tecnologias utilizadas

- Angular 16
- Angular Material
- NgRx (Store + Effects)
- RxJS
- SCSS
- Google Identity Services

## Próximos passos

- Implementar componentes para CRUD de movimentações
- Adicionar gráficos e dashboards financeiros
- Implementar filtros e busca
- Adicionar testes unitários
- Configurar CI/CD
