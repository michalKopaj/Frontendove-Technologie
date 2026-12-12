<script setup>
defineProps({
  label: { type: String, required: true },
  value: { type: [String, Number], required: true }
})
</script>

<template>
  <div class="card stat">
    <p class="stat__value">{{ value }}</p>
    <p class="label">{{ label }}</p>
  </div>
</template>