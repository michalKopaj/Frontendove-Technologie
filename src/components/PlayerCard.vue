<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'

const props = defineProps({
  player: { type: Object, required: true }
})
const winRate = computed(() => {
  return Math.round((props.player.matches_won / props.player.matches_played) * 100)
})
</script>
<template>
  <RouterLink :to="{ name: 'player', params: { slug: player.slug } }" class="card h-100 text-center text-decoration-none">
    <div class="card-body">
        <span class="badge rounded-pill bg-primary-subtle text-info">{{ player.tour }} #{{ player.ranking }}</span>
        <h3 class="card-title text-dark mb-0">{{ player.name }}</h3>
        <p class="text-muted">{{ player.country }}</p>
        <p class="small mb-0">Tituly: <strong>{{ player.titles }}</strong> · Výhry: <strong>{{ winRate }} %</strong></p>
    </div>
  </RouterLink>
</template>