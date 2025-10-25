/// <reference types="cypress" />

describe('Sign In Page', () => {
  beforeEach(() => {
    cy.visit('/authentication/sign-in'); 
  });

  it('should render the sign in form', () => {
    cy.get('h1').contains('Sign In').should('be.visible');
    cy.get('input#email').should('be.visible');
    cy.get('input#password').should('be.visible');
    cy.get('button[type="submit"]').should('be.visible');
    cy.get('a[href="/authentication/forgot-password"]').should('exist');
  });

  it('shows validation errors for empty form submit', () => {
    cy.get('button[type="submit"]').click();
    cy.get('input#email:invalid').should('exist');
    cy.get('input#password:invalid').should('exist');
  });

  it('toggles password visibility', () => {
    cy.get('input#password').type('mypassword');
    cy.get('button[aria-label="Show password"]').click();
    cy.get('input#password').should('have.attr', 'type', 'text');
    cy.get('button[aria-label="Hide password"]').click();
    cy.get('input#password').should('have.attr', 'type', 'password');
  });

  it('should show error message for invalid credentials', () => {
    cy.get('input#email').type('wronguser@example.com');
    cy.get('input#password').type('wrongpassword');
    cy.get('button[type="submit"]').click();

    cy.get('p[role="alert"]')
      .should('be.visible')
      
  });

  it('should successfully sign in and redirect to dashboard', () => {
    cy.get('input#email').type('mahderbelete71@gmail.com'); 
    cy.get('input#password').type('12345678'); 
    cy.get('button[type="submit"]').click();

    cy.url({ timeout: 10000 }).should('include', '/dashboard');
   
  });

});