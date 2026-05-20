<script setup lang="ts">
import { ref, onErrorCaptured } from 'vue'

const error = ref<Error | null>(null)

onErrorCaptured((err) => {
  error.value = err as Error
  return false
})
</script>

<template>
  <div v-if="error">
    <h2>Something went wrong.</h2>
    <p>{{ error.message }}</p>
  </div>

  <slot v-else />
</template>