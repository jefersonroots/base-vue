
/*global describe, cy, it*/
/*eslint no-undef: "error"*/
describe('Theme Toggle', () => {
  it('Should detect current theme and toggle to the other', () => {
    cy.visit('/')

    cy.get('html').then(($html) => {
      const isDarkMode = $html.hasClass('dark')
      cy.log(`Tema inicial: ${isDarkMode ? 'escuro' : 'claro'}`)

      cy.get('[data-test="theme-toggle"]').click()

      if (isDarkMode) {
        cy.get('html').should('not.have.class', 'dark')
        cy.log('Mudou para o tema claro com sucesso')
      } else {
        cy.get('html').should('have.class', 'dark')
        cy.log('Mudou para o tema escuro com sucesso')
      }
    })
  })
})