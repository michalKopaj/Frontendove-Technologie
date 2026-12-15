<script setup>
import { RouterLink } from 'vue-router'

defineProps({
  article: { type: Object, required: true },
  categoryName: { type: String, default: '' }
})

function formatDate(date) {
  return new Date(date).toLocaleDateString('sk-SK')
}
</script>

<template>
  <RouterLink :to="{ name: 'article', params: { slug: article.slug } }" class="card h-100 text-decoration-none">
    <div class="card-body d-flex flex-column">
      <span class="badge rounded-pill bg-primary-subtle text-info align-self-start mb-2">{{ categoryName }}</span>
      <h5 class="card-title">{{ article.title }}</h5>
      <p class="card-text text-muted">{{ article.perex }}</p>
      <small class="text-muted mt-auto">{{ formatDate(article.published_at) }}</small>
    </div>
  </RouterLink>
</template>