/// <reference types="cypress" />

describe('My Sixth Test Suite', () => {
  it('My Sixth Test Case', () => {
    cy.visit('https://rahulshettyacademy.com/AutomationPractice/');
    
    // New Window examples
    cy.window().then((win) => {
      cy.stub(win, 'open').as('windowOpen');
    });
    cy.get('#openwindow').click();
    cy.get('@windowOpen').should('be.called').then((stub) => {
      const rawUrl = stub.getCall(0).args[0];
      const url = rawUrl.replace(/^http:/, 'https:');
      cy.visit(url);
    });
    cy.origin('https://www.qaclickacademy.com/', () => {
      cy.get('#navbarSupportedContent a[href*="about"]').click();
      cy.get('.mt-50 h2').should('contain', 'Welcome to QAClick Academy ');
    })


  //
  })
})