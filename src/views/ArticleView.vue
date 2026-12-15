<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useArticleStore } from '@/stores/articles'

const props = defineProps({
  slug: { type: String, required: true }
})

const router = useRouter()
const articleStore = useArticleStore()

const article = computed(() => articleStore.getArticle(props.slug))

function goBack() {
  router.push({ name: 'articles' })
}
</script>

<template>
  <div class="container py-4" style="max-width: 800px">
    <button class="btn btn-outline-info mb-3" @click="goBack()">← Späť na články</button>

    <article v-if="article">
      <span class="badge rounded-pill bg-primary-subtle text-info">{{ articleStore.getCategoryName(article.category_id) }}</span>
      <h1 class="mt-2">{{ article.title }}</h1>
      <p class="text-muted">{{ article.author }} · {{ new Date(article.published_at).toLocaleDateString('sk-SK') }}</p>
      <p class="lead">{{ article.perex }}</p>
      <p v-for="(paragraph, index) in article.content" :key="index">{{ paragraph }}</p>
    </article>

    <p v-else class="alert alert-warning">Takýto článok neexistuje.</p>
  </div>
</template>