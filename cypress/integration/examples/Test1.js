/// <reference types="cypress" />

describe('My First Test Suite', () => {
  it('My First Test Case', () => {
    cy.visit('https://rahulshettyacademy.com/seleniumPractise/#/');
    cy.get('.search-keyword').type('ca');
    cy.wait(2000);
    //Selenium get hit url in browser, cypress get acts like findElement of Selenium
    cy.get('.product:visible').should('have.length', 4);
    
    //Parent child chaining
    cy.get('.products').as('productLocator');
    cy.get('@productLocator').find('.product').should('have.length', 4);
    cy.get('@productLocator').find('.product').eq(2).contains('ADD TO CART').click().then(() => {
      console.log('Product added to cart');
    })

    cy.get('@productLocator').find('.product').each(($el, index, $list) => {
      const textVeg = $el.find('h4.product-name').text();
      if (textVeg.includes('Cashews')) {
        cy.wrap($el).find('button').click();
      }
    });

    //Assert if logo text is correctly displayed
    cy.get('.brand').should('have.text', 'GREENKART');

    //This will print the text in logs
    cy.get('.brand').then((logoElement) => {
      cy.log(logoElement.text())
    });
  })
})