/// <reference types="cypress" />
describe('Home Page', () => {
  it('Should visit home page', () => {
    cy.visit('/')
    cy.contains('Frank Project').should('be.visible')
  })

  it('Should switch language', () => {
    cy.visit('/')
    
    // Usar o seletor data-test específico
    cy.get('[data-test="language-switch"]').click()
    
    // Aguardar explicitamente para o dropdown abrir
    cy.wait(500)
    
    // Usar o seletor data-test específico para a opção de idioma
    cy.get('[data-test="language-option-en-US"]')
      .click({force: true})  // Force o clique mesmo se parcialmente visível
      
    // Verificar o resultado após a troca
    cy.contains('Unit Test').should('be.visible')
  })
})

describe('Theme Toggle', () => {
  it('Should detect current theme and toggle to the other', () => {
    cy.visit('/')
    
    // Verificar qual tema está ativo inicialmente
    cy.get('html').then(($html) => {
      const isDarkMode = $html.hasClass('dark')
      cy.log(`Tema inicial: ${isDarkMode ? 'escuro' : 'claro'}`)
      
      // Clicar no botão para alternar o tema
      cy.get('[data-test="theme-toggle"]').click()
      
      // Verificar se o tema foi alterado para o oposto
      if (isDarkMode) {
        // Se estava no modo escuro, deve mudar para claro
        cy.get('html').should('not.have.class', 'dark')
        cy.log('Mudou para o tema claro com sucesso')
      } else {
        // Se estava no modo claro, deve mudar para escuro
        cy.get('html').should('have.class', 'dark')
        cy.log('Mudou para o tema escuro com sucesso')
      }
    })
  })
})