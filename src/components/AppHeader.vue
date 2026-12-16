<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <nav class="navbar navbar-dark bg-info">
    <div class="container">
      <RouterLink :to="{ name: 'home' }" class="navbar-brand fw-bold d-flex align-items-center gap-2">
        <span class="logo-ball"></span>
        TennisZone
      </RouterLink>
      <div class="navbar-nav flex-row flex-wrap gap-1">
        <RouterLink :to="{ name: 'home' }" class="nav-link px-3" active-class="active">Domov</RouterLink>
        <RouterLink :to="{ name: 'players' }" class="nav-link px-3" active-class="active">Hraci</RouterLink>
        <RouterLink :to="{ name: 'tournaments' }" class="nav-link px-3" active-class="active">Turnaje</RouterLink>
        <RouterLink :to="{ name: 'articles' }" class="nav-link px-3" active-class="active">Články</RouterLink>
      </div>
    </div>
  </nav>
</template>