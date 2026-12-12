<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { usePlayersStore } from '@/stores/players'
import PlayerAvatar from '@/components/PlayerAvatar.vue'
import PlayerCard from '@/components/PlayerCard.vue'
import StatTile from '@/components/StatTile.vue'
import SectionHeader from '@/components/SectionHeader.vue'

const props=defineProps({
    id:{type:String,required:true},


})

const playersStore=usePlayerStore()

const player=computed(()=>playersStore.byId(props.id))

const stats=computed(()=>{
    const p=player.value
    return[
    { label: `Rebríček ${p.tour}`, value: `#${p.ranking}` },
    { label: 'Najvyššie', value: `#${p.career_high}` },
    { label: 'Tituly', value: p.titles },
    { label: 'Zápasy', value: p.matches_played },
    { label: 'Výhry', value: p.matches_won },
    { label: 'Úspešnosť', value: `${winRate(p)} %` },
    { label: 'Prize money', value: p.prize_money },
  ]


    ]


})