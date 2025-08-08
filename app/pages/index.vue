<template>
  <div>
    <h1>{{ $t('common.welcome') }}</h1>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
const message = ref(true);

onMounted(() => {
  console.log(message.value);
});
</script>
