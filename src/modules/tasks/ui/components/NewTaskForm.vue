<script setup lang="ts">
import { ref } from 'vue'
import { BaseButton, BaseInput, BaseSelect, type SelectOption } from '@/design-system'
import { TASK_PRIORITIES, TITLE_MAX_LENGTH, type TaskPriority } from '../../domain'
import { PRIORITY_LABEL } from '../labels'

const { error = '' } = defineProps<{ error?: string }>()

const emit = defineEmits<{
  submit: [payload: { title: string; priority: TaskPriority }]
}>()

const title = ref('')
const priority = ref<TaskPriority>('medium')

const priorityOptions: SelectOption<TaskPriority>[] = TASK_PRIORITIES.map((value) => ({
  value,
  label: PRIORITY_LABEL[value],
}))

function onSubmit(): void {
  emit('submit', { title: title.value, priority: priority.value })
}

function reset(): void {
  title.value = ''
  priority.value = 'medium'
}

defineExpose({ reset })
</script>

<template>
  <form class="new-task" aria-label="Add a task" novalidate @submit.prevent="onSubmit">
    <BaseInput
      v-model="title"
      class="new-task__title"
      label="Task"
      placeholder="What needs to be done?"
      :maxlength="TITLE_MAX_LENGTH"
      :error="error"
      data-test="new-task-title"
    />
    <BaseSelect
      v-model="priority"
      label="Priority"
      :options="priorityOptions"
      data-test="new-task-priority"
    />
    <BaseButton type="submit" data-test="new-task-submit">Add task</BaseButton>
  </form>
</template>

<style scoped>
.new-task {
  display: grid;
  grid-template-columns: 1fr auto auto;
  align-items: start;
  gap: var(--ds-space-3);
}
.new-task > :deep(button) {
  margin-top: calc(var(--ds-font-size-sm) * 1.4 + var(--ds-space-1));
}
@media (max-width: 640px) {
  .new-task {
    grid-template-columns: 1fr;
  }
  .new-task > :deep(button) {
    margin-top: 0;
  }
}
</style>
