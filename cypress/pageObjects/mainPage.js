import { BasePage } from "./basePage";

export class mainPage extends BasePage {
  static get url() {
    return "";
  }
  static get gridButton(){
    return cy.get('#demo-tab-grid');
  }
}