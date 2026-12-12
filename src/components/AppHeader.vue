<script setup>
import { RouterLink, useRoute } from "vue-router";
</script>
<template>
  <header class="header">
    <div class="header_container">
      <RouterLink :to="{name: 'home'}" class="logo">TennisZone

      </RouterLink>
      <nav class="nav">
        <RouterLink :to="{name: 'home'}">Domov</RouterLink>
        <RouterLink :to="{name:'players'}">Hraci</RouterLink>
      </nav>
    </div> 
  </header>   
</template>
