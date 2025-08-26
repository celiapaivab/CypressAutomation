/// <reference types="cypress" />
/// <reference types="cypress-iframe" />
import 'cypress-iframe';

describe('My Tenth Test Suite', () => {
  it('My Tenth Test Case', () => {
    cy.visit('https://rahulshettyacademy.com/AutomationPractice/');
    
    // iFrame examples
    cy.frameLoaded('#courses-iframe');
    cy.iframe().find('a[href*="mentorship"]').eq(0).click();
    cy.iframe().find('h1[class*="pricing-title"]').should('have.length', 2);


  //
  })
})