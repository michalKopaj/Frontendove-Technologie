<script setup>
import { usePlayersStore } from '@/stores/players'
import SectionHeader from '@/components/SectionHeader.vue'
import PlayerCard from '@/components/PlayerCard.vue'

const playersStore = usePlayersStore()
</script>

<template>
    <h1>hraci</h1>
    <SectionHeader/>
    <div class="grid-4">
        <PlayerCard v-for="player in playersStore.sortedByRanking"
        :key="player.id"
        :player="player"/>
    </div>

    </template>