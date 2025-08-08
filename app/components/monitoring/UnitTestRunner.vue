<template>
  <div class="my-4">
    <UButton @click="runTest" :loading="loading" color="primary">
      Rodar teste unitário
    </UButton>
    <div v-if="result" class="mt-4">
      <div v-if="result.success" class="text-green-600 font-bold">✅ Teste passou!</div>
      <div v-else class="text-red-600 font-bold">❌ Teste falhou: {{ result.error }}</div>
      <pre class="bg-gray-100 p-2 rounded mt-2 text-xs">{{ result.output }}</pre>
    </div>
  </div>
</template>

<script setup lang="ts">
// ATENÇÃO: Isso só funciona no ambiente de desenvolvimento e client-side!
// Vitest não foi feito para rodar no browser, mas é possível rodar testes simples assim:

import { ref } from 'vue'

const loading = ref(false)
const result = ref<{ success: boolean, output: string, error?: string } | null>(null)

async function runTest() {
  loading.value = true
  result.value = null

  try {
    // Exemplo de teste unitário simples
    // Você pode importar funções reais do seu projeto aqui
    function soma(a: number, b: number) { return a + b }

    let output = ''
    let success = false

    // Simula um teste
    if (soma(2, 2) === 4) {
      output = 'soma(2, 2) === 4'
      success = true
    } else {
      output = 'soma(2, 2) !== 4'
      success = false
    }

    result.value = { success, output }
  } catch (e: any) {
    result.value = { success: false, output: '', error: e.message }
  } finally {
    loading.value = false
  }
}
</script>