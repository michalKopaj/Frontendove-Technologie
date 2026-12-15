import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import articlesData from '../data/articles.json'
import categoriesData from '../data/categories.json'

export const useArticleStore = defineStore('articleStore', () => {
    const articles=ref(articlesData)

    const categories=ref(categoriesData)

    const articleCount = computed(() => articles.value.length)

    const latestArticles = computed(() => articles.value.slice(0, 3))

    function getArticle(slug) {
        return articles.value.find((article) => article.slug === slug)
  }
  function getCategoryName(categoryId) {
    const category = categories.value.find((category) => category.id === categoryId)
    return category ? category.name : ''
  }
  return { articles, categories, articleCount, latestArticles, getArticle,getCategoryName}
})