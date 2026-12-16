<script setup>
import { RouterLink } from "vue-router";
const router=use
</script>


<template>
  <div class="container text-center py-5">
    <p class="display-1 fw-bold text-info">404</p>

    <h1>Stranka sa nenasla</h1>

    <RouterLink :to="{ name: 'home' }" class="btn btn-info mt-3">Späť domov </RouterLink>
  </div>
</template>
