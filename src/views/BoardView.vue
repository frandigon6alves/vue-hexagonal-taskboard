<script setup lang="ts">
import { computed, onMounted, useTemplateRef } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { BaseButton, BaseInput } from '@/design-system'
import { TASK_STATUSES, type TaskPriority } from '@/modules/tasks/domain'
import NewTaskForm from '@/modules/tasks/ui/components/NewTaskForm.vue'
import TaskCard from '@/modules/tasks/ui/components/TaskCard.vue'
import TaskColumn from '@/modules/tasks/ui/components/TaskColumn.vue'
import { useTaskBoardStore } from '@/modules/tasks/ui/store/useTaskBoardStore'

const store = useTaskBoardStore()
const route = useRoute()
const router = useRouter()
const form = useTemplateRef<InstanceType<typeof NewTaskForm>>('form')

// The search lives in the URL (?q=...) so a filtered board can be shared or bookmarked.
const query = computed({
  get: () => (typeof route.query.q === 'string' ? route.query.q : ''),
  set: (value: string) => router.replace({ query: value ? { ...route.query, q: value } : {} }),
})

const columns = computed(() => store.columns(query.value))

onMounted(() => {
  if (store.loadState === 'idle') store.load()
})

async function addTask(payload: { title: string; priority: TaskPriority }): Promise<void> {
  if (await store.add(payload.title, payload.priority)) form.value?.reset()
}
</script>

<template>
  <div class="board">
    <div class="board__toolbar">
      <NewTaskForm ref="form" :error="store.error ?? ''" @submit="addTask" />
      <BaseInput
        v-model="query"
        type="search"
        label="Search tasks"
        placeholder="Filter by title"
        data-test="search"
      />
    </div>

    <p class="board__summary" aria-live="polite" data-test="summary">
      {{ store.doneCount }} of {{ store.total }} tasks done
    </p>

    <p v-if="store.loadState === 'loading'" class="board__status">Loading tasks…</p>
    <div v-else-if="store.loadState === 'error'" class="board__status" role="alert">
      Could not load your tasks.
      <BaseButton size="sm" variant="secondary" @click="store.load()">Try again</BaseButton>
    </div>

    <div v-else class="board__columns">
      <TaskColumn
        v-for="status in TASK_STATUSES"
        :key="status"
        :status="status"
        :tasks="columns[status]"
      >
        <template #default="{ task }">
          <TaskCard
            :task="task"
            @move="(to) => store.move(task.id, to)"
            @rename="(title) => store.rename(task.id, title)"
            @remove="store.remove(task.id)"
          />
        </template>
      </TaskColumn>
    </div>
  </div>
</template>

<style scoped>
.board {
  display: flex;
  flex-direction: column;
  gap: var(--ds-space-4);
}
.board__toolbar {
  display: grid;
  grid-template-columns: minmax(0, 3fr) minmax(0, 1fr);
  align-items: start;
  gap: var(--ds-space-6);
}
.board__summary,
.board__status {
  margin: 0;
  color: var(--ds-color-text-muted);
}
.board__columns {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--ds-space-4);
  align-items: start;
}
@media (max-width: 900px) {
  .board__toolbar,
  .board__columns {
    grid-template-columns: 1fr;
  }
}
</style>
