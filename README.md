# Testes E2E com Cypress - Agenda de Contatos

Projeto de automação de testes E2E utilizando Cypress para a aplicação de Agenda de Contatos.

## 🎯 Funcionalidades Testadas

- ✅ **Inclusão de contato**: Adiciona um novo contato com nome, email e telefone
- ✅ **Alteração de contato**: Edita informações de um contato existente
- ✅ **Remoção de contato**: Remove um contato da agenda

## 📋 Pré-requisitos

- Node.js v14+ instalado
- npm ou yarn

## 🚀 Como Executar

### 1. Instalar dependências

```bash
npm install
```

### 2. Executar testes em headless mode

```bash
npm test
# ou
npx cypress run --spec 'cypress/e2e/agenda.cy.js'
```

### 3. Executar testes com interface interativa

```bash
npm run cypress:open
# ou
npx cypress open
```

Então selecione o arquivo `cypress/e2e/agenda.cy.js` para rodar os testes.

## 📁 Estrutura do Projeto

```
.
├── cypress/
│   ├── e2e/
│   │   └── agenda.cy.js          # Arquivo principal de testes
│   └── support/
│       └── e2e.js                # Configurações de suporte
├── cypress.config.js              # Configuração do Cypress
├── package.json                   # Dependências e scripts
├── .gitignore                     # Arquivos ignorados pelo git
└── README.md                      # Este arquivo
```

## 🧪 Testes Implementados

### 1. Inclusão de Contato
- Preenche formulário com nome, email e telefone
- Clica no botão "Adicionar"
- Valida se o contato foi adicionado à lista

### 2. Alteração de Contato
- Seleciona o primeiro contato disponível
- Clica no botão "Editar"
- Altera os dados (nome, email, telefone)
- Clica no botão "Salvar"
- Valida as alterações

### 3. Remoção de Contato
- Cria um contato temporário
- Clica no botão "Deletar"
- Valida se o contato foi removido da lista

## 🔧 Scripts Disponíveis

```json
{
  "test": "npx cypress run",
  "cypress:open": "npx cypress open",
  "cypress:run": "npx cypress run"
}
```

## 🌐 Aplicação Testada

- **URL**: https://ebac-agenda-contatos-tan.vercel.app
- **API**: https://api-ebac.vercel.app/api/contatos

## 📝 Configuração do Cypress

O arquivo `cypress.config.js` define:
- URL base da aplicação
- Padrão de specs
- Arquivo de suporte
- Desabilita vídeos por padrão

## 💡 Dicas

- Use `cy.visit('/')` para voltar à página inicial
- Use timeouts generosos para aguardar renderização: `{ timeout: 5000 }`
- Cada teste é isolado com `beforeEach` que recarrega a página
- Email e telefone são gerados dinamicamente para evitar conflitos

## 🐛 Solução de Problemas

### Testes falhando
- Verifique se a aplicação está acessível
- Verifique a API da aplicação está funcionando
- Aumente os timeouts se a conexão for lenta

### Cypress não inicia
```bash
npm install cypress --save-dev
npx cypress install
```

## 📞 Suporte

Para mais informações sobre Cypress, visite:
- https://docs.cypress.io
- https://docs.cypress.io/api/table-of-contents

---

**Autor**: Exercício EBAC - Módulo 34 - Testes E2E com Cypress
**Data**: 22 de maio de 2026
