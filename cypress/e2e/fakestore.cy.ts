import { selectors } from '../support/selectors'
import type { LoginCredentials, CartProduct } from '../support/commands'

const invalidUser: LoginCredentials = {
  username: 'nieistniejacy@test.pl',
  password: 'zlehaslo123',
}

// POPRAWKA: quantity zmienione na string, aby pasowało do asercji w commands.ts
const cartProduct: CartProduct = {
  quantity: '1',
}

describe('FakeStore - testy E2E', () => {

  it('#01 | Strona glowna: widoczne kategorie produktow', () => {
    cy.visit('/')
    cy.get(selectors.home.categorySection).should('be.visible')
    cy.get(selectors.home.categoryItems).should('be.visible').and('have.length', 3)
  })

  it('#02 | Klikniecie w kategorie Windsurfing otwiera strone kategorii', () => {
    cy.visit('/')
    cy.get(selectors.home.categoryLinks).contains('Windsurfing').click()
    cy.url().should('include', '/product-category/windsurfing/')
    cy.get(selectors.productList.productItems).should('have.length.greaterThan', 0)
  })

  it('#03 | Wyszukiwarka: wyszukiwanie frazy yoga zwraca produkty', () => {
    cy.visit('/')
    cy.get(selectors.nav.searchField).type('yoga{enter}')
    cy.get(selectors.productList.productItems).should('have.length.greaterThan', 0)
    cy.get(selectors.productList.productTitle).first().should('be.visible')
  })

  it('#04 | Strona glowna: produkty wyprzedazowe maja badge Promocja!', () => {
    cy.visit('/')
    cy.get(selectors.home.onSaleBadge).should('be.visible').each(($badge) => {
      cy.wrap($badge).should('contain.text', 'Promocja!')
    })
  })

  it('#05 | Strona produktu: widoczne tytul i cena produktu', () => {
    cy.visit('/product/egipt-el-gouna/')
    cy.get(selectors.productPage.title).should('be.visible').and('not.be.empty')
    cy.get(selectors.productPage.price).should('be.visible').and('contain', '3 400')
  })

  it('#06 | Strona produktu: dodanie produktu aktualizuje koszyk', () => {
    cy.visit('/product/egipt-el-gouna/')
    cy.get(selectors.productPage.addToCartBtn).click()
    cy.get(selectors.nav.cartCount, { timeout: 8000 }).should('contain', '1')
  })

  it('#07 | Koszyk: zmiana ilosci produktu i aktualizacja', () => {
    const productData: CartProduct = {
      quantity: '1'
    };

    cy.intercept('POST', '/?wc-ajax=add_to_cart').as('addToCart');

    cy.visit('/');
    cy.addToCartAndVerify(productData);

    cy.wait('@addToCart');
    cy.wait(1000);

    cy.get(selectors.nav.cartLink).click();

    cy.get(selectors.cart.cartTable, { timeout: 15000 }).should('be.visible');

    cy.get(selectors.cart.quantityInput)
      .first()
      .clear()
      .type('2');

    cy.get(selectors.cart.updateCartBtn).click();

    cy.get(selectors.cart.updatedMsg, { timeout: 10000 })
      .should('be.visible')
      .and('contain', 'Koszyk zaktualizowany');
  });

  it('#08 | Koszyk: usuniecie produktu powoduje wyswietlenie pustego koszyka', () => {
    cy.visit('/product/egipt-el-gouna/')
    cy.get(selectors.productPage.addToCartBtn).click()
    cy.get(selectors.nav.cartCount, { timeout: 8000 }).should('contain', '1')
    cy.get(selectors.nav.cartLink).click()
    cy.get(selectors.cart.removeBtn, { timeout: 10000 }).first().click()
    cy.get(selectors.cart.emptyCartMsg, { timeout: 8000 }).should('be.visible')
  })

  it('#09 | Logowanie: bledne dane wyswietlaja komunikat o bledzie', () => {
    cy.login(invalidUser)
    cy.get(selectors.account.loginError).should('be.visible').find('li').first().should('not.be.empty')
  })

  it('#10 | Sidebar koszyka: linki kategorii nawiguja poprawnie', () => {
    cy.visit('/koszyk/')
    cy.get(selectors.sidebar.categoryWidgetLinks).should('be.visible').and('have.length.greaterThan', 0)
    cy.get(selectors.sidebar.categoryWidgetLinks).then(($links) => {
      const hrefs = [...$links].map((el) => el.getAttribute('href'))
      hrefs.forEach((href) => {
        expect(href).to.include('/product-category/')
      })
    })
  })

  it('#11 | Wlasna komenda: addToCartAndVerify dodaje produkt i sprawdza licznik', () => {
    cy.visit('/product-category/windsurfing/')
    cy.addToCartAndVerify(cartProduct)
  })

})