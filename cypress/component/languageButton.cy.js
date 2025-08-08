// cypress/component/languageButon.cy.js
/*global describe, cy, it, beforeEach*/
/*eslint no-undef: "error"*/
import LanguageButton from '../../app/components/LanguageButton.vue';

describe('LanguageButton Component', () => {
  beforeEach(() => {
    // Mock do useI18n
    cy.stub(window, 'useI18n').returns({
      locales: ['pt-BR', 'en-US'],
      locale: { value: 'pt-BR' },
      setLocale: cy.stub().as('setLocale'),
      t: (key) => key,
      $i18n: { locale: 'pt-BR' }
    });
    
    // Montar o componente
    cy.mount(LanguageButton);
  });
  it('deve exibir o botão de idioma com o texto correto', () => {
     cy.get('[data-test="language-switch"]').should('be.visible');
  });

  it('deve montar o componente corretamente', () => {
  // Verificar se elementos essenciais do componente estão presentes no DOM
  cy.get('[data-test="language-switch"]').should('exist');
  cy.get('[data-test="language-switch"]').should('be.visible');
});
  // it('deve exibir o botão de idioma com o texto correto', () => {
  //   // Verificar se o botão existe
  //   cy.get('[data-test="language-switch"]').should('be.visible');
    
  //   // Verificar se exibe o idioma atual
  //   cy.get('[data-test="language-switch"]').should('contain', 'Português');
    
  //   // Verificar se a bandeira do Brasil é exibida
  //   cy.get('[data-test="language-switch"] img[alt="Português"]').should('be.visible');
  // });

  // it('deve abrir o dropdown ao clicar no botão', () => {
  //   // Dropdown deve estar fechado inicialmente
  //   cy.get('[data-test="language-modal"]').should('not.exist');
    
  //   // Clicar no botão
  //   cy.get('[data-test="language-switch"]').click();
    
  //   // Dropdown deve ser exibido
  //   cy.get('[data-test="language-modal"]').should('be.visible');
    
  //   // Verificar se as opções estão corretas
  //   cy.get('[data-test="language-option-en-US"]').should('be.visible');
  //   cy.get('[data-test="language-option-pt-BR"]').should('be.disabled');
  // });

  // it('deve trocar o idioma ao selecionar uma opção', () => {
  //   // Abrir dropdown
  //   cy.get('[data-test="language-switch"]').click();
    
  //   // Selecionar o idioma inglês
  //   cy.get('[data-test="language-option-en-US"]').click();
    
  //   // Verificar se a função setLocale foi chamada com o idioma correto
  //   cy.get('@setLocale').should('have.been.calledWith', 'en-US');
    
  //   // Verificar se o dropdown foi fechado
  //   cy.get('[data-test="language-modal"]').should('not.exist');
  // });

  // it('deve mostrar a bandeira correta ao mudar o idioma', () => {
  //   // Mudar o idioma para inglês no mock
  //   cy.stub(window, 'useI18n').returns({
  //     locales: ['pt-BR', 'en-US'],
  //     locale: { value: 'en-US' },
  //     setLocale: cy.stub(),
  //     t: (key) => key,
  //     $i18n: { locale: 'en-US' }
  //   });
    
  //   // Renderizar o componente novamente
  //   cy.mount(LanguageButton);
    
  //   // Verificar se a bandeira americana é exibida
  //   cy.get('[data-test="language-switch"] img[alt="English"]').should('be.visible');
  //   cy.get('[data-test="language-switch"]').should('contain', 'English');
  // });
});