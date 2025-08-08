<template>
  <div class="w-full max-w-4xl mx-auto p-4">
    <UCard variant="subtle">
      <template #header>
        <h1 class="text-2xl font-bold text-primary-50">{{ $t('menu.analyticsEndToEnd') }}</h1>
      </template>

      <div>
        Os testes End-to-End (E2E) simulam o comportamento de usuários reais, testando todo o aplicativo desde o frontend 
        até o backend. Eles validam se o sistema funciona como um todo, percorrendo fluxos completos de usuário.
      </div>

      <template #footer>
        <ul>
          <li>Objetivo: Testar o aplicativo inteiro como um usuário real faria</li>
          <li>Escopo: O mais amplo de todos os tipos de teste, abrange todas as camadas</li>
          <li>Foco: Comportamento completo da aplicação, incluindo navegação, interações e integrações externas</li>
          <li>Ferramentas: Cypress, Playwright, Selenium</li>
        </ul>
      </template>
    </UCard>
  </div>
</template>

<script lang="ts" setup>
// Sem lógica adicional necessária
</script>

<style></style>