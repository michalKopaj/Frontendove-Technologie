<script setup>
import { RouterLink } from 'vue-router'
import { useThemeStore} from '../stores/theme'
const themeStore = useThemeStore()
</script>

<template>
  <header class="container pt-3"> 
    <nav class="tz-nav d-flex align-items-center justify-content-between flex-wrap gap-3 px-4 py-2">
        <RouterLink :to="{ name: 'home' }" class="navbar-brand fw-bold d-flex align-items-center gap-2">TennisZone</RouterLink>
        <div class="tz-pills ">
          <RouterLink :to="{ name: 'home' }"  active-class="active">Domov</RouterLink>
          <RouterLink :to="{ name: 'players' }" active-class="active">Hráči</RouterLink>
          <RouterLink :to="{ name: 'tournaments' }"  active-class="active">Turnaje</RouterLink>
          <RouterLink :to="{ name: 'articles' }"  active-class="active">Články</RouterLink>
          <RouterLink :to="{ name: 'contact' }"  active-class="active">Kontakt</RouterLink>
        </div>
        <button class="tz-theme" @click="themeStore.toggleTheme()">
          <svg v-if="themeStore.isDark" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M6.3 17.7l-1.4 1.4M19.1 4.9l-1.4 1.4" />
          </svg>
          <svg v-else viewBox="0 0 24 24">
            <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z" />
          </svg>
        </button>
      </nav>
  </header>
</template>