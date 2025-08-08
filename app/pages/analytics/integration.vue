  <template>
    <div class="w-full max-w-4xl mx-auto p-4">
      <UCard variant="subtle">
        <template #header>
          <h1 class="text-2xl font-bold text-primary-50">{{ $t('menu.analyticsIntegration') }}</h1>
        </template>

        <div>Os testes de integração verificam como diferentes partes do seu aplicativo funcionam juntas, diferentemente
          dos
          testes unitários que testam componentes isolados.</div>

        <template #footer>
          <ul>
            <li>Objetivo: Testar interações entre múltiplos componentes, serviços ou módulos</li>
           <li>Escopo: Maior que testes unitários, menor que testes E2E (end-to-end)</li>
           <li>Foco: Fluxos de trabalho e processos completos dentro do aplicativo</li>
          </ul>
          <ul>
            <li>
              executando no terminal: npm run test:e2e 
            </li>
          </ul>
        </template>
      </UCard>
    </div>
  </template>

<script lang="ts" setup>

</script>

<style></style>