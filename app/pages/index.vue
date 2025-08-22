<script setup lang="ts">
</script>

<template>
  <div class="home-container">
    <h1>Welcome to Your Space!</h1>
    <div class="button-group">
      <NuxtLink to="/todo" class="big-btn">Todo</NuxtLink>
      <NuxtLink to="/journal" class="big-btn">Journal</NuxtLink>
    </div>
  </div>
</template>

<style scoped>
.home-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 100px;
}
.button-group {
  display: flex;
  gap: 40px;
  margin-top: 40px;
}
.big-btn {
  font-size: 2rem;
  padding: 40px 80px;
  background: #6d2d7c;
  color: white;
  border-radius: 20px;
  text-decoration: none;
  box-shadow: 0 4px 16px rgba(0,0,0,0.2);
  transition: background 0.2s;
}
.big-btn:hover {
  background: #aa6aaf;
}
</style>