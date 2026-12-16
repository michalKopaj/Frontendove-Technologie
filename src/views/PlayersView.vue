<script setup>
import { ref, computed } from 'vue'
import { usePlayerStore } from '@/stores/players'
import PlayerCard from '@/components/PlayerCard.vue'

const playerStore = usePlayerStore()
const tour = ref('all')

const filteredPlayers = computed(() => {
  if (tour.value === 'all') {
    return playerStore.players
  }
  return playerStore.players.filter((player) => player.tour === tour.value)
})
</script>

<template>
    <div class="container py-4">
        <h1>Hráči</h1>
        <div class="tz-pills d-inline-flex mb-4">
            <button class="btn rounded-pill" :class="{ 'btn-primary': tour === 'all' }" @click="tour = 'all'">Všetci</button>
            <button class="btn rounded-pill" :class="{ 'btn-primary': tour === 'ATP' }" @click="tour = 'ATP'">ATP</button>
            <button class="btn rounded-pill" :class="{ 'btn-primary': tour === 'WTA' }" @click="tour = 'WTA'">WTA</button>
        </div>
        <p class="text-muted">Počet hráčov: {{ filteredPlayers.length }}</p>
        <div v-if="filteredPlayers.length > 0" class="row g-3">
            <div v-for="player in filteredPlayers" :key="player.id" class="col-12 col-sm-6 col-lg-3">
                   <PlayerCard :player="player" />
            </div>
        </div>

        <p v-else class="text-muted">Žiadni hráči.</p>
    </div>

    </template>