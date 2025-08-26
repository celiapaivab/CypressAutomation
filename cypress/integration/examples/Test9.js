/// <reference types="cypress" />

describe('My Ninth Test Suite', () => {
  it('My Ninth Test Case', () => {
    cy.visit('https://rahulshettyacademy.com/AutomationPractice/');
    
    // Child windows examples
    cy.get('#opentab').then(function(el) {
      const url = el.prop('href');
      cy.visit(url);
      cy.origin(url, () => {
        cy.get('div.sub-menu-bar a[href*="about"]').click();
      });

    });

  //
  })
})