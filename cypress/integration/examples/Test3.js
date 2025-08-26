/// <reference types="cypress" />

describe('My Third Test Suite', () => {
  it('My Third Test Case', () => {
    cy.visit('https://rahulshettyacademy.com/AutomationPractice/');
    
    // Checkbox examples
    cy.get('#checkBoxOption1').check().should('be.checked').and('have.value', 'option1');
    cy.get('#checkBoxOption1').uncheck().should('not.be.checked');
    cy.get('input[type="checkbox"]').check(['option2', 'option3']);

    // Static dropdown examples
    cy.get('select').select('option2').should('have.value', 'option2');

    // Dynamic dropdown examples
    cy.get('#autocomplete').type('ind');
    cy.get('.ui-menu-item div').each(($el, index, $list) => {
      if ($el.text() === 'India') {
        cy.wrap($el).click();
      }
    })
    cy.get('#autocomplete').should('have.value', 'India');

    // Element visibility examples
    cy.get('#displayed-text').should('be.visible');
    cy.get('#hide-textbox').click();
    cy.get('#displayed-text').should('not.be.visible');
    cy.get('#show-textbox').click();
    cy.get('#displayed-text').should('be.visible');

    // Radio button examples
    cy.get('[value="radio2"]').check().should('be.checked');


  //
  })
})