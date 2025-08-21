describe('Login Form Testleri', () => {
  beforeEach(() => {
    cy.visit('http://localhost:5173');
  });

  it('başarılı form doldurulduğunda submit edebiliyorum', () => {
    cy.get('[data-cy="input-email"]').type('emre@wit.com.tr');
    cy.get('[data-cy="input-password"]').type('12345678A');
    cy.get('[data-cy="input-accept"]').check();
    cy.get('[data-cy="form-submit"]').click();
    cy.contains('Form başarıyla gönderildi!').should('be.visible');
  });

  it('hatalı durumlarda beklenen hata mesajları görünüyor ve buton disabled', () => {
    // Email yanlış
    cy.get('[data-cy="input-email"]').type('emre@wit');
    cy.get('[data-cy="input-password"]').type('12345678A');
    cy.get('[data-cy="input-accept"]').check();
    cy.get('[data-cy="error-email"]').should('be.visible');
    cy.get('[data-cy="form-submit"]').should('be.disabled');

    // Email ve password yanlış
    cy.get('[data-cy="input-email"]').clear().type('emre@wit');
    cy.get('[data-cy="input-password"]').clear().type('123');
    cy.get('[data-cy="error-email"]').should('be.visible');
    cy.get('[data-cy="error-password"]').should('be.visible');
    cy.get('[data-cy="form-submit"]').should('be.disabled');

    // Kuralları kabul etmedim
    cy.get('[data-cy="input-email"]').clear().type('emre@wit.com.tr');
    cy.get('[data-cy="input-password"]').clear().type('12345678A');
    cy.get('[data-cy="input-accept"]').uncheck();
    cy.get('[data-cy="form-submit"]').should('be.disabled');
  });
});
