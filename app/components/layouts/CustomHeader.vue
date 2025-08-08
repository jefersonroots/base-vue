<template>
  <nav class="bg-white border-gray-200 dark:bg-gray-900">
    <div class="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
      <!-- Logo -->
      <NuxtLink to="/" class="flex items-center space-x-3 rtl:space-x-reverse">
       <img src="@/assets/icons/frank.png" alt="English" class="w-10 h-10 rounded-full me-3">
        <h1 class="self-center text-2xl font-semibold whitespace-nowrap text-[#13453d] dark:text-white">{{ $t('common.project') }}</h1>
      </NuxtLink>
      <!-- Idioma e dark mode -->
      <div class="flex items-center md:order-2 space-x-2 md:space-x-0 rtl:space-x-reverse">
        <!-- Idioma Dropdown -->
        <div class="relative">
          <LayoutsLanguageButton  />
        </div>
        <ClientOnly v-if="!colorMode?.forced">
          <UButton
:icon="isDark ? 'i-lucide-moon' : 'i-lucide-sun'" data-test="theme-toggle" color="neutral" variant="ghost" class="ml-2"
            @click="isDark = !isDark" />
          <template #fallback>
            <div class="size-8" />
          </template>
        </ClientOnly>
        <button
type="button"
          class="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-500 rounded-lg md:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600"
          aria-controls="navbar-language" :aria-expanded="showMenu" @click="toggleMenu">
          <span class="sr-only">Open main menu</span>
          <svg class="w-5 h-5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 17 14">
            <path
stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M1 1h15M1 7h15M1 13h15" />
          </svg>
        </button>
      </div>
      <!-- Links -->
      <div
id="navbar-language"
        :class="['items-center justify-between w-full md:flex md:w-auto md:order-1', showMenu ? '' : 'hidden']">
        <ul class="flex flex-col font-medium p-4 md:p-0 mt-4 border border-gray-100 rounded-lg bg-gray-50 md:space-x-8 rtl:space-x-reverse md:flex-row md:mt-0 md:border-0 md:bg-white dark:bg-gray-800 md:dark:bg-gray-900 dark:border-gray-700">
          <li v-for="item in navigation" :key="item.name" class="relative">
            <!-- Item com dropdown -->
            <template v-if="item.children && item.children.length">
              <button 
                class="flex items-center justify-between w-full  md:px-0 text-gray-900 rounded-sm hover:bg-gray-100 md:hover:bg-transparent md:hover:text-green-700 dark:text-white md:dark:hover:text-green-500 dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent" 
                @click="toggleDropdown(item.name)"
              >
                {{ $t(item.name) }}
                <svg class="w-2.5 h-2.5 ms-2.5" aria-hidden="true" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div 
                v-show="openDropdowns[item.name]" 
                class="md:absolute md:left-0 md:mt-2 md:w-48 md:bg-white md:shadow-lg md:rounded-lg md:z-10 md:py-2 md:dark:bg-gray-800 border-2 border-green-950/15"
              >
                <NuxtLink 
                  v-for="child in item.children" 
                  :key="child.name"
                  :to="child.href"
                  class="block py-2  px-4 text-sm text-gray-700 hover:bg-gray-100 md:hover:bg-gray-50 dark:text-gray-200 dark:hover:bg-gray-700"
                 :class="child.current ? ' bg-green-200 dark:bg-red-900 dark:text-red-400' : ''"
                  @click="toggleDropdown(item.name)"
                >
                  {{ $t(child.name) }}
                </NuxtLink>
              </div>
            </template>
            
            <!-- Item sem dropdown -->
            <NuxtLink 
              v-else 
              :to="item.href"
              class="block py-2 px-3 md:p-0 text-gray-900 rounded-sm hover:bg-gray-100 md:hover:bg-transparent md:hover:text-green-700 dark:text-white md:dark:hover:text-green-500 dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent dark:border-gray-700"
              :class="item.current ? 'bg-green-700 text-white md:bg-transparent md:text-green-700 md:dark:text-green-500' : ''"
              aria-current="page"
            >
              {{ $t(item.name) }}
            </NuxtLink>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>

<script lang="ts" setup>
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'

const { locales, setLocale, locale } = useI18n()
const route = useRoute()

// Transforme navigation em um computed para reagir à rota atual
const navigation = computed(() => [
  { 
    name: 'common.home', 
    href: '/', 
    current: route.path === '/'}
  ,
  { 
    name: 'menu.analytics', 
    current: route.path.includes('/analytics'),
    children: [
      { 
        name: 'menu.analyticsUnitary', 
        href: '/analytics/unitary', 
        current: route.path === '/analytics/unitary' 
      },
      { 
        name: 'menu.analyticsIntegration', 
        href: '/analytics/integration', 
        current: route.path === '/analytics/integration' 
      },
      { 
        name: 'menu.analyticsEndToEnd', 
        href: '/analytics/end-to-end', 
        current: route.path === '/analytics/end-to-end' 
      }
    ]
  }
])

// Estado para controlar quais dropdowns estão abertos
const openDropdowns = ref({})

// Função para alternar o estado de um dropdown
function toggleDropdown(name) {
  openDropdowns.value = {
    ...openDropdowns.value,
    [name]: !openDropdowns.value[name]
  }
}

const colorMode = useColorMode()
const isDark = computed({
  get() {
    return colorMode.value === 'dark'
  },
  set(_isDark) {
    colorMode.preference = _isDark ? 'dark' : 'light'
  }
})

const showMenu = ref(false)
function toggleMenu() {
  showMenu.value = !showMenu.value
}

const showLangDropdown = ref(false)
function toggleLangDropdown() {
  showLangDropdown.value = !showLangDropdown.value
}

const localeNames = [
  { code: 'en-US', name: 'English' },
  { code: 'pt-BR', name: 'Português' }
]
const currentLocaleName = computed(() => {
  return localeNames.find(l => l.code === locale.value)?.name || locale.value
})
</script>

<style></style>