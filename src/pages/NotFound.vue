<template>
  <div class="not-found">
    <h1>404</h1>

    <p>Page Not Found</p>

    <router-link to="/" class="btn">
      Go Home
    </router-link>
  </div>
</template>

<style scoped>
.not-found {
  height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background: #0b0f1a;
  color: white;
}

.btn {
  margin-top: 20px;
  padding: 10px 20px;
  background: white;
  color: black;
  border-radius: 8px;
  text-decoration: none;
}
</style>