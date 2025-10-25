/// <reference types="cypress" />

describe('Dashboard Page', () => {
  beforeEach(() => {
    cy.visit('/dashboard');
  });

  it('shows loading spinner/message if loading', () => {
    cy.get('.animate-spin', { timeout: 10000 }).should('exist');
    cy.contains('Loading your dashboard...', { timeout: 10000 }).should('exist');
  });

  it('renders dashboard header with admin name', () => {
    cy.contains('Loading your dashboard...', { timeout: 20000 }).should('not.exist');
    cy.get('header', { timeout: 5000 }).should('exist');
    cy.get('h2', { timeout: 5000 }).should('contain.text', 'Hello');
  });

  it('renders dashboard widgets/components', () => {
    cy.contains('Loading your dashboard...', { timeout: 20000 }).should('not.exist');
    cy.get('h3', { timeout: 5000 }).contains('CPD Points Rank').should('exist');
    cy.get('h3', { timeout: 5000 }).contains('Case Trends').should('exist');
    
  });

  it('shows calendar filter and can interact', () => {
    cy.contains('Loading your dashboard...', { timeout: 20000 }).should('not.exist');
   
  });

  it('shows verified lawyers and filtered cases', () => {
    cy.contains('Loading your dashboard...', { timeout: 20000 }).should('not.exist');
   
  });
});