<script setup>
import { computed } from 'vue'

const props = defineProps({
  tournament: { type: Object, required: true }
})
const status = computed(() => {
  const today = new Date().toISOString().slice(0, 10)
  if (today < props.tournament.start_date) {
    return 'Pripravuje sa'
  } else if (today > props.tournament.end_date) {
    return 'Odohrany'
  } else {
    return 'Prave prebieha'
  }
})
function formatDate(date) {
  return new Date(date).toLocaleDateString('sk-SK')
}
</script>

<template>
  <article class="card h-100">
    <div class="card-body d-flex flex-column">
      <div class="d-flex justify-content-between align-items-center mb-2">
        <span class="badge rounded-pill text-bg-info">{{ tournament.surface }}</span>
        <small class="text-muted">{{ status }}</small>
      </div>
      <h5 class="card-title mb-1">{{ tournament.name }}</h5>
      <p class="text-muted mb-2">{{ tournament.location }}</p>
      <p class="fw-semibold mb-2">{{ formatDate(tournament.start_date) }} – {{ formatDate(tournament.end_date) }}</p>
      <p class="small">{{ tournament.description }}</p>
      <p class="mt-auto pt-2 border-top mb-0">
        Prize money: <strong>{{ tournament.prize_money.toLocaleString('sk-SK') }} $</strong>
      </p>
    </div>
  </article>
</template>