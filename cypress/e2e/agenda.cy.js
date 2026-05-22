describe('Agenda de Contatos', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('Deve realizar inclusão de um novo contato', () => {
    const contact = {
      name: `Contato ${Date.now()}`,
      email: `test${Date.now()}@example.com`,
      phone: `119${Math.floor(Math.random() * 100000000)}`,
    };

    // Preencher formulário
    cy.get('input[placeholder="Nome"]').type(contact.name);
    cy.get('input[placeholder="E-mail"]').type(contact.email);
    cy.get('input[placeholder="Telefone"]').type(contact.phone);

    // Adicionar contato
    cy.get('button.adicionar').click();

    // Aguardar e validar adição
    cy.contains(contact.name, { timeout: 5000 }).should('exist');
    cy.contains(contact.email).should('exist');
  });

  it('Deve realizar alteração de um contato existente', () => {
    const novoNome = `Contato Atualizado ${Date.now()}`;
    const novoEmail = `atualizado${Date.now()}@example.com`;
    const novoTelefone = `119${Math.floor(Math.random() * 100000000)}`;

    // Obter o primeiro contato disponível
    cy.get('.contato').first().within(() => {
      cy.get('button.edit').click();
    });

    // Limpar e preencher novos dados
    cy.get('input[placeholder="Nome"]').clear().type(novoNome);
    cy.get('input[placeholder="E-mail"]').clear().type(novoEmail);
    cy.get('input[placeholder="Telefone"]').clear().type(novoTelefone);

    // Salvar alterações
    cy.contains('button', 'Salvar').click();

    // Validar alteração
    cy.contains(novoNome, { timeout: 5000 }).should('exist');
    cy.contains(novoEmail).should('exist');
  });

  it('Deve realizar remoção de um contato', () => {
    // Criar um contato para remover
    const contato = {
      name: `Para Remover ${Date.now()}`,
      email: `remover${Date.now()}@example.com`,
      phone: `119${Math.floor(Math.random() * 100000000)}`,
    };

    cy.get('input[placeholder="Nome"]').type(contato.name);
    cy.get('input[placeholder="E-mail"]').type(contato.email);
    cy.get('input[placeholder="Telefone"]').type(contato.phone);
    cy.get('button.adicionar').click();

    // Aguardar e validar adição
    cy.contains(contato.email, { timeout: 5000 }).should('exist');

    // Remover o contato
    cy.contains('.contato', contato.email).within(() => {
      cy.get('button.delete').click();
    });

    // Validar remoção
    cy.contains(contato.email, { timeout: 5000 }).should('not.exist');
  });
});
