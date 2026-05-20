<template>
  <Suspense>

    <template #default>
      <router-view />
    </template>

    <template #fallback>
      <div class="loading">
        Loading Page...
      </div>
    </template>

  </Suspense>
</template>

<style scoped>
.loading {
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: #0b0f1a;
  color: white;
  font-size: 24px;
}
</style>