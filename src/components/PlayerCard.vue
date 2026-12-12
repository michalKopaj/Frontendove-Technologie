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
  <RouterLink :to="{ name: 'player', params: { slug: player.slug } }" class="card player-card">
    <span class="player-card__rank">{{ player.tour }} #{{ player.ranking }}</span>
    <h3>{{ player.name }}</h3>
    <p class="muted">{{ player.country }}</p>
    <p>Tituly: <strong>{{ player.titles }}</strong> · Výhry: <strong>{{ winRate }} %</strong></p>
  </RouterLink>
</template>