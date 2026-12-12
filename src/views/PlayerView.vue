<script setup>
import {computed} from 'vue'
import {useRouter} from 'vue-router'
import {usePlayerStore} from '@/stores/players'



const props = defineProps({
  slug: { type: String, required: true }
})
const router = useRouter()
const playerStore = usePlayerStore()
const player = computed(() => playerStore.getPlayer(props.slug))
const winRate = computed(() => {
  return Math.round((player.value.matches_won / player.value.matches_played) * 100)
})

function goBack(){router.push({name:'players'})}

</script>
<template>
    <button class="btn back" @click="goBack()"> spat na hracov</button>
    <div v-if="player">
        <div>
            <span>{{player.tour}}</span>
            <h1>{{player.name}}</h1>
            <p class="">{{player.country}} narodeny {{ new Date(player.birth_date).toDateString(sk-SK) }}</p>
            <p>{{ player.bio }}</p>
        </div>
        <div class="stats">
            <StatBox label="Rebricek" :value="'#' + player.ranking" />
            <StatBox label="Najvyssie" :value="'#' + player.career_high" />
            <StatBox label="Tituly" :value="player.titles" />
            <StatBox label="Zapasy" :value="player.matches_played" />
            <StatBox label="Vyhry" :value="player.matches_won" />
            <StatBox label="uspesnost" :value="winRate + ' %'" />
            <StatBox label="Prize money" :value="player.prize_money" />

        </div>
    </div>
    <p v-else>takyto hrac neexistuje</p>
</template>
