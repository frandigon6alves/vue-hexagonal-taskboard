<script setup lang="ts">
import { computed, nextTick, ref, useTemplateRef } from 'vue'
import { BaseBadge, BaseButton, BaseCard, BaseInput } from '@/design-system'
import {
  nextStatus,
  previousStatus,
  TITLE_MAX_LENGTH,
  type Task,
  type TaskStatus,
} from '../../domain'
import { PRIORITY_LABEL, PRIORITY_TONE, STATUS_LABEL } from '../labels'

const { task } = defineProps<{ task: Task }>()

const emit = defineEmits<{
  move: [to: TaskStatus]
  rename: [title: string]
  remove: []
}>()

const editing = ref(false)
const draft = ref('')
const editor = useTemplateRef<HTMLElement>('editor')

const previous = computed(() => previousStatus(task.status))
const next = computed(() => nextStatus(task.status))

async function startEditing(): Promise<void> {
  draft.value = task.title
  editing.value = true
  await nextTick()
  editor.value?.querySelector('input')?.focus()
}

function save(): void {
  emit('rename', draft.value)
  editing.value = false
}
</script>

<template>
  <BaseCard as="li" class="task-card" :data-test="`task-${task.id}`">
    <form
      v-if="editing"
      ref="editor"
      class="task-card__editor"
      @submit.prevent="save"
      @keydown.esc="editing = false"
    >
      <BaseInput
        v-model="draft"
        label="Task title"
        hide-label
        :maxlength="TITLE_MAX_LENGTH"
        data-test="task-edit-input"
      />
      <div class="task-card__actions">
        <BaseButton size="sm" type="submit" data-test="task-edit-save">Save</BaseButton>
        <BaseButton size="sm" variant="ghost" @click="editing = false">Cancel</BaseButton>
      </div>
    </form>

    <template v-else>
      <div class="task-card__header">
        <p class="task-card__title" data-test="task-title">{{ task.title }}</p>
        <BaseBadge :tone="PRIORITY_TONE[task.priority]">{{
          PRIORITY_LABEL[task.priority]
        }}</BaseBadge>
      </div>
      <div class="task-card__actions">
        <BaseButton
          v-if="previous"
          size="sm"
          variant="secondary"
          :aria-label="`Move “${task.title}” to ${STATUS_LABEL[previous]}`"
          data-test="task-move-back"
          @click="emit('move', previous)"
        >
          ← {{ STATUS_LABEL[previous] }}
        </BaseButton>
        <BaseButton
          v-if="next"
          size="sm"
          variant="secondary"
          :aria-label="`Move “${task.title}” to ${STATUS_LABEL[next]}`"
          data-test="task-move-forward"
          @click="emit('move', next)"
        >
          {{ STATUS_LABEL[next] }} →
        </BaseButton>
        <span class="task-card__spacer" />
        <BaseButton
          size="sm"
          variant="ghost"
          :aria-label="`Edit “${task.title}”`"
          data-test="task-edit"
          @click="startEditing"
        >
          Edit
        </BaseButton>
        <BaseButton
          size="sm"
          variant="danger"
          :aria-label="`Delete “${task.title}”`"
          data-test="task-delete"
          @click="emit('remove')"
        >
          Delete
        </BaseButton>
      </div>
    </template>
  </BaseCard>
</template>

<style scoped>
.task-card {
  display: flex;
  flex-direction: column;
  gap: var(--ds-space-3);
  list-style: none;
}
.task-card__header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--ds-space-2);
}
.task-card__title {
  margin: 0;
  overflow-wrap: anywhere;
  font-weight: 500;
}
.task-card__actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--ds-space-1);
}
.task-card__spacer {
  flex: 1;
}
.task-card__editor {
  display: flex;
  flex-direction: column;
  gap: var(--ds-space-2);
}
</style>
