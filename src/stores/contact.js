import { ref, computed, watch } from 'vue'
import { defineStore } from 'pinia'

export const useContactStore = defineStore('contact', () => {
  const messages = ref(JSON.parse(localStorage.getItem('messages')) || [])

  const messageCount = computed(() => messages.value.length)

  function addMessage(message) {
    messages.value.push(message)
  }

  function removeMessage(index) {
    messages.value.splice(index, 1)
  }
  watch(messages, (newValue) => {
    localStorage.setItem('messages', JSON.stringify(newValue))
  }, { deep: true })

  return { messages, messageCount, addMessage, removeMessage }
})