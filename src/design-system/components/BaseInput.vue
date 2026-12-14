<script setup lang="ts">
import { useId } from 'vue'

defineOptions({ inheritAttrs: false })

const model = defineModel<string>({ required: true })

const {
  label,
  error = '',
  placeholder = '',
  maxlength,
  hideLabel = false,
  type = 'text',
} = defineProps<{
  label: string
  error?: string
  placeholder?: string
  maxlength?: number
  hideLabel?: boolean
  type?: 'text' | 'search'
}>()

const id = useId()
</script>

<template>
  <div class="ds-field">
    <label :for="id" :class="['ds-field__label', { 'ds-visually-hidden': hideLabel }]">{{
      label
    }}</label>
    <input
      :id="id"
      v-model="model"
      :type="type"
      :placeholder="placeholder"
      :maxlength="maxlength"
      :aria-invalid="error ? 'true' : undefined"
      :aria-describedby="error ? `${id}-error` : undefined"
      class="ds-field__input"
      v-bind="$attrs"
    />
    <p v-if="error" :id="`${id}-error`" class="ds-field__error" role="alert">{{ error }}</p>
  </div>
</template>

<style scoped>
.ds-field {
  display: flex;
  flex-direction: column;
  gap: var(--ds-space-1);
  min-width: 0;
}
.ds-field__label {
  font-size: var(--ds-font-size-sm);
  font-weight: 600;
  color: var(--ds-color-text-muted);
}
.ds-field__input {
  min-height: 40px;
  padding: 0 var(--ds-space-3);
  border: 1px solid var(--ds-color-border);
  border-radius: var(--ds-radius-sm);
  background: var(--ds-color-surface);
  color: var(--ds-color-text);
  font: inherit;
}
.ds-field__input:focus-visible {
  outline: none;
  border-color: var(--ds-color-primary);
  box-shadow: var(--ds-focus-ring);
}
.ds-field__input[aria-invalid='true'] {
  border-color: var(--ds-color-danger);
}
.ds-field__error {
  margin: 0;
  font-size: var(--ds-font-size-sm);
  color: var(--ds-color-danger);
}
</style>
