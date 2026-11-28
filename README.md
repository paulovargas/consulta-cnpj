# Consulta CNPJ

Aplicação Angular para consultar e apresentar dados cadastrais de empresas brasileiras. A integração configurada usa a API pública do **CNPJ.ws** (`publica.cnpj.ws`), que fornece os dados no formato CNPJ.ws. Ela não está configurada para a API ReceitaWS.

- Aplicacao publicada: https://paulovargas.github.io/consulta-cnpj/
- Repositorio: https://github.com/paulovargas/consulta-cnpj

## Executar localmente

Instale as dependências e inicie o servidor de desenvolvimento:

```bash
npm install
npm start
```

O Angular CLI disponibiliza a aplicação em `http://localhost:4200/`.

Para gerar a versão de produção:

```bash
npm run build
```

## Publicar no GitHub Pages

O workflow `.github/workflows/deploy.yml` publica a aplicacao no GitHub Pages quando ha um push para `main`. Tambem pode ser iniciado manualmente pela aba **Actions**. O build usa o caminho `/consulta-cnpj/`, que corresponde ao nome deste repositorio.

Na primeira publicacao, abra **Settings -> Pages** no repositorio e escolha **GitHub Actions** como fonte de publicacao. O endereco esperado e `https://paulovargas.github.io/consulta-cnpj/`.

Para gerar localmente os arquivos de publicacao, execute `npm run build:gh-pages`. Os arquivos gerados ficam em `dist/consulta-cnpj/browser/`.

## Estrutura do projeto

```text
src/app/
├── core/
│   ├── config/       # URL base e configuração da API
│   └── services/     # Comunicação HTTP com serviços externos
├── features/
│   └── consulta-cnpj/
│       ├── models/   # Tipos para a resposta da API
│       └── pages/    # Tela de consulta e estilos
├── shared/
│   └── components/   # Componentes reutilizáveis
├── app.config.ts     # Provedores Angular
├── app.routes.ts     # Rotas da aplicação
└── app.ts            # Componente raiz
```

## Integração com CNPJ.ws

- A URL base está em `src/app/core/config/api.config.ts` e está configurada como `https://publica.cnpj.ws/cnpj`.
- `ConsultaCnpjService` faz uma requisição `GET` acrescentando o CNPJ informado à URL.
- O formato da resposta está descrito em `src/app/features/consulta-cnpj/models/empresa.model.ts`.
- A tela lê os dados cadastrais dentro do objeto `estabelecimento`; por exemplo, nome fantasia, situação, atividade principal, cidade, estado e endereço.

Se o provedor ou o contrato da API mudar, atualize a configuração, o serviço e o modelo conforme a documentação do provedor escolhido. Não coloque credenciais privadas no código do frontend; mantenha segredos em um backend.
