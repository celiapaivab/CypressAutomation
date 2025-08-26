/// <reference types="cypress" />

describe('My Fourth Test Suite', () => {
  it('My Fourth Test Case', () => {
    cy.visit('https://rahulshettyacademy.com/AutomationPractice/');
    
    // Alerts examples
    cy.get('#alertbtn').click();
    //window:alert is not supported in Cypress, so we will use a stub
    cy.on('window:alert', (str) => {
      expect(str).to.equal('Hello , share this practice page and share your knowledge');
    });

    // Confirm dialog examples
    cy.get('#confirmbtn').click();
    //window:confirm is not supported in Cypress, so we will use a stub
    cy.on('window:confirm', (str) => {
      expect(str).to.equal('Hello , Are you sure you want to confirm?');
    });


  //
  })
})