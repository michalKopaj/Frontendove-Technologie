import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import playersData from '../data/players.json'

export const usePlayerStore = defineStore('playerStore', () => {
     const players = ref(playersData)
    
     const playerCount = computed(() => players.value.length)
     const topPlayers = computed(() => players.value.filter((player) => player.ranking <= 2))

     const countries = computed(() => {
        const list = []
        for (const player of players.value) {
            if (!list.includes(player.country)) {
             list.push(player.country)
      }
    }
    return list.sort()
  })
  function getPlayer(slug) {
    return players.value.find((player) => player.slug === slug)
  }
  return { players, playerCount, topPlayers,countries, getPlayer}
})