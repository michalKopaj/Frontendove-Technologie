<script setup>
import {computed} from 'vue'
import {RouterLink} from 'vue-router'
import {usePlayersStore} from '@/stores/players'
import { useTournamentsStore } from '@/stores/tournaments';
import { useArticlesStore } from '@/stores/articles'
import SectionHeader from '@/components/sectionHeader.vue'
import StatTile from '@/components/StatTile.vue'
import PlayerCard from '@/components/PlayerCard.vue'

const playerStore = usePlayerStore()
const tournamentStore = useTournamentStore()
const articleStore = useArticleStore()
</script>


<template>
    <section class="">
        <p class="">Tenisovy magazin</p>
        <h1>vsetko zo sveta tenisu na jedno kurte</h1>
        <p>hraci,turnaje sezony a clanky o ATP WTA aj Grand slamoch</p>
    </section>
    <div class="stats">
    <StatBox label="Hráčov" :value="playerStore.playerCount" />
    <StatBox label="Turnajov" :value="tournamentStore.tournamentCount" />
    <StatBox label="Prize money spolu" :value="tournamentStore.totalPrizeMoney.toLocaleString('sk-SK') + ' $'" />
    <StatBox label="Článkov" :value="articleStore.articleCount" />
  </div>


</template>        