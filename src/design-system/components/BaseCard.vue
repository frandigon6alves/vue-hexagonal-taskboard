<script setup lang="ts">
const { as = 'div' } = defineProps<{ as?: string }>()
</script>

<template>
  <component :is="as" class="ds-card"><slot /></component>
</template>

<style scoped>
.ds-card {
  padding: var(--ds-space-3);
  border: 1px solid var(--ds-color-border);
  border-radius: var(--ds-radius-md);
  background: var(--ds-color-surface);
  box-shadow: var(--ds-shadow-card);
}
</style>
