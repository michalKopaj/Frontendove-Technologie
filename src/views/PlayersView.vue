<script setup>
import { usePlayerStore } from '@/stores/players'
import PlayerCard from '@/components/PlayerCard.vue'

const playerStore = usePlayerStore()
</script>

<template>
    <div class="container py-4">
        <h1>Hráči</h1>
        <div class="row g-3">
            <div v-for="player in playerStore.players" :key="player.id" class="col-12 col-sm-6 col-lg-3">
                <PlayerCard :player="player" />
            </div>
        </div>
    </div>

    </template>