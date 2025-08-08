/*global describe, cy, it*/
/*eslint no-undef: "error"*/

/// <reference types="cypress" />

describe('Home Page', () => {
  it('Should visit home page', () => {
    cy.visit('/')
    cy.contains('Frank').should('be.visible')
  })
  it('deve abrir o menu dropdown e selecionar uma tela', () => {
    cy.visit('/')
    
    // Verificar se o botão de menu Analytics existe
    cy.contains('button', 'Análises').should('be.visible')
    
    // Clicar no botão para abrir o dropdown
    cy.contains('button', 'Análises').trigger('click')
    
    // Verificar se o dropdown abriu (usando a classe que aparece quando está visível)
    cy.get('.md\\:absolute').should('be.visible')
    
    // Verificar se as opções do dropdown estão visíveis
    cy.contains('Teste Unitário').should('be.visible')
    cy.contains('Teste de Integração').should('be.visible')
    cy.contains('Teste End-to-End').should('be.visible')
    
    // Clicar na opção de Teste Unitário
    cy.contains('Teste Unitário').click()
    
    // Verificar se foi navegado para a URL correta
    cy.url().should('include', '/analytics/unitary')
    
    // Verificar se o título da página está correto
    cy.contains('h1', 'Teste Unitário').should('be.visible')
  })
})
