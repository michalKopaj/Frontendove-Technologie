<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import { useContactStore } from '../stores/contact'

const route = useRoute()
const contactStore = useContactStore()

const isAdmin = computed(() => route.query.user === '1')



const name = ref('')
const email = ref('')
const text = ref('')
const error = ref('')
const sent = ref(false)

const isDisabled = computed(() => name.value === '' || email.value === '' || text.value === '')

function sendForm() {
  if (name.value.length < 3) {
    error.value = 'Meno musí mať aspoň 3 znaky.'
    return
  }
  if (!email.value.includes('@')) {
    error.value = 'Email musí obsahovať @.'
    return
  }
  if (text.value.length < 10) {
    error.value = 'Správa musí mať aspoň 10 znakov.'
    return
  }

  contactStore.addMessage({
    id: Date.now(),
    name: name.value,
    email: email.value,
    text: text.value
  })

  error.value = ''
  sent.value = true
  name.value = ''
  email.value = ''
  text.value = ''
}
</script>

<template>
  <div class="container py-4">
    <div v-if="isAdmin">
      <h1>Správy od používateľov</h1>
      <p class="text-muted">Počet správ: {{ contactStore.messageCount }}</p>

      <p v-if="contactStore.messageCount === 0" class="text-muted">Zatiaľ žiadne správy.</p>

      <ul v-else class="list-group col-md-8">
        <li v-for="(message, index) in contactStore.messages" :key="message.id" class="list-group-item">
          <strong>{{ message.name }}</strong> <small class="text-muted">{{ message.email }}</small>
          <p class="mb-2">{{ message.text }}</p>
          <button class="btn btn-sm btn-outline-danger" @click="contactStore.removeMessage(index)">Vymazať</button>
        </li>
      </ul>
    </div>

    <div v-else>
      <h1>Kontakt</h1>
      <p class="text-muted">Napíšte nám otázku alebo tip na článok</p>

      <form class="card card-body col-md-7" @submit.prevent="sendForm">
        <div class="mb-3">
          <label class="form-label">Meno</label>
          <input v-model="name" type="text" class="form-control">
        </div>

        <div class="mb-3">
          <label class="form-label">Email</label>
          <input v-model="email" type="email" class="form-control">
        </div>

        <div class="mb-3">
          <label class="form-label">Správa</label>
          <textarea v-model="text" class="form-control" rows="4"></textarea>
        </div>

        <div v-if="error" class="alert alert-danger">{{ error }}</div>
        <div v-else-if="sent" class="alert alert-success">Ďakujeme, správa bola odoslaná.</div>

        <button type="submit" class="btn btn-primary rounded-pill" :disabled="isDisabled">Odoslať</button>
      </form>
    </div>
  </div>
</template>