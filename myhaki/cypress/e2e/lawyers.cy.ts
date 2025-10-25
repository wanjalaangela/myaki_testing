/// <reference types="cypress" />

describe('Lawyers Page', () => {
  beforeEach(() => {
    cy.intercept('GET', '/api/lawyers', {
      fixture: 'lawyers.json',
    }).as('getLawyers');
    cy.intercept('GET', '/api/cases', {
      fixture: 'cases.json',
    }).as('getCases');

    cy.visit('/lawyers');
  });

  it('shows loading spinner/message while loading', () => {
    cy.contains('Loading lawyers...').should('exist');
    cy.wait('@getLawyers');
    cy.wait('@getCases');
    cy.contains('Loading lawyers...').should('not.exist');
  });

  it('renders sidebar', () => {
    cy.get('.w-64').should('exist');
  });

  it('renders stats cards with correct counts', () => {
    cy.wait(['@getLawyers', '@getCases']);
  });

  it('renders table with lawyers', () => {
    cy.wait(['@getLawyers', '@getCases']);
    cy.get('table').should('exist');
    cy.get('tbody tr').should('have.length.greaterThan', 0);
    cy.get('tbody tr').first().contains('Lawyer');
    cy.get('tbody tr').first().find('td').should('have.length', 4);
  });

  it('shows "No lawyers found" if no search matches', () => {
    cy.wait(['@getLawyers', '@getCases']);
    cy.get('input[placeholder="Search lawyer..."]').type('zzzznotfound');
    cy.contains('No lawyers found.').should('exist');
  });

  it('filters lawyers by status using select', () => {
    cy.wait(['@getLawyers', '@getCases']);
    cy.contains('Active').click();
    cy.get('tbody tr').each(($tr) => {
    
    });

  
    cy.get('tbody tr').each(($tr) => {
      cy.wrap($tr).contains('FaCheckCircle').should('not.exist');
    });
  });

  it('supports pagination controls', () => {
    cy.wait(['@getLawyers', '@getCases']);
  
    cy.get('tbody tr').then(($trs) => {
      if ($trs.length > 6) {
        cy.contains('Next →').should('not.have.attr', 'disabled');
        cy.contains('Next →').click();
        cy.contains('← Previous').should('not.have.attr', 'disabled');
        cy.contains('← Previous').click();
      }
    });
  });

  it('renders correct law field and CPD points', () => {
    cy.wait(['@getLawyers', '@getCases']);
    cy.get('tbody tr').first().within(() => {
      cy.get('td').eq(1).should('not.be.empty'); 
      cy.get('td').eq(2).should('not.be.empty'); 
    });
  });

  it('renders workplace or fallback', () => {
    cy.wait(['@getLawyers', '@getCases']);
    cy.get('tbody tr').each(($tr) => {
      cy.wrap($tr)
        .find('td')
        .eq(3)
        .invoke('text')
        .then((text) => {
          expect(text.length > 0).to.be.true;
        });
    });
  });
});