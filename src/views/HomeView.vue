<script setup>
import {RouterLink} from 'vue-router'
import {usePlayerStore} from '../stores/players'
import { useTournamentStore } from '../stores/tournaments';
import { useArticleStore } from '../stores/articles'
import StatBox from '@/components/StatBox.vue'
import PlayerCard from '@/components/PlayerCard.vue'
import ArticleCard from '@/components/ArticleCard.vue'
import TournamentCard from '@/components/TournamentCard.vue'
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



    <div class="container py-4">
    <div class="row g-3">
      <div class="col-6 col-md-3">
        <StatBox label="Hráčov" :value="playerStore.playerCount" />
      </div>
      <div class="col-6 col-md-3">
        <StatBox label="Turnajov" :value="tournamentStore.tournamentCount" />
      </div>
      <div class="col-6 col-md-3">
        <StatBox label="Prize money spolu" :value="tournamentStore.totalPrizeMoney.toLocaleString('sk-SK') + ' $'" />
      </div>
      <div class="col-6 col-md-3">
        <StatBox label="Článkov" :value="articleStore.articleCount" />
      </div>
    </div>

    <h2 class="mt-5 mb-3">Top hráči ATP a WTA</h2>
    <div class="row g-3">
      <div v-for="player in playerStore.topPlayers" :key="player.id" class="col-12 col-sm-6 col-lg-3">
        <PlayerCard :player="player" />
      </div>
    </div>

    <div class="d-flex justify-content-between align-items-baseline mt-5 mb-3">
      <h2 class="mb-0">Turnaje sezóny</h2>
      <RouterLink :to="{ name: 'tournaments' }" class="link-info fw-semibold">Kalendár →</RouterLink>
    </div>
    <div class="row g-3">
      <div v-for="tournament in tournamentStore.tournaments.slice(0, 3)" :key="tournament.id" class="col-12 col-md-6 col-lg-4">
        <TournamentCard :tournament="tournament" />
      </div>
    </div>
    
    
    <div class="d-flex justify-content-between align-items-baseline mt-5 mb-3">
      <h2 class="mb-0">Najnovšie články</h2>
      <RouterLink :to="{ name: 'articles' }" class="link-info fw-semibold">Všetky články </RouterLink>
    </div>
    <div class="row g-3">
      <div v-for="article in articleStore.latestArticles" :key="article.id" class="col-12 col-md-6 col-lg-4">
        <ArticleCard :article="article" :category-name="articleStore.getCategoryName(article.category_id)" />
      </div>
    </div>
  </div>
  
</template>        