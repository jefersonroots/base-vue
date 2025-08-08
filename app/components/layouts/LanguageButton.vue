<template>
  <div class="relative">
    <button 
      type="button"
      class="inline-flex items-center font-medium justify-center px-4 py-2 text-sm text-gray-900 dark:text-white rounded-lg cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 dark:hover:text-white"
      @click="toggleDropdown"
      data-test="language-switch"
    >
      <img 
        v-if="locale === 'pt-BR'" 
        src="@/assets/icons/br.svg" 
        alt="Português"
        class="w-5 h-5 rounded-full me-3"
      >
      <img 
        v-else 
        src="@/assets/icons/us.svg" 
        alt="English" 
        class="w-5 h-5 rounded-full me-3"
      >
      {{ currentLocaleName }}
      <svg class="w-2.5 h-2.5 ms-2.5" aria-hidden="true" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
      </svg>
    </button>
    
    <div 
      v-if="showDropdown"
      data-test="language-modal"
      class="absolute right-0 z-50 my-2 w-40 text-base list-none bg-white divide-y divide-gray-100 rounded-lg shadow-sm dark:bg-gray-700"
    >
      <ul class="py-2 font-medium" role="none">
        <li v-for="loc in locales" :key="loc.code">
          <button
            :data-test="`language-option-${loc.code}`"
            class="w-full text-left block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-600 dark:hover:text-white"
            :disabled="loc.code === $i18n.locale" 
            @click="changeLocale(loc.code)"
          >
            {{ localeNames.find(l => l.code === loc.code)?.name || loc.code }}
          </button>
        </li>
      </ul>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'

const { locales, locale, setLocale } = useI18n()

const showDropdown = ref(false)

function toggleDropdown() {
  showDropdown.value = !showDropdown.value
}

function changeLocale(code: string) {
  setLocale(code)
  showDropdown.value = false
}

const localeNames = [
  { code: 'en-US', name: 'English' },
  { code: 'pt-BR', name: 'Português' }
]

const currentLocaleName = computed(() => {
  return localeNames.find(l => l.code === locale.value)?.name || locale.value
})
</script>