<script setup>
import { usePlayersStore } from '@/stores/players'
import PlayerCard from '@/components/PlayerCard.vue'

const playersStore = usePlayersStore()
</script>

<template>
    <h1>hraci</h1>
    <SectionHeader/>
    <div class="row g-3">
        <PlayerCard v-for="player in playersStore.sortedByRanking"
        :key="player.id"
        :player="player"/>
    </div>

    </template>