// cypress/support/commands.ts

import { selectors } from './selectors'

// ─── Interfejsy TypeScript ───────────────────────────────────────────────────

export interface LoginCredentials {
  username: string
  password?: string
}

export interface CartProduct {
  name?: string
  quantity: string // Zmieniono na string dla płynnej asercji tekstowej
}

// ─── Implementacja komend ────────────────────────────────────────────────────

Cypress.Commands.add('login', (credentials: LoginCredentials) => {
  cy.visit('/moje-konto/')
  cy.get(selectors.account.loginUsernameInput).type(credentials.username)
  if (credentials.password) {
    cy.get(selectors.account.loginPasswordInput).type(credentials.password)
  }
  cy.get(selectors.account.loginBtn).click()
})

Cypress.Commands.add('addToCartAndVerify', (product: CartProduct) => { // Zmieniono z any na CartProduct
  cy.contains(selectors.productList.addToCartBtn, 'Dodaj do koszyka')
    .first()
    .click();
  cy.get(selectors.nav.cartCount).should('contain', product.quantity);
});

declare global {
  namespace Cypress {
    interface Chainable {
      addToCartAndVerify(product: CartProduct): Chainable<void>; // Zmieniono z any na CartProduct
      login(user: LoginCredentials): Chainable<void>;
    }
  }
}