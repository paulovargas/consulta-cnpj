# Consulta CNPJ

Aplicação Angular para consulta de dados cadastrais de empresas. A integração será feita com a API Consulta WS.

## Estrutura

```text
src/app/
├── core/
│   ├── config/       # Configurações compartilhadas, como URL da API
│   └── services/     # Integrações HTTP e serviços da aplicação
├── features/
│   └── consulta-cnpj/
│       ├── models/   # Tipos de domínio da consulta
│       └── pages/    # Tela de consulta e estilos
├── shared/
│   └── components/   # Componentes reutilizáveis entre funcionalidades
├── app.config.ts
├── app.routes.ts
└── app.ts
```

## Próximos passos para implementar a integração

1. Defina `consultaWsUrl` em `src/app/core/config/api.config.ts`.
2. Confira o caminho/método esperado pela API em `ConsultaCnpjService`.
3. Ajuste `Empresa` ao formato real da resposta da Consulta WS.
4. Execute a aplicação com `npm start`.

A URL e o formato da resposta precisam ser confirmados com a documentação ou credenciais da API. Não coloque chaves privadas no código do frontend; use um backend para proteger segredos.
