<script setup>
import { useArticleStore } from '@/stores/articles'
import ArticleCard from '@/components/ArticleCard.vue'

const articleStore = useArticleStore()
</script>

<template>
  <div class="container py-4">
    <h1>Články</h1>
    <p class="text-muted">Novinky a zaujímavosti zo sveta tenisu</p>

    <div class="row g-3">
      <div v-for="article in articleStore.articles" :key="article.id" class="col-12 col-md-6 col-lg-4">
        <ArticleCard :article="article" :category-name="articleStore.getCategoryName(article.category_id)" />
      </div>
    </div>
  </div>
</template>