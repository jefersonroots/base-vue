  <template>
    <div class="w-full max-w-4xl mx-auto p-4">
      <UCard variant="subtle">
        <template #header>
          <h1 class="text-2xl font-bold text-primary-50">{{ $t('menu.analyticsUnitary') }}</h1>
        </template>

        <div> Testes unitários servem para testar componentes isoladamente (funções, métodos ou componentes Vue)
          garantindo que
          cada parte do seu código funciona corretamente por si só.</div>

        <template #footer>
            <MonitoringUnitTestRunner />
        </template>
      </UCard>
    </div>
  </template>

<script lang="ts" setup>

</script>

<style></style>