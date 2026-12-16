<script setup>
import {computed} from 'vue'
import {useRouter} from 'vue-router'
import {usePlayerStore} from '@/stores/players'
import StatBox from '@/components/StatBox.vue'


const props = defineProps({
  slug: { type: String, required: true }
})
const router = useRouter()
const playerStore = usePlayerStore()


const player = computed(() => playerStore.getPlayer(props.slug))


const winRate = computed(() => {
  return Math.round((player.value.matches_won / player.value.matches_played) * 100)
})

function goBack()
{router.push({name:'players'})}

</script>
<template>
    <div class="container py-4">
        <button class="btn btn-outline-info mb-3" @click="goBack()"> Spät na hráčov</button>
        <div v-if="player">
         <div class="card bg-primary-subtle border-0 mb-4">
             <div class="card-body p-4">
                <span class="badge text-big-info">{{player.tour}}</span>
                <h1 class="mt-2 mb-1">{{player.name}}</h1>
                <p class="text-muted">{{player.country}} narodeny {{ new Date(player.birth_date).toLocaleDateString('sk-SK') }}</p>
                <p class="mb-0">{{ player.bio }}</p>
             </div>
         </div>
        <div class="row g-3">
            <div class="col-6 col-md-3"><StatBox label="Rebríček" :value="'#' + player.ranking" /></div>
            <div class="col-6 col-md-3"><StatBox label="Tituly" :value="player.titles" /></div>
            <div class="col-6 col-md-3"><StatBox label="Zápasy" :value="player.matches_played" /></div>
            <div class="col-6 col-md-3"><StatBox label="Úspešnosť" :value="winRate + ' %'" /></div>
      </div>
    </div>
    <p v-else class="alert alert-warning">takyto hrac neexistuje</p>
    </div>
</template>
