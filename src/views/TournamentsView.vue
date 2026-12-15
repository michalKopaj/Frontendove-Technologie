<script setup>
import { useTournamentStore } from '@/stores/tournaments'
import TournamentCard from '@/components/TournamentCard.vue'

const tournamentStore = useTournamentStore()
</script>

<template>
  <div class="container py-4">
    <h1>Turnaje</h1>
    <p class="text-muted">Kalendár sezóny Masters 1000</p>

    <div class="row g-3">
      <div v-for="tournament in tournamentStore.tournaments" :key="tournament.id" class="col-12 col-md-6 col-lg-4">
        <TournamentCard :tournament="tournament" />
      </div>
    </div>
  </div>
</template>