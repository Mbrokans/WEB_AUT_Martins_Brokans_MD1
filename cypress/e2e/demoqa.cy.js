import { mainPage } from "../pageObjects/mainPage";


describe('demoqa tasks', () => {
    beforeEach(() => {
      mainPage.visit();
    });
    it('click/go to grid', () => {
            mainPage.gridButton.click();
        });
    it('user clicks 2 4 6 8', ()=>{
      mainPage.gridButton.click();
      cy.contains('li.list-group-item-action', 'Two').should('be.visible').click();
      cy.contains('li.list-group-item-action', 'Four').should('be.visible').click();
      cy.contains('li.list-group-item-action', 'Six').should('be.visible').click();
      cy.contains('li.list-group-item-action', 'Eight').should('be.visible').click();
    });
    it('Validate that “Two”, “Four”, “Six”, “Eight” are highlighted', () => {
      mainPage.gridButton.click();
      cy.contains('li.list-group-item-action', 'Two').should('be.visible').click();
      cy.contains('li.list-group-item-action', 'Four').should('be.visible').click();
      cy.contains('li.list-group-item-action', 'Six').should('be.visible').click();
      cy.contains('li.list-group-item-action', 'Eight').should('be.visible').click();

      cy.contains('li.list-group-item-action', "Two").should('have.class', 'active').should('be.visible');
      cy.contains('li.list-group-item-action', "Four").should('have.class', 'active').should('be.visible');
      cy.contains('li.list-group-item-action', "Six").should('have.class', 'active').should('be.visible');
      cy.contains('li.list-group-item-action', "Eight").should('have.class', 'active').should('be.visible');
    });
    it('Validate that “One”, “Three”, “Five”, “Seven”, “Nine” are not highlighted', () => {
      mainPage.gridButton.click();
      cy.contains('li.list-group-item-action', 'Two').should('be.visible').click();
      cy.contains('li.list-group-item-action', 'Four').should('be.visible').click();
      cy.contains('li.list-group-item-action', 'Six').should('be.visible').click();
      cy.contains('li.list-group-item-action', 'Eight').should('be.visible').click();

      cy.contains('li.list-group-item-action', "One").should('not.have.class', 'active').should('be.visible');
      cy.contains('li.list-group-item-action', "Three").should('not.have.class', 'active').should('be.visible');
      cy.contains('li.list-group-item-action', "Five").should('not.have.class', 'active').should('be.visible');
      cy.contains('li.list-group-item-action', "Seven").should('not.have.class', 'active').should('be.visible');
      cy.contains('li.list-group-item-action', "Nine").should('not.have.class', 'active').should('be.visible');
    });
});