/*global describe, cy, it*/
/*eslint no-undef: "error"*/

import LanguageButton from '../../app/components/layouts/LanguageButton.vue'

describe('LanguageButton Component', () => {
  beforeEach(() => {
    // Criar mock para o useI18n
    cy.stub(window, 'useI18n').returns({
      locales: ['pt-BR', 'en-US'],
      locale: { value: 'pt-BR' },
      setLocale: cy.stub().as('setLocale'),
      t: (key) => key
    })
    
    // Montar componente Vue
    cy.mount(LanguageButton)
  })

  it('deve fechar o dropdown quando clicar fora dele', () => {
    // Abrir o dropdown
    cy.get('[data-test="language-switch"]').click()
    cy.get('.absolute.right-0').should('be.visible')
    
    // Clicar fora do dropdown
    cy.get('body').click(0, 0)
    
    // Verificar se o dropdown foi fechado
    cy.get('.absolute.right-0').should('not.be.visible')
  })
  
  it('deve mostrar a bandeira correta conforme o idioma atual', () => {
    // Verificar bandeira inicial
    cy.get('[data-test="language-switch"] img[alt="Português"]').should('be.visible')
    
    // Simular mudança de idioma
    window.useI18n().locale.value = 'en-US'
    
    // Montar novamente para refletir a mudança
    cy.mount(LanguageButton)
    
    // Verificar se a bandeira mudou
    cy.get('[data-test="language-switch"] img[alt="English"]').should('be.visible')
  })
})