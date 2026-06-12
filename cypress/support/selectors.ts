// cypress/support/selectors.ts
// Selektory wyciągnięte ręcznie ze struktury DOM strony fakestore.testelka.pl

export const selectors = {
  // ─── Nawigacja ─────────────────────────────────────────────────────────────
  nav: {
    mainMenu: '#menu-menu',
    shopLink: '#menu-item-198 a',
    cartLink: '#menu-item-200 a',
    myAccountLink: '#menu-item-201 a',
    cartContents: 'a.cart-contents',
    cartCount: 'a.cart-contents .count',
    searchField: '#woocommerce-product-search-field-0',
    searchButton: '.woocommerce-product-search button[type="submit"]',
  },

  // ─── Strona główna ─────────────────────────────────────────────────────────
  home: {
    pageTitle: 'h1.entry-title',
    categorySection: 'section.storefront-product-categories',
    categoryItems: 'section.storefront-product-categories li.product-category',
    categoryLinks: 'section.storefront-product-categories a[aria-label]',
    onSaleSection: 'section.storefront-on-sale-products',
    onSaleProducts: 'section.storefront-on-sale-products li.product',
    onSaleBadge: 'section.storefront-on-sale-products span.onsale',
    newestSection: 'section.storefront-recent-products',
    popularSection: 'section.storefront-popular-products',
    bestsellersSection: 'section.storefront-best-selling-products',
  },

  // ─── Lista produktów (sklep / kategoria) ───────────────────────────────────
  productList: {
    productItems: 'ul.products li.product',
    productTitle: 'h2.woocommerce-loop-product__title',
    productPrice: 'span.price',
    addToCartBtn: 'a.add_to_cart_button',
    onSaleBadge: 'span.onsale',
    productLink: 'a.woocommerce-loop-product__link',
  },

  // ─── Strona produktu ───────────────────────────────────────────────────────
  productPage: {
    title: 'h1.product_title',
    price: 'p.price',
    addToCartBtn: 'button.single_add_to_cart_button',
    quantityInput: 'input.qty',
    onSaleBadge: 'span.onsale',
    description: 'div.woocommerce-product-details__short-description',
  },

  // ─── Koszyk ────────────────────────────────────────────────────────────────
  cart: {
    cartTable: 'table.woocommerce-cart-form__contents',
    cartRows: 'tr.woocommerce-cart-form__cart-item',
    productName: 'td.product-name a',
    quantityInput: 'td.product-quantity input.qty',
    removeBtn: 'td.product-remove a.remove',
    updateCartBtn: 'button[name="update_cart"]',
    updatedMsg: '.woocommerce-message',
    cartTotal: 'td.cart-subtotal .woocommerce-Price-amount',
    emptyCartMsg: '.cart-empty',
    returnToShopBtn: '.wc-backward',
    proceedToCheckoutBtn: '.checkout-button',
  },

  // ─── Moje konto / logowanie ────────────────────────────────────────────────
  account: {
    loginUsernameInput: '#username',
    loginPasswordInput: '#password',
    loginBtn: 'button[name="login"]',
    loginError: 'ul.woocommerce-error',
    loginForm: 'form.woocommerce-form-login',
  },

  // ─── Sidebar / widgety ─────────────────────────────────────────────────────
  sidebar: {
    categoryWidget: '#woocommerce_product_categories-3',
    categoryWidgetLinks: '#woocommerce_product_categories-3 a',
  },
}
