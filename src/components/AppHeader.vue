<script setup>
import { RouterLink, useRoute } from "vue-router";
</script>
<template>
  <nav class="navbar navbar-expand navbar-dark bg-primary">
    <div class="container">
      <RouterLink :to="{name: 'home'}" class="logo">TennisZone

      </RouterLink>
      <div class="navbar-nav">
        <RouterLink :to="{name: 'home'}">Domov</RouterLink>
        <RouterLink :to="{name:'players'}">Hraci</RouterLink>
      </div>
    </div> 
  </nav>   
</template>
