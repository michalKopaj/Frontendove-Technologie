<script setup>
defineProps({
  label: { type: String, required: true },
  value: { type: [String, Number], required: true }
})
</script>

<template>
  <div class="card text-center h-100">
    <div class="card-body">
    <p class="fs-3 fw-bold text-info mb-0">{{ value }}</p>
    <p class="text-muted mb-0">{{ label }}</p>
  </div>
</div>
</template>