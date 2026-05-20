<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getPostById, type Post } from '../services/api'

const route = useRoute()
const router = useRouter()

const post = ref<Post | null>(null)
const loading = ref(true)

onMounted(async () => {
  try {
    const id = route.params.id as string
    post.value = await getPostById(id)
  } catch (err) {
    console.error(err)
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <div class="container">

    <button class="back-btn" @click="router.back()">
      ← Go Back
    </button>

    <p v-if="loading">Loading post...</p>

    <div v-if="post">
      <h1>{{ post.title }}</h1>

      <p class="content">
        {{ post.content }}
      </p>
    </div>

  </div>
</template>

<style scoped>
.container {
  padding: 30px;
  background: #0b0f1a;
  color: white;
  min-height: 100vh;
}

.back-btn {
  margin-bottom: 20px;
  padding: 10px 15px;
  border: none;
  background: white;
  border-radius: 8px;
  cursor: pointer;
}

.content {
  margin-top: 20px;
  line-height: 1.8;
}
</style>