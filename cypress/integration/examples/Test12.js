/// <reference types="cypress" />
import HomePage from "../../support/PageObjects/HomePage";

describe("End to End Ecommerce Test", () => {
  before(function () {
    cy.fixture("example").then((data) => {
      this.data = data;
      this.homePage = new HomePage();
    });
  });

  it("Submit Order", function () {
    
    const productName = this.data.productName;
    this.homePage.goTo(Cypress.env("url")+"/loginpagePractise/#");
    const productPage = this.homePage.login(this.data.username, this.data.password);

    productPage.pageValidation();
    productPage.getCardCount().should("have.length", 4);
    productPage.selectProduct(productName);
    productPage.selectFirstProduct();
    const cartPage = productPage.goToCart();
    cartPage.sumOfProducts().then((sum) => {
      expect(sum).to.be.lessThan(200000);
    });
    const confirmationPage = cartPage.checkOutItems();
    confirmationPage.submitFormDetails();
    confirmationPage.getAlertMessage().should("contain.text", "Success");


    //
  });
});
