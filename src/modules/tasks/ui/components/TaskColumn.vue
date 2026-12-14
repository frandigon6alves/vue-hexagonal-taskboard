<script setup lang="ts">
import { BaseBadge } from '@/design-system'
import type { Task, TaskStatus } from '../../domain'
import { STATUS_LABEL } from '../labels'

const { status, tasks } = defineProps<{ status: TaskStatus; tasks: readonly Task[] }>()
</script>

<template>
  <section class="column" :aria-labelledby="`column-${status}`" :data-test="`column-${status}`">
    <header class="column__header">
      <h2 :id="`column-${status}`" class="column__title">{{ STATUS_LABEL[status] }}</h2>
      <BaseBadge data-test="column-count">{{ tasks.length }}</BaseBadge>
    </header>
    <ul v-if="tasks.length" class="column__list">
      <slot v-for="task in tasks" :key="task.id" :task="task" />
    </ul>
    <p v-else class="column__empty">No tasks here yet.</p>
  </section>
</template>

<style scoped>
.column {
  display: flex;
  flex-direction: column;
  gap: var(--ds-space-3);
  min-width: 0;
  padding: var(--ds-space-4);
  border-radius: var(--ds-radius-md);
  background: var(--ds-color-surface-muted);
}
.column__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.column__title {
  margin: 0;
  font-size: var(--ds-font-size-md);
}
.column__list {
  display: flex;
  flex-direction: column;
  gap: var(--ds-space-2);
  margin: 0;
  padding: 0;
}
.column__empty {
  margin: 0;
  color: var(--ds-color-text-muted);
  font-size: var(--ds-font-size-sm);
}
</style>
