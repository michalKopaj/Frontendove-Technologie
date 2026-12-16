import {defineStore} from 'pinia'
import {ref,computed} from 'vue'
import tournamentsData from '@/data/tournaments.json'

export const useTournamentStore =defineStore('torunamentStore',()=>{

const tournaments=ref(tournamentsData)

const tournamentCount=computed(()=>tournaments.value.length)

const totalPrizeMoney=computed(()=>{
  let sum=0
  for(const tournament of tournaments.value){
    sum+=tournament.prize_money
  }
  return sum
})

  return {tournaments,tournamentCount,totalPrizeMoney}
})
