# Consulta CNPJ

Aplicação web para consultar e visualizar dados cadastrais de empresas brasileiras usando a API pública do [CNPJ.ws](https://publica.cnpj.ws/).

**[Acessar aplicação](https://paulovargas.github.io/consulta-cnpj/)** · **[Ver código-fonte](https://github.com/paulovargas/consulta-cnpj)**

## Sobre o projeto

Este projeto demonstra a construção de uma aplicação Angular organizada por funcionalidades, com uma interface responsiva e integração HTTP com uma API externa. A tela apresenta os dados empresariais em seções claras a partir da resposta da consulta.

## Funcionalidades

- Entrada de CNPJ com formatação e limite de 14 dígitos.
- Estados de carregamento e mensagens de erro durante a consulta.
- Exibição da razão social, nome fantasia, situação cadastral, atividade principal, endereço, município, UF, porte e natureza jurídica.
- Layout responsivo para telas menores.

## Tecnologias

- Angular 22
- TypeScript
- Angular Signals para estado da tela
- HttpClient e RxJS para a chamada HTTP
- GitHub Actions e GitHub Pages para publicação

## Organização do código

```text
src/app/
├── core/
│   ├── config/       # Configuração da URL da API
│   └── services/     # Serviço de consulta HTTP
├── features/
│   └── consulta-cnpj/
│       ├── models/   # Modelo da resposta da API
│       └── pages/    # Tela de consulta
└── shared/
    └── components/   # Componentes reutilizáveis
```

A URL base da API está em `src/app/core/config/api.config.ts`. A chamada HTTP fica em `ConsultaCnpjService`, e o modelo acompanha a estrutura de resposta do CNPJ.ws, incluindo os dados do estabelecimento.

## Executar localmente

Requer Node.js e npm instalados.

```bash
npm install
npm start
```

A aplicação estará disponível em `http://localhost:4200/`.

Para gerar um build local:

```bash
npm run build
```

## Publicação

O projeto é publicado no [GitHub Pages](https://paulovargas.github.io/consulta-cnpj/). O workflow em `.github/workflows/deploy.yml` compila e publica a aplicação após pushes na branch `main`.

Para gerar localmente o build com o caminho base do Pages:

```bash
npm run build:gh-pages
```

O diretório de publicação é `dist/consulta-cnpj/browser/`.
