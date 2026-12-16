import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useContactStore = defineStore('contact', () => {
  const messages = ref([])

  const messageCount = computed(() => messages.value.length)

  function addMessage(message) {
    messages.value.push(message)
  }

  function removeMessage(index) {
    messages.value.splice(index, 1)
  }

  return { messages, messageCount, addMessage, removeMessage }
})