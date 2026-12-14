<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <header class="app-header">
    <h1 class="app-header__title">Task Board</h1>
    <nav aria-label="Main">
      <RouterLink to="/">Board</RouterLink>
      <RouterLink to="/about">About</RouterLink>
    </nav>
  </header>
  <main>
    <RouterView />
  </main>
</template>

<style scoped>
.app-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: var(--ds-space-6);
}
.app-header__title {
  margin: 0;
  font-size: var(--ds-font-size-xl);
}
nav {
  display: flex;
  gap: var(--ds-space-4);
}
nav a {
  color: var(--ds-color-text-muted);
  font-weight: 600;
  text-decoration: none;
}
nav a.router-link-exact-active {
  color: var(--ds-color-primary);
}
</style>
