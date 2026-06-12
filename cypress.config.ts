import { defineConfig } from 'cypress'

export default defineConfig({
  e2e: {
    baseUrl: 'https://fakestore.testelka.pl',
    viewportWidth: 1280,
    viewportHeight: 720,
    setupNodeEvents(on, config) {},
  },
})
