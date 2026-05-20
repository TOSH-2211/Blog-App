<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { getPosts, type Post } from '../services/api'

const posts = ref<Post[]>([])
const loading = ref(true)

onMounted(async () => {
  try {
    posts.value = await getPosts()
  } catch (err) {
    console.error(err)
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <div class="container">
    <h1 class="title">Home Page</h1>

    <p v-if="loading">Loading posts...</p>

    <div class="grid">
      <div v-for="post in posts" :key="post.id" class="card">
        
        <span class="tag">ARTICLE</span>

        <h2 class="card-title">{{ post.title }}</h2>

        <p class="card-text">
          {{
            (post.excerpt || post.content || '')
              .slice(0, 120)
          }}...
        </p>

        <router-link class="btn" :to="`/post/${post.id}`">
          Read Article →
        </router-link>
      </div>
    </div>
  </div>
</template>

<style scoped>
.container {
  padding: 20px;
  color: white;
  background: #0b0f1a;
  min-height: 100vh;
}

.title {
  font-size: 28px;
  margin-bottom: 20px;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 20px;
}

.card {
  background: #121a2b;
  padding: 20px;
  border-radius: 16px;
}

.tag {
  font-size: 12px;
  background: #1f2a44;
  padding: 5px 10px;
  border-radius: 20px;
}

.card-title {
  margin: 10px 0;
  font-size: 20px;
}

.card-text {
  font-size: 14px;
  opacity: 0.8;
  margin-bottom: 15px;
}

.btn {
  display: inline-block;
  padding: 10px 15px;
  background: white;
  color: black;
  border-radius: 8px;
  text-decoration: none;
}
</style>