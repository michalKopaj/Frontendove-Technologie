<script setup>
import { RouterLink } from 'vue-router'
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
        
      </nav>
  </header>
</template>