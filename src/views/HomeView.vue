<script setup>
import {computed} from 'vue'
import {RouterLink} from 'vue-router'
<<<<<<< Updated upstream
import {usePlayersStore} from '@/stores/players'
import { useTournamentsStore } from '@/stores/tournaments';
import { useArticlesStore } from '@/stores/articles'
import SectionHeader from '@/components/sectionHeader.vue'
import StatTile from '@/components/StatTile.vue'
=======
import {usePlayerStore} from '../stores/players'
import { useTournamentStore } from '../stores/tournaments';
import { useArticleStore } from '../stores/articles'
import StatBox from '@/components/StatBox.vue'
>>>>>>> Stashed changes
import PlayerCard from '@/components/PlayerCard.vue'

const playerStore = usePlayerStore()
const tournamentStore = useTournamentStore()
const articleStore = useArticleStore()
</script>


<template>
    <section class="bg-primary-subtle border-bottom">
        <div class="container py-5">
            <p class="text-uppercase small fw-bold mb-1">Tenisovy magazin</p>
            <h1 class="display-5 fw-bold">vsetko zo sveta tenisu na jedno kurte</h1>
            <p class="lead">hraci,turnaje sezony a clanky o ATP WTA aj Grand slamoch</p>
            <RouterLink :to="{ name: 'players' }" class="btn btn-light btn-lg">Rebricek hracov</RouterLink>
        </div>
    </section>
    <div class="stats">
    <StatBox label="Hráčov" :value="playerStore.playerCount" />
    <StatBox label="Turnajov" :value="tournamentStore.tournamentCount" />
    <StatBox label="Prize money spolu" :value="tournamentStore.totalPrizeMoney.toLocaleString('sk-SK') + ' $'" />
    <StatBox label="Článkov" :value="articleStore.articleCount" />
  </div>


</template>        