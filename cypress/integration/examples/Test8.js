/// <reference types="cypress" />

describe('My Eighth Test Suite', () => {
  it('My Eighth Test Case', () => {
    cy.visit('https://rahulshettyacademy.com/AutomationPractice/');
    
    // Mouse hover examples
    cy.get('.mouse-hover-content').invoke('show');
    cy.contains('Top').click();
    cy.url().should('include', 'top');

    cy.contains('Reload').click({force: true});
    cy.url().should('eq', 'https://rahulshettyacademy.com/AutomationPractice/');


  //
  })
})